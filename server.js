const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const PORT = 1232;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  if (urlPath === "/") urlPath = "/index.html";
  const file = path.normalize(path.join(root, urlPath));
  if (!file.startsWith(root)) {
    res.writeHead(403);
    res.end();
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(data);
  });
});

// ——— Minimal WebSocket (no deps) ———
function wsAcceptKey(key) {
  return crypto
    .createHash("sha1")
    .update(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11")
    .digest("base64");
}

function wsSend(socket, obj) {
  if (socket.destroyed || !socket.writable) return;
  const payload = Buffer.from(JSON.stringify(obj), "utf8");
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x81;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeUInt32BE(0, 2);
    header.writeUInt32BE(len, 6);
  }
  socket.write(Buffer.concat([header, payload]));
}

function wsParseFrames(buf, onMessage) {
  let offset = 0;
  while (offset + 2 <= buf.length) {
    const b0 = buf[offset];
    const b1 = buf[offset + 1];
    const opcode = b0 & 0x0f;
    const masked = (b1 & 0x80) !== 0;
    let len = b1 & 0x7f;
    let pos = offset + 2;
    if (len === 126) {
      if (pos + 2 > buf.length) break;
      len = buf.readUInt16BE(pos);
      pos += 2;
    } else if (len === 127) {
      if (pos + 8 > buf.length) break;
      len = Number(buf.readBigUInt64BE(pos));
      pos += 8;
    }
    const maskLen = masked ? 4 : 0;
    if (pos + maskLen + len > buf.length) break;
    let payload = buf.subarray(pos + maskLen, pos + maskLen + len);
    if (masked) {
      const mask = buf.subarray(pos, pos + 4);
      payload = Buffer.from(payload);
      for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
    }
    offset = pos + maskLen + len;
    if (opcode === 0x8) return { closed: true, rest: buf.subarray(offset) };
    if (opcode === 0x1 || opcode === 0x2) {
      try {
        onMessage(JSON.parse(payload.toString("utf8")));
      } catch (_) {}
    }
  }
  return { closed: false, rest: buf.subarray(offset) };
}

let nextId = 1;
const clients = new Map(); // id -> { id, socket, name, x, y, z, yaw, pitch, dim, color, score }
const edits = new Map(); // "dim:x:y:z" -> type
const MAX_EDITS = 20000;

function publicState(c) {
  return {
    id: c.id,
    name: c.name,
    x: c.x,
    y: c.y,
    z: c.z,
    yaw: c.yaw,
    pitch: c.pitch,
    dim: c.dim,
    color: c.color,
    score: c.score,
  };
}

function broadcast(msg, exceptId) {
  for (const [id, c] of clients) {
    if (id === exceptId) continue;
    wsSend(c.socket, msg);
  }
}

function colorForId(id) {
  const hues = [0xff6688, 0x66ccff, 0xffcc44, 0x88ff88, 0xcc88ff, 0xff8844, 0x44ffcc, 0xff66ff];
  return hues[(id - 1) % hues.length];
}

server.on("upgrade", (req, socket) => {
  if (req.url !== "/ws") {
    socket.destroy();
    return;
  }
  const key = req.headers["sec-websocket-key"];
  if (!key) {
    socket.destroy();
    return;
  }
  socket.write(
    "HTTP/1.1 101 Switching Protocols\r\n" +
      "Upgrade: websocket\r\n" +
      "Connection: Upgrade\r\n" +
      "Sec-WebSocket-Accept: " +
      wsAcceptKey(key) +
      "\r\n\r\n"
  );

  const id = nextId++;
  const client = {
    id,
    socket,
    name: "Miner" + id,
    x: 0.5,
    y: 40,
    z: 0.5,
    yaw: 0,
    pitch: 0,
    dim: "overworld",
    color: colorForId(id),
    score: 0,
  };
  clients.set(id, client);

  const others = [];
  for (const [oid, o] of clients) {
    if (oid !== id) others.push(publicState(o));
  }
  const editList = [];
  for (const [k, type] of edits) {
    const [dim, x, y, z] = k.split(":");
    editList.push({ dim, x: +x, y: +y, z: +z, type });
  }
  wsSend(socket, { t: "welcome", you: publicState(client), players: others, edits: editList });
  broadcast({ t: "join", player: publicState(client) }, id);

  let buf = Buffer.alloc(0);
  socket.on("data", (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    const result = wsParseFrames(buf, (msg) => {
      if (!msg || !msg.t) return;
      if (msg.t === "hello") {
        if (typeof msg.name === "string" && msg.name.trim()) {
          client.name = msg.name.trim().slice(0, 16);
        }
        broadcast({ t: "join", player: publicState(client) }, id);
        return;
      }
      if (msg.t === "state") {
        if (Number.isFinite(msg.x)) client.x = msg.x;
        if (Number.isFinite(msg.y)) client.y = msg.y;
        if (Number.isFinite(msg.z)) client.z = msg.z;
        if (Number.isFinite(msg.yaw)) client.yaw = msg.yaw;
        if (Number.isFinite(msg.pitch)) client.pitch = msg.pitch;
        if (typeof msg.dim === "string") client.dim = msg.dim;
        if (Number.isFinite(msg.score)) client.score = msg.score;
        broadcast({ t: "state", player: publicState(client) }, id);
        return;
      }
      if (msg.t === "block") {
        const x = msg.x | 0, y = msg.y | 0, z = msg.z | 0;
        const type = msg.type | 0;
        const dim = typeof msg.dim === "string" ? msg.dim : client.dim;
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return;
        const key = dim + ":" + x + ":" + y + ":" + z;
        if (edits.size >= MAX_EDITS && !edits.has(key)) {
          const first = edits.keys().next().value;
          edits.delete(first);
        }
        edits.set(key, type);
        broadcast({ t: "block", dim, x, y, z, type, by: id }, null);
        return;
      }
      if (msg.t === "chat") {
        const text = String(msg.text || "").trim().slice(0, 80);
        if (!text) return;
        broadcast({ t: "chat", id, name: client.name, text }, null);
      }
    });
    buf = result.rest;
    if (result.closed) socket.end();
  });

  const cleanup = () => {
    if (!clients.has(id)) return;
    clients.delete(id);
    broadcast({ t: "leave", id }, id);
  };
  socket.on("close", cleanup);
  socket.on("error", cleanup);
  socket.on("end", cleanup);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Vein multiplayer at http://localhost:" + PORT);
  console.log("LAN: open http://<your-ip>:" + PORT + " on other PCs");
});
