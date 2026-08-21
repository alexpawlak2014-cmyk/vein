(() => {
  "use strict";

  const AIR = 0;
  const GRASS = 1;
  const DIRT = 2;
  const ROCK = 3;
  const COBBLE = 4;
  const SAND = 5;
  const LOG = 6;
  const PLANKS = 7;
  const LEAVES = 8;
  const TORCH = 9;
  const PORTAL = 10;
  const ABYSS_ROCK = 11;
  const NETHER_ROCK = 12;
  const FROST_ROCK = 13;
  const CHEESE_ROCK = 15;
  const BEDROCK = 14;
  const BLOOM_ROCK = 16;
  const TOXIC_ROCK = 17;
  const CANDY_ROCK = 18;
  const STORM_ROCK = 19;

  // Overworld ores
  const COAL = 20;
  const COPPER = 21;
  const IRON = 22;
  const BRONZE = 42;
  const MULSTIN = 23;
  const TIN = 24;
  const SILVER = 25;
  const GOLD = 26;
  const LAPIS = 27;
  const QUARTZ = 28;
  const ZINC = 29;
  const EMERALD = 30;
  const RUBY = 31;
  const TOPAZ = 32;
  const SAPPHIRE = 33;
  const AMETHYST = 34;
  const BISMUTH = 35;
  const PLATINUM = 36;
  const URANIUM = 37;
  const DIAMOND = 38;
  const MYTHRIL = 39;
  const ADAMANT = 40;
  const NETHERITE = 41;

  // Abyss ores
  const VOIDITE = 50;
  const ECHO = 51;
  const CHRONITE = 52;
  const STARFRAG = 53;
  const AETHERITE = 54;
  const NULLSTONE = 55;

  // Nether ores
  const BRIMSTONE = 60;
  const BLAZEITE = 61;
  const INFERNITE = 62;
  const MAGMA_CRYSTAL = 63;
  const HELLCORE = 64;

  // Frost ores
  const GLACITE = 70;
  const FROSTIRON = 71;
  const CRYONITE = 72;
  const POLARITE = 73;
  const ETERNIUM = 74;

  // Cheese ores
  const CHEDDARITE = 80;
  const SWISSITE = 81;
  const BLUEVEIN = 82;
  const FONDUE = 83;
  const MOONCHEESE = 84;

  // Bloom ores
  const MOSSITE = 90;
  const SPORELITE = 91;
  const VINECRYSTAL = 92;
  const BLOOMCORE = 93;
  const GAIUM = 94;

  // Toxic ores
  const SLIMITE = 100;
  const ACIDITE = 101;
  const PLAGUITE = 102;
  const VENOMIUM = 103;
  const DECAYCORE = 104;

  // Candy ores
  const SUGARITE = 110;
  const CARAMELITE = 111;
  const GUMDROP = 112;
  const COTTONITE = 113;
  const KINGCANDY = 114;

  // Storm ores
  const SPARKITE = 120;
  const THUNDERIUM = 121;
  const CLOUDSTONE = 122;
  const VOLTITE = 123;
  const STORMCORE = 124;

  const CRYSTAL_ROCK = 125, SHADOW_ROCK = 126, OCEAN_ROCK = 127, NEON_ROCK = 128;
  const ANCIENT_ROCK = 129, DREAM_ROCK = 130, MIRAGE_ROCK = 131, HONEY_ROCK = 132;
  const PRISMITE = 140, GLEAMSHARD = 141, DIAMONDIUM = 142, STARPRISM = 143, COSMICGEM = 144, INFINITIUM = 145;
  const SHADEIRON = 146, NIGHTGLASS = 147, UMBRITE = 148, VOIDCROWN = 149, DARKSTAR = 150, OBLIVIONITE = 151;
  const PEARLITE = 152, ABYSSALITE = 153, TIDALCRYSTAL = 154, LEVIATHAN = 155, OCEANHEART = 156, POSEIDIUM = 157;
  const CYBERITE = 158, PIXELIUM = 159, LASERITE = 160, HOLOGEM = 161, MEGABYTE = 162, SINGULARITYCHIP = 163;
  const RELICIRON = 164, RUNESTONE = 165, TITANBONE = 166, ELDERGEM = 167, WORLDFORGE = 168, ETERNALRELIC = 169;
  const DREAMDUST = 170, LUCIDITE = 171, NIGHTMARE = 172, ASTRALITE = 173, SOMNIUM = 174, REALITYSHARD = 175;
  const MIRAGITE = 176, HEATGLASS = 177, SUNBLEACH = 178, OASISGEM = 179, PHARAOHITE = 180, DESERTSTAR = 181;
  const HONEYITE = 182, AMBROSIA = 183, ROYALJELLY = 184, BEEHIVECORE = 185, NECTARIUM = 186, QUEENSTONE = 187;
  const GODSTONE = 190, UNIVERSIUM = 191, OMEGAVOID = 192, SUNCORE = 193, ABSOLUTEZERO = 194;
  const GALACTICCHEDDAR = 195, WORLDFLOWER = 196, APOCALYPTITE = 197, SUGARNOVA = 198, ZEUSCORE = 199;
  const BIGBANGITE = 200, MULTIVERSE = 201;
  const VOLCANO_ROCK = 133, FUNGI_ROCK = 134, AURORA_ROCK = 135, GEAR_ROCK = 136, GLITCH_ROCK = 137, RIFT_ROCK = 138;
  const BASALTITE = 202, CINDERITE = 203, LAVACORE = 204, PYROCLAST = 205, MAGMAHEART = 206, ERUPTION = 207;
  const SPORESHARD = 208, MYCELIUM = 209, TOADSTOOL = 210, FUNGCORE = 211, MYCONITE = 212, SPORENOVA = 213;
  const BOREALITE = 214, POLARLIGHT = 215, SKYVEIN = 216, AURORAGEM = 217, NORTHSTAR = 218, COSMOSHIMMER = 219;
  const COGIRON = 220, BRASSITE = 221, STEAMCORE = 222, GEARHEART = 223, CLOCKWORK = 224, TITANCOG = 225;
  const BITDUST = 226, CORRUPTITE = 227, ERRORGEM = 228, NULLBYTE = 229, CRASHCORE = 230, SYSTEMBREAK = 231;
  const RIFTDUST = 232, TEARSTONE = 233, VOIDFOLD = 234, REALITYTEAR = 235, EVENTHORIZON = 236, OMNIRIFT = 237;
  const REALM_ROCK = 139;
  const ECLIPSEITE = 238, UMBRALFORGE = 239, NIGHTPULSE = 240, VOIDBRIGHT = 241, DECAQUITIN = 242, ABSOLUTESHADOW = 243;
  const BEYONDQUITIN = 244, HEATSINGULARITY = 245, ETERNALHEAT = 246;

  const OVERWORLD = "overworld";
  const ABYSS = "abyss";
  const NETHER = "nether";
  const FROST = "frost";
  const CHEESE = "cheese";
  const BLOOM = "bloom";
  const TOXIC = "toxic";
  const CANDY = "candy";
  const STORM = "storm";
  const CRYSTAL = "crystal";
  const SHADOW = "shadow";
  const OCEAN = "ocean";
  const NEON = "neon";
  const ANCIENT = "ancient";
  const DREAM = "dream";
  const MIRAGE = "mirage";
  const HONEY = "honey";
  const VOLCANO = "volcano";
  const FUNGI = "fungi";
  const AURORA = "aurora";
  const GEAR = "gear";
  const GLITCH = "glitch";
  const RIFT = "rift";
  const SHADOWREALM = "shadowrealm";

  const PORTAL_CYCLE = [
    OVERWORLD, ABYSS, NETHER, FROST, CHEESE, BLOOM, TOXIC, CANDY, STORM,
    CRYSTAL, SHADOW, OCEAN, NEON, ANCIENT, DREAM, MIRAGE, HONEY,
    VOLCANO, FUNGI, AURORA, GEAR, GLITCH, RIFT, SHADOWREALM,
  ];
  const DIM_LABEL = {
    [OVERWORLD]: "OVERWORLD", [ABYSS]: "ABYSS", [NETHER]: "NETHER", [FROST]: "FROST",
    [CHEESE]: "CHEESE", [BLOOM]: "BLOOM", [TOXIC]: "TOXIC", [CANDY]: "CANDY", [STORM]: "STORM",
    [CRYSTAL]: "CRYSTAL", [SHADOW]: "SHADOW", [OCEAN]: "OCEAN", [NEON]: "NEON",
    [ANCIENT]: "ANCIENT", [DREAM]: "DREAM", [MIRAGE]: "MIRAGE", [HONEY]: "HONEY",
    [VOLCANO]: "VOLCANO", [FUNGI]: "FUNGI", [AURORA]: "AURORA", [GEAR]: "GEAR",
    [GLITCH]: "GLITCH", [RIFT]: "RIFT", [SHADOWREALM]: "SHADOW REALM",
  };
  const DIM_SHORT = {
    [OVERWORLD]: "Overworld", [ABYSS]: "Abyss", [NETHER]: "Nether", [FROST]: "Frost",
    [CHEESE]: "Cheese", [BLOOM]: "Bloom", [TOXIC]: "Toxic", [CANDY]: "Candy", [STORM]: "Storm",
    [CRYSTAL]: "Crystal", [SHADOW]: "Shadow", [OCEAN]: "Ocean", [NEON]: "Neon",
    [ANCIENT]: "Ancient", [DREAM]: "Dream", [MIRAGE]: "Mirage", [HONEY]: "Honey",
    [VOLCANO]: "Volcano", [FUNGI]: "Fungi", [AURORA]: "Aurora", [GEAR]: "Gear",
    [GLITCH]: "Glitch", [RIFT]: "Rift", [SHADOWREALM]: "Shadow Realm",
  };

  const NAMES = {
    [GRASS]: "Grass", [DIRT]: "Dirt", [ROCK]: "Rock", [COBBLE]: "Cobble",
    [SAND]: "Sand", [LOG]: "Log", [PLANKS]: "Planks", [LEAVES]: "Leaves",
    [TORCH]: "Torch", [PORTAL]: "Portal",
    [ABYSS_ROCK]: "Abyss Rock", [NETHER_ROCK]: "Nether Rock", [FROST_ROCK]: "Frost Rock",
    [CHEESE_ROCK]: "Cheese Rock", [BLOOM_ROCK]: "Bloom Rock", [TOXIC_ROCK]: "Toxic Rock",
    [CANDY_ROCK]: "Candy Rock", [STORM_ROCK]: "Storm Rock",
    [VOLCANO_ROCK]: "Volcano Rock", [FUNGI_ROCK]: "Fungi Rock", [AURORA_ROCK]: "Aurora Rock",
    [GEAR_ROCK]: "Gear Rock", [GLITCH_ROCK]: "Glitch Rock", [RIFT_ROCK]: "Rift Rock",
    [REALM_ROCK]: "Realm Rock",
    [BEDROCK]: "Bedrock",
    [COAL]: "Coal", [COPPER]: "Copper", [IRON]: "Iron", [BRONZE]: "Bronze", [MULSTIN]: "Mulstin",
    [TIN]: "Tin", [SILVER]: "Silver", [GOLD]: "Gold", [LAPIS]: "Lapis",
    [QUARTZ]: "Quartz", [ZINC]: "Zinc", [EMERALD]: "Emerald", [RUBY]: "Ruby",
    [TOPAZ]: "Topaz", [SAPPHIRE]: "Sapphire", [AMETHYST]: "Amethyst",
    [BISMUTH]: "Bismuth", [PLATINUM]: "Platinum", [URANIUM]: "Uranium",
    [DIAMOND]: "Diamond", [MYTHRIL]: "Mythril", [ADAMANT]: "Adamant",
    [NETHERITE]: "Netherite",
    [VOIDITE]: "Voidite", [ECHO]: "Echo", [CHRONITE]: "Chronite",
    [STARFRAG]: "Starfrag", [AETHERITE]: "Aetherite", [NULLSTONE]: "Nullstone",
    [BRIMSTONE]: "Brimstone", [BLAZEITE]: "Blazeite", [INFERNITE]: "Infernite",
    [MAGMA_CRYSTAL]: "Magma Crystal", [HELLCORE]: "Hellcore",
    [GLACITE]: "Glacite", [FROSTIRON]: "Frostiron", [CRYONITE]: "Cryonite",
    [POLARITE]: "Polarite", [ETERNIUM]: "Eternium",
    [CHEDDARITE]: "Cheddarite", [SWISSITE]: "Swissite", [BLUEVEIN]: "Bluevein",
    [FONDUE]: "Fondue", [MOONCHEESE]: "Mooncheese",
    [MOSSITE]: "Mossite", [SPORELITE]: "Sporelite", [VINECRYSTAL]: "Vinecrystal",
    [BLOOMCORE]: "Bloomcore", [GAIUM]: "Gaium",
    [SLIMITE]: "Slimite", [ACIDITE]: "Acidite", [PLAGUITE]: "Plaguite",
    [VENOMIUM]: "Venomium", [DECAYCORE]: "Decaycore",
    [SUGARITE]: "Sugarite", [CARAMELITE]: "Caramelite", [GUMDROP]: "Gumdrop",
    [COTTONITE]: "Cottonite", [KINGCANDY]: "Kingcandy",
    [SPARKITE]: "Sparkite", [THUNDERIUM]: "Thunderium", [CLOUDSTONE]: "Cloudstone",
    [VOLTITE]: "Voltite", [STORMCORE]: "Stormcore",
    [CRYSTAL_ROCK]: "Crystal Rock", [SHADOW_ROCK]: "Shadow Rock", [OCEAN_ROCK]: "Ocean Rock",
    [NEON_ROCK]: "Neon Rock", [ANCIENT_ROCK]: "Ancient Rock", [DREAM_ROCK]: "Dream Rock",
    [MIRAGE_ROCK]: "Mirage Rock", [HONEY_ROCK]: "Honey Rock",
    [PRISMITE]: "Prismite", [GLEAMSHARD]: "Gleamshard", [DIAMONDIUM]: "Diamondium",
    [STARPRISM]: "Starprism", [COSMICGEM]: "Cosmic Gem", [INFINITIUM]: "Infinitium",
    [SHADEIRON]: "Shadeiron", [NIGHTGLASS]: "Nightglass", [UMBRITE]: "Umbrite",
    [VOIDCROWN]: "Voidcrown", [DARKSTAR]: "Darkstar", [OBLIVIONITE]: "Oblivionite",
    [PEARLITE]: "Pearlite", [ABYSSALITE]: "Abyssalite", [TIDALCRYSTAL]: "Tidalcrystal",
    [LEVIATHAN]: "Leviathan", [OCEANHEART]: "Oceanheart", [POSEIDIUM]: "Poseidium",
    [CYBERITE]: "Cyberite", [PIXELIUM]: "Pixelium", [LASERITE]: "Laserite",
    [HOLOGEM]: "Hologem", [MEGABYTE]: "Megabyte", [SINGULARITYCHIP]: "Singularity Chip",
    [RELICIRON]: "Reliciron", [RUNESTONE]: "Runestone", [TITANBONE]: "Titanbone",
    [ELDERGEM]: "Eldergem", [WORLDFORGE]: "Worldforge", [ETERNALRELIC]: "Eternal Relic",
    [DREAMDUST]: "Dreamdust", [LUCIDITE]: "Lucidite", [NIGHTMARE]: "Nightmare",
    [ASTRALITE]: "Astralite", [SOMNIUM]: "Somnium", [REALITYSHARD]: "Reality Shard",
    [MIRAGITE]: "Miragite", [HEATGLASS]: "Heatglass", [SUNBLEACH]: "Sunbleach",
    [OASISGEM]: "Oasisgem", [PHARAOHITE]: "Pharaohite", [DESERTSTAR]: "Desert Star",
    [HONEYITE]: "Honeyite", [AMBROSIA]: "Ambrosia", [ROYALJELLY]: "Royal Jelly",
    [BEEHIVECORE]: "Beehive Core", [NECTARIUM]: "Nectarium", [QUEENSTONE]: "Queenstone",
    [GODSTONE]: "Godstone", [UNIVERSIUM]: "Universium", [OMEGAVOID]: "Omegavoid",
    [SUNCORE]: "Suncore", [ABSOLUTEZERO]: "Absolute Zero", [GALACTICCHEDDAR]: "Galactic Cheddar",
    [WORLDFLOWER]: "Worldflower", [APOCALYPTITE]: "Apocalyptite", [SUGARNOVA]: "Sugar Nova",
    [ZEUSCORE]: "Zeuscore", [BIGBANGITE]: "Big Bangite", [MULTIVERSE]: "Multiverse",
  };

  const HOTBAR = [TORCH, PORTAL, COBBLE, DIRT, ROCK, PLANKS, LOG, SAND];

  const ORE_INFO = {
    [COAL]: { id: "coal", name: "Coal", value: 1, rarity: 1, hardness: 0.4, color: "#2a2a2a", pitch: 170, dim: OVERWORLD },
    [COPPER]: { id: "copper", name: "Copper", value: 3, rarity: 2, hardness: 0.65, color: "#c56a32", pitch: 200, dim: OVERWORLD },
    [IRON]: { id: "iron", name: "Iron", value: 8, rarity: 3, hardness: 0.95, color: "#c8b8a0", pitch: 240, dim: OVERWORLD },
    [BRONZE]: { id: "bronze", name: "Bronze", value: 11, rarity: 3, hardness: 1.1, color: "#cd7f32", pitch: 255, dim: OVERWORLD },
    [MULSTIN]: { id: "mulstin", name: "Mulstin", value: 14, rarity: 4, hardness: 1.25, color: "#8a9a6a", pitch: 280, dim: OVERWORLD },
    [TIN]: { id: "tin", name: "Tin", value: 17, rarity: 4, hardness: 1.35, color: "#b8c0c8", pitch: 295, dim: OVERWORLD },
    [SILVER]: { id: "silver", name: "Silver", value: 20, rarity: 5, hardness: 1.5, color: "#d8dce8", pitch: 310, dim: OVERWORLD },
    [GOLD]: { id: "gold", name: "Gold", value: 28, rarity: 6, hardness: 1.8, color: "#e6c34a", pitch: 340, dim: OVERWORLD },
    [LAPIS]: { id: "lapis", name: "Lapis", value: 36, rarity: 7, hardness: 2.2, color: "#3a4fd0", pitch: 370, dim: OVERWORLD },
    [QUARTZ]: { id: "quartz", name: "Quartz", value: 44, rarity: 8, hardness: 2.5, color: "#f0ebe4", pitch: 400, dim: OVERWORLD },
    [ZINC]: { id: "zinc", name: "Zinc", value: 50, rarity: 8, hardness: 2.7, color: "#9ab0a8", pitch: 415, dim: OVERWORLD },
    [EMERALD]: { id: "emerald", name: "Emerald", value: 55, rarity: 9, hardness: 3.0, color: "#3dce6a", pitch: 430, dim: OVERWORLD },
    [RUBY]: { id: "ruby", name: "Ruby", value: 70, rarity: 10, hardness: 3.6, color: "#e23b4a", pitch: 470, dim: OVERWORLD },
    [TOPAZ]: { id: "topaz", name: "Topaz", value: 85, rarity: 11, hardness: 4.2, color: "#e8a020", pitch: 500, dim: OVERWORLD },
    [SAPPHIRE]: { id: "sapphire", name: "Sapphire", value: 100, rarity: 12, hardness: 4.8, color: "#2a6cff", pitch: 530, dim: OVERWORLD },
    [AMETHYST]: { id: "amethyst", name: "Amethyst", value: 120, rarity: 13, hardness: 5.4, color: "#b45cff", pitch: 560, dim: OVERWORLD },
    [BISMUTH]: { id: "bismuth", name: "Bismuth", value: 150, rarity: 14, hardness: 6.2, color: "#7fe7b0", pitch: 590, dim: OVERWORLD },
    [PLATINUM]: { id: "platinum", name: "Platinum", value: 170, rarity: 14, hardness: 6.8, color: "#e8eef8", pitch: 605, dim: OVERWORLD },
    [URANIUM]: { id: "uranium", name: "Uranium", value: 190, rarity: 15, hardness: 7.2, color: "#a8ff3a", pitch: 620, dim: OVERWORLD },
    [DIAMOND]: { id: "diamond", name: "Diamond", value: 240, rarity: 16, hardness: 8.5, color: "#7fe7ff", pitch: 650, dim: OVERWORLD },
    [MYTHRIL]: { id: "mythril", name: "Mythril", value: 320, rarity: 17, hardness: 10.0, color: "#90b8ff", pitch: 690, dim: OVERWORLD },
    [ADAMANT]: { id: "adamant", name: "Adamant", value: 380, rarity: 18, hardness: 11.0, color: "#c07090", pitch: 710, dim: OVERWORLD },
    [NETHERITE]: { id: "netherite", name: "Netherite", value: 420, rarity: 18, hardness: 12.0, color: "#4a2a28", pitch: 730, dim: OVERWORLD },
    [BEDROCK]: { id: "bedrock", name: "Bedrock", value: 800, rarity: 20, hardness: 16.0, color: "#1a1a1a", pitch: 90, dim: OVERWORLD },
    [VOIDITE]: { id: "voidite", name: "Voidite", value: 90, rarity: 10, hardness: 3.5, color: "#5a1a8a", pitch: 280, dim: ABYSS },
    [ECHO]: { id: "echo", name: "Echo", value: 160, rarity: 13, hardness: 5.5, color: "#40e0d0", pitch: 450, dim: ABYSS },
    [CHRONITE]: { id: "chronite", name: "Chronite", value: 260, rarity: 16, hardness: 8.0, color: "#ff66aa", pitch: 580, dim: ABYSS },
    [STARFRAG]: { id: "starfrag", name: "Starfrag", value: 400, rarity: 18, hardness: 11.0, color: "#ffe680", pitch: 700, dim: ABYSS },
    [AETHERITE]: { id: "aetherite", name: "Aetherite", value: 700, rarity: 20, hardness: 15.0, color: "#c8f0ff", pitch: 820, dim: ABYSS },
    [NULLSTONE]: { id: "nullstone", name: "Nullstone", value: 950, rarity: 22, hardness: 18.0, color: "#1a1028", pitch: 60, dim: ABYSS },
    [BRIMSTONE]: { id: "brimstone", name: "Brimstone", value: 80, rarity: 9, hardness: 3.2, color: "#c8a030", pitch: 260, dim: NETHER },
    [BLAZEITE]: { id: "blazeite", name: "Blazeite", value: 150, rarity: 12, hardness: 5.0, color: "#ff9020", pitch: 400, dim: NETHER },
    [INFERNITE]: { id: "infernite", name: "Infernite", value: 260, rarity: 15, hardness: 7.5, color: "#ff4020", pitch: 540, dim: NETHER },
    [MAGMA_CRYSTAL]: { id: "magma_crystal", name: "Magma Crystal", value: 420, rarity: 18, hardness: 11.0, color: "#ff6080", pitch: 680, dim: NETHER },
    [HELLCORE]: { id: "hellcore", name: "Hellcore", value: 750, rarity: 21, hardness: 16.0, color: "#8a1010", pitch: 100, dim: NETHER },
    [GLACITE]: { id: "glacite", name: "Glacite", value: 85, rarity: 9, hardness: 3.3, color: "#a8d8f0", pitch: 300, dim: FROST },
    [FROSTIRON]: { id: "frostiron", name: "Frostiron", value: 155, rarity: 12, hardness: 5.2, color: "#70a0c8", pitch: 420, dim: FROST },
    [CRYONITE]: { id: "cryonite", name: "Cryonite", value: 270, rarity: 15, hardness: 7.8, color: "#40c8ff", pitch: 560, dim: FROST },
    [POLARITE]: { id: "polarite", name: "Polarite", value: 430, rarity: 18, hardness: 11.5, color: "#e8f4ff", pitch: 700, dim: FROST },
    [ETERNIUM]: { id: "eternium", name: "Eternium", value: 780, rarity: 21, hardness: 16.5, color: "#90e0ff", pitch: 880, dim: FROST },
    [CHEDDARITE]: { id: "cheddarite", name: "Cheddarite", value: 70, rarity: 8, hardness: 2.8, color: "#f0a020", pitch: 280, dim: CHEESE },
    [SWISSITE]: { id: "swissite", name: "Swissite", value: 140, rarity: 11, hardness: 4.5, color: "#f5e6a0", pitch: 400, dim: CHEESE },
    [BLUEVEIN]: { id: "bluevein", name: "Bluevein", value: 250, rarity: 14, hardness: 7.0, color: "#6090d0", pitch: 520, dim: CHEESE },
    [FONDUE]: { id: "fondue", name: "Fondue", value: 420, rarity: 17, hardness: 10.0, color: "#e8c060", pitch: 640, dim: CHEESE },
    [MOONCHEESE]: { id: "mooncheese", name: "Mooncheese", value: 850, rarity: 21, hardness: 15.5, color: "#fff0c0", pitch: 760, dim: CHEESE },
    [MOSSITE]: { id: "mossite", name: "Mossite", value: 75, rarity: 8, hardness: 2.9, color: "#4a8a40", pitch: 290, dim: BLOOM },
    [SPORELITE]: { id: "sporelite", name: "Sporelite", value: 145, rarity: 11, hardness: 4.6, color: "#90d060", pitch: 410, dim: BLOOM },
    [VINECRYSTAL]: { id: "vinecrystal", name: "Vinecrystal", value: 260, rarity: 14, hardness: 7.2, color: "#30c870", pitch: 530, dim: BLOOM },
    [BLOOMCORE]: { id: "bloomcore", name: "Bloomcore", value: 440, rarity: 17, hardness: 10.5, color: "#ff68a0", pitch: 650, dim: BLOOM },
    [GAIUM]: { id: "gaium", name: "Gaium", value: 820, rarity: 21, hardness: 15.8, color: "#206030", pitch: 780, dim: BLOOM },
    [SLIMITE]: { id: "slimite", name: "Slimite", value: 78, rarity: 8, hardness: 2.7, color: "#70e040", pitch: 270, dim: TOXIC },
    [ACIDITE]: { id: "acidite", name: "Acidite", value: 150, rarity: 11, hardness: 4.4, color: "#c8ff20", pitch: 390, dim: TOXIC },
    [PLAGUITE]: { id: "plaguite", name: "Plaguite", value: 265, rarity: 14, hardness: 7.1, color: "#80a020", pitch: 510, dim: TOXIC },
    [VENOMIUM]: { id: "venomium", name: "Venomium", value: 450, rarity: 17, hardness: 10.2, color: "#a0ff60", pitch: 630, dim: TOXIC },
    [DECAYCORE]: { id: "decaycore", name: "Decaycore", value: 860, rarity: 21, hardness: 16.0, color: "#304010", pitch: 90, dim: TOXIC },
    [SUGARITE]: { id: "sugarite", name: "Sugarite", value: 72, rarity: 8, hardness: 2.6, color: "#ffe0f0", pitch: 300, dim: CANDY },
    [CARAMELITE]: { id: "caramelite", name: "Caramelite", value: 148, rarity: 11, hardness: 4.3, color: "#d89040", pitch: 420, dim: CANDY },
    [GUMDROP]: { id: "gumdrop", name: "Gumdrop", value: 255, rarity: 14, hardness: 6.8, color: "#ff60c0", pitch: 540, dim: CANDY },
    [COTTONITE]: { id: "cottonite", name: "Cottonite", value: 430, rarity: 17, hardness: 9.8, color: "#fff8ff", pitch: 660, dim: CANDY },
    [KINGCANDY]: { id: "kingcandy", name: "Kingcandy", value: 900, rarity: 22, hardness: 15.2, color: "#ffd700", pitch: 800, dim: CANDY },
    [SPARKITE]: { id: "sparkite", name: "Sparkite", value: 85, rarity: 9, hardness: 3.1, color: "#ffe060", pitch: 320, dim: STORM },
    [THUNDERIUM]: { id: "thunderium", name: "Thunderium", value: 160, rarity: 12, hardness: 5.0, color: "#80c0ff", pitch: 440, dim: STORM },
    [CLOUDSTONE]: { id: "cloudstone", name: "Cloudstone", value: 270, rarity: 15, hardness: 7.4, color: "#e8f0ff", pitch: 560, dim: STORM },
    [VOLTITE]: { id: "voltite", name: "Voltite", value: 460, rarity: 18, hardness: 11.0, color: "#ff40ff", pitch: 680, dim: STORM },
    [STORMCORE]: { id: "stormcore", name: "Stormcore", value: 880, rarity: 22, hardness: 16.2, color: "#4050a0", pitch: 110, dim: STORM },
    [PRISMITE]: { id: "prismite", name: "Prismite", value: 120, rarity: 10, hardness: 3.5, color: "#e8f0ff", pitch: 340, dim: CRYSTAL },

    [GLEAMSHARD]: { id: "gleamshard", name: "Gleamshard", value: 280, rarity: 13, hardness: 6.0, color: "#ffffff", pitch: 480, dim: CRYSTAL },

    [DIAMONDIUM]: { id: "diamondium", name: "Diamondium", value: 600, rarity: 16, hardness: 9.0, color: "#a0e8ff", pitch: 620, dim: CRYSTAL },

    [STARPRISM]: { id: "starprism", name: "Starprism", value: 2000, rarity: 20, hardness: 14.0, color: "#ffd0ff", pitch: 760, dim: CRYSTAL },

    [COSMICGEM]: { id: "cosmicgem", name: "COSMIC GEM", value: 2500000000, rarity: 28, hardness: 28, color: "#ffe8ff", pitch: 900, dim: CRYSTAL, shiny: true },

    [INFINITIUM]: { id: "infinitium", name: "INFINITIUM", value: 25000000000, rarity: 32, hardness: 40, color: "#ffffff", pitch: 980, dim: CRYSTAL, shiny: true },

    [SHADEIRON]: { id: "shadeiron", name: "Shadeiron", value: 110, rarity: 10, hardness: 3.4, color: "#303050", pitch: 300, dim: SHADOW },

    [NIGHTGLASS]: { id: "nightglass", name: "Nightglass", value: 260, rarity: 13, hardness: 5.8, color: "#201030", pitch: 440, dim: SHADOW },

    [UMBRITE]: { id: "umbrite", name: "Umbrite", value: 580, rarity: 16, hardness: 8.8, color: "#4a2060", pitch: 580, dim: SHADOW },

    [VOIDCROWN]: { id: "voidcrown", name: "Voidcrown", value: 1900, rarity: 20, hardness: 13.5, color: "#120018", pitch: 720, dim: SHADOW },

    [DARKSTAR]: { id: "darkstar", name: "DARKSTAR", value: 3000000000, rarity: 28, hardness: 30, color: "#8000ff", pitch: 880, dim: SHADOW, shiny: true },

    [OBLIVIONITE]: { id: "oblivionite", name: "OBLIVIONITE", value: 30000000000, rarity: 32, hardness: 42, color: "#100020", pitch: 60, dim: SHADOW, shiny: true },

    [PEARLITE]: { id: "pearlite", name: "Pearlite", value: 115, rarity: 10, hardness: 3.2, color: "#e0f0ff", pitch: 320, dim: OCEAN },

    [ABYSSALITE]: { id: "abyssalite", name: "Abyssalite", value: 270, rarity: 13, hardness: 5.9, color: "#104080", pitch: 460, dim: OCEAN },

    [TIDALCRYSTAL]: { id: "tidalcrystal", name: "Tidalcrystal", value: 590, rarity: 16, hardness: 8.9, color: "#40c0ff", pitch: 600, dim: OCEAN },

    [LEVIATHAN]: { id: "leviathan", name: "Leviathan", value: 2100, rarity: 20, hardness: 14.0, color: "#083060", pitch: 740, dim: OCEAN },

    [OCEANHEART]: { id: "oceanheart", name: "OCEAN HEART", value: 2800000000, rarity: 28, hardness: 29, color: "#00e0ff", pitch: 860, dim: OCEAN, shiny: true },

    [POSEIDIUM]: { id: "poseidium", name: "POSEIDIUM", value: 28000000000, rarity: 32, hardness: 41, color: "#80ffff", pitch: 940, dim: OCEAN, shiny: true },

    [CYBERITE]: { id: "cyberite", name: "Cyberite", value: 130, rarity: 10, hardness: 3.6, color: "#00ffc0", pitch: 360, dim: NEON },

    [PIXELIUM]: { id: "pixelium", name: "Pixelium", value: 300, rarity: 13, hardness: 6.2, color: "#ff00aa", pitch: 500, dim: NEON },

    [LASERITE]: { id: "laserite", name: "Laserite", value: 650, rarity: 16, hardness: 9.2, color: "#00a0ff", pitch: 640, dim: NEON },

    [HOLOGEM]: { id: "hologem", name: "Hologem", value: 2200, rarity: 20, hardness: 14.5, color: "#c0ff00", pitch: 780, dim: NEON },

    [MEGABYTE]: { id: "megabyte", name: "MEGABYTE", value: 4000000000, rarity: 28, hardness: 31, color: "#ff40ff", pitch: 920, dim: NEON, shiny: true },

    [SINGULARITYCHIP]: { id: "singularitychip", name: "SINGULARITY CHIP", value: 40000000000, rarity: 33, hardness: 44, color: "#ffffff", pitch: 990, dim: NEON, shiny: true },

    [RELICIRON]: { id: "reliciron", name: "Reliciron", value: 125, rarity: 10, hardness: 3.7, color: "#8a7040", pitch: 310, dim: ANCIENT },

    [RUNESTONE]: { id: "runestone", name: "Runestone", value: 290, rarity: 13, hardness: 6.3, color: "#605030", pitch: 450, dim: ANCIENT },

    [TITANBONE]: { id: "titanbone", name: "Titanbone", value: 620, rarity: 16, hardness: 9.4, color: "#d0c8a0", pitch: 590, dim: ANCIENT },

    [ELDERGEM]: { id: "eldergem", name: "Eldergem", value: 2300, rarity: 20, hardness: 14.8, color: "#c0a040", pitch: 730, dim: ANCIENT },

    [WORLDFORGE]: { id: "worldforge", name: "WORLD FORGE", value: 3500000000, rarity: 28, hardness: 32, color: "#ffc040", pitch: 870, dim: ANCIENT, shiny: true },

    [ETERNALRELIC]: { id: "eternalrelic", name: "ETERNAL RELIC", value: 35000000000, rarity: 33, hardness: 45, color: "#ffe8a0", pitch: 950, dim: ANCIENT, shiny: true },

    [DREAMDUST]: { id: "dreamdust", name: "Dreamdust", value: 118, rarity: 10, hardness: 3.0, color: "#e0b0ff", pitch: 350, dim: DREAM },

    [LUCIDITE]: { id: "lucidite", name: "Lucidite", value: 275, rarity: 13, hardness: 5.7, color: "#a080ff", pitch: 490, dim: DREAM },

    [NIGHTMARE]: { id: "nightmare", name: "Nightmare", value: 610, rarity: 16, hardness: 9.1, color: "#602080", pitch: 610, dim: DREAM },

    [ASTRALITE]: { id: "astralite", name: "Astralite", value: 2400, rarity: 20, hardness: 14.2, color: "#ff80e0", pitch: 750, dim: DREAM },

    [SOMNIUM]: { id: "somnium", name: "SOMNIUM", value: 3200000000, rarity: 28, hardness: 30, color: "#ffd0ff", pitch: 890, dim: DREAM, shiny: true },

    [REALITYSHARD]: { id: "realityshard", name: "REALITY SHARD", value: 45000000000, rarity: 34, hardness: 48, color: "#ffffff", pitch: 1000, dim: DREAM, shiny: true },

    [MIRAGITE]: { id: "miragite", name: "Miragite", value: 122, rarity: 10, hardness: 3.3, color: "#e8c060", pitch: 330, dim: MIRAGE },

    [HEATGLASS]: { id: "heatglass", name: "Heatglass", value: 285, rarity: 13, hardness: 6.0, color: "#ff9040", pitch: 470, dim: MIRAGE },

    [SUNBLEACH]: { id: "sunbleach", name: "Sunbleach", value: 630, rarity: 16, hardness: 9.0, color: "#ffe090", pitch: 610, dim: MIRAGE },

    [OASISGEM]: { id: "oasisgem", name: "Oasisgem", value: 2150, rarity: 20, hardness: 14.0, color: "#40e0a0", pitch: 750, dim: MIRAGE },

    [PHARAOHITE]: { id: "pharaohite", name: "PHARAOHITE", value: 3800000000, rarity: 28, hardness: 31, color: "#ffd700", pitch: 900, dim: MIRAGE, shiny: true },

    [DESERTSTAR]: { id: "desertstar", name: "DESERT STAR", value: 38000000000, rarity: 33, hardness: 43, color: "#fff8c0", pitch: 970, dim: MIRAGE, shiny: true },

    [HONEYITE]: { id: "honeyite", name: "Honeyite", value: 105, rarity: 9, hardness: 2.9, color: "#f0b020", pitch: 300, dim: HONEY },

    [AMBROSIA]: { id: "ambrosia", name: "Ambrosia", value: 250, rarity: 12, hardness: 5.5, color: "#ffd060", pitch: 440, dim: HONEY },

    [ROYALJELLY]: { id: "royaljelly", name: "Royal Jelly", value: 560, rarity: 15, hardness: 8.5, color: "#ffe8a0", pitch: 580, dim: HONEY },

    [BEEHIVECORE]: { id: "beehivecore", name: "Beehive Core", value: 2000, rarity: 19, hardness: 13.0, color: "#c08020", pitch: 720, dim: HONEY },

    [NECTARIUM]: { id: "nectarium", name: "NECTARIUM", value: 2700000000, rarity: 27, hardness: 28, color: "#ffcc00", pitch: 860, dim: HONEY, shiny: true },

    [QUEENSTONE]: { id: "queenstone", name: "QUEENSTONE", value: 42000000000, rarity: 33, hardness: 46, color: "#fff0a0", pitch: 960, dim: HONEY, shiny: true },

    [GODSTONE]: { id: "godstone", name: "GODSTONE", value: 5000000000, rarity: 30, hardness: 35, color: "#ffe060", pitch: 920, dim: OVERWORLD, shiny: true },

    [UNIVERSIUM]: { id: "universium", name: "UNIVERSIUM", value: 100000000000, rarity: 35, hardness: 55, color: "#ffffff", pitch: 1100, dim: OVERWORLD, shiny: true },

    [OMEGAVOID]: { id: "omegavoid", name: "OMEGAVOID", value: 8000000000, rarity: 30, hardness: 36, color: "#c080ff", pitch: 100, dim: ABYSS, shiny: true },

    [SUNCORE]: { id: "suncore", name: "SUNCORE", value: 7000000000, rarity: 30, hardness: 34, color: "#ff4000", pitch: 200, dim: NETHER, shiny: true },

    [ABSOLUTEZERO]: { id: "absolutezero", name: "ABSOLUTE ZERO", value: 6500000000, rarity: 30, hardness: 34, color: "#e0ffff", pitch: 950, dim: FROST, shiny: true },

    [GALACTICCHEDDAR]: { id: "galacticcheddar", name: "GALACTIC CHEDDAR", value: 9000000000, rarity: 30, hardness: 33, color: "#ffb000", pitch: 880, dim: CHEESE, shiny: true },

    [WORLDFLOWER]: { id: "worldflower", name: "WORLD FLOWER", value: 6000000000, rarity: 29, hardness: 33, color: "#ff60c0", pitch: 840, dim: BLOOM, shiny: true },

    [APOCALYPTITE]: { id: "apocalyptite", name: "APOCALYPTITE", value: 7500000000, rarity: 30, hardness: 35, color: "#a0ff20", pitch: 120, dim: TOXIC, shiny: true },

    [SUGARNOVA]: { id: "sugarnova", name: "SUGAR NOVA", value: 8500000000, rarity: 30, hardness: 34, color: "#ff80d0", pitch: 900, dim: CANDY, shiny: true },

    [ZEUSCORE]: { id: "zeuscore", name: "ZEUSCORE", value: 9000000000, rarity: 30, hardness: 36, color: "#ffff80", pitch: 150, dim: STORM, shiny: true },

    [BIGBANGITE]: { id: "bigbangite", name: "BIG BANGITE", value: 500000000000, rarity: 40, hardness: 70, color: "#ffffff", pitch: 1200, dim: CRYSTAL, shiny: true },

    [MULTIVERSE]: { id: "multiverse", name: "MULTIVERSE", value: 1000000000000, rarity: 45, hardness: 90, color: "#ff00ff", pitch: 1400, dim: DREAM, shiny: true },

    [BASALTITE]: { id: "basaltite", name: "Basaltite", value: 130, rarity: 10, hardness: 3.5, color: "#4a3020", pitch: 280, dim: VOLCANO },
    [CINDERITE]: { id: "cinderite", name: "Cinderite", value: 300, rarity: 13, hardness: 6.2, color: "#c05020", pitch: 420, dim: VOLCANO },
    [LAVACORE]: { id: "lavacore", name: "Lavacore", value: 650, rarity: 16, hardness: 9.5, color: "#ff4000", pitch: 560, dim: VOLCANO },
    [PYROCLAST]: { id: "pyroclast", name: "Pyroclast", value: 2400, rarity: 20, hardness: 15, color: "#ff8040", pitch: 720, dim: VOLCANO },
    [MAGMAHEART]: { id: "magmaheart", name: "MAGMA HEART", value: 4500000000, rarity: 29, hardness: 34, color: "#ff2000", pitch: 880, dim: VOLCANO, shiny: true },
    [ERUPTION]: { id: "eruption", name: "ERUPTION", value: 48000000000, rarity: 34, hardness: 48, color: "#ffaa40", pitch: 200, dim: VOLCANO, shiny: true },

    [SPORESHARD]: { id: "sporeshard", name: "Sporeshard", value: 125, rarity: 10, hardness: 3.2, color: "#8060a0", pitch: 300, dim: FUNGI },
    [MYCELIUM]: { id: "mycelium_ore", name: "Mycelium", value: 290, rarity: 13, hardness: 5.9, color: "#a080b0", pitch: 440, dim: FUNGI },
    [TOADSTOOL]: { id: "toadstool", name: "Toadstool", value: 620, rarity: 16, hardness: 9.0, color: "#e04060", pitch: 580, dim: FUNGI },
    [FUNGCORE]: { id: "fungcore", name: "Fungcore", value: 2300, rarity: 20, hardness: 14.5, color: "#60c080", pitch: 720, dim: FUNGI },
    [MYCONITE]: { id: "myconite", name: "MYCONITE", value: 4000000000, rarity: 29, hardness: 33, color: "#c0ffe0", pitch: 860, dim: FUNGI, shiny: true },
    [SPORENOVA]: { id: "sporenova", name: "SPORE NOVA", value: 42000000000, rarity: 34, hardness: 47, color: "#ffe0ff", pitch: 940, dim: FUNGI, shiny: true },

    [BOREALITE]: { id: "borealite", name: "Borealite", value: 135, rarity: 10, hardness: 3.4, color: "#60e0c0", pitch: 340, dim: AURORA },
    [POLARLIGHT]: { id: "polarlight", name: "Polarlight", value: 310, rarity: 13, hardness: 6.1, color: "#40ffb0", pitch: 480, dim: AURORA },
    [SKYVEIN]: { id: "skyvein", name: "Skyvein", value: 680, rarity: 16, hardness: 9.3, color: "#80a0ff", pitch: 620, dim: AURORA },
    [AURORAGEM]: { id: "auroragem", name: "Auroragem", value: 2500, rarity: 20, hardness: 15, color: "#ff80e0", pitch: 760, dim: AURORA },
    [NORTHSTAR]: { id: "northstar", name: "NORTH STAR", value: 5000000000, rarity: 29, hardness: 35, color: "#e0ffff", pitch: 900, dim: AURORA, shiny: true },
    [COSMOSHIMMER]: { id: "cosmoshimmer", name: "COSMOS SHIMMER", value: 52000000000, rarity: 34, hardness: 49, color: "#ffffff", pitch: 980, dim: AURORA, shiny: true },

    [COGIRON]: { id: "cogiron", name: "Cogiron", value: 140, rarity: 10, hardness: 3.8, color: "#8a7060", pitch: 260, dim: GEAR },
    [BRASSITE]: { id: "brassite", name: "Brassite", value: 320, rarity: 13, hardness: 6.4, color: "#c0a040", pitch: 400, dim: GEAR },
    [STEAMCORE]: { id: "steamcore", name: "Steamcore", value: 700, rarity: 16, hardness: 9.6, color: "#d0d0e0", pitch: 540, dim: GEAR },
    [GEARHEART]: { id: "gearheart", name: "Gearheart", value: 2600, rarity: 20, hardness: 15.5, color: "#e0c060", pitch: 700, dim: GEAR },
    [CLOCKWORK]: { id: "clockwork", name: "CLOCKWORK", value: 5500000000, rarity: 29, hardness: 36, color: "#ffe080", pitch: 820, dim: GEAR, shiny: true },
    [TITANCOG]: { id: "titancog", name: "TITAN COG", value: 55000000000, rarity: 34, hardness: 50, color: "#fff0c0", pitch: 100, dim: GEAR, shiny: true },

    [BITDUST]: { id: "bitdust", name: "Bitdust", value: 145, rarity: 10, hardness: 3.3, color: "#40ff40", pitch: 380, dim: GLITCH },
    [CORRUPTITE]: { id: "corruptite", name: "Corruptite", value: 330, rarity: 13, hardness: 6.0, color: "#ff2080", pitch: 520, dim: GLITCH },
    [ERRORGEM]: { id: "errorgem", name: "Errorgem", value: 720, rarity: 16, hardness: 9.4, color: "#ff4040", pitch: 660, dim: GLITCH },
    [NULLBYTE]: { id: "nullbyte", name: "Nullbyte", value: 2700, rarity: 20, hardness: 15.2, color: "#202020", pitch: 80, dim: GLITCH },
    [CRASHCORE]: { id: "crashcore", name: "CRASHCORE", value: 6000000000, rarity: 30, hardness: 38, color: "#ff00aa", pitch: 920, dim: GLITCH, shiny: true },
    [SYSTEMBREAK]: { id: "systembreak", name: "SYSTEM BREAK", value: 60000000000, rarity: 35, hardness: 52, color: "#00ff80", pitch: 1100, dim: GLITCH, shiny: true },

    [RIFTDUST]: { id: "riftdust", name: "Riftdust", value: 150, rarity: 10, hardness: 3.6, color: "#6040a0", pitch: 320, dim: RIFT },
    [TEARSTONE]: { id: "tearstone", name: "Tearstone", value: 340, rarity: 13, hardness: 6.5, color: "#8060e0", pitch: 460, dim: RIFT },
    [VOIDFOLD]: { id: "voidfold", name: "Voidfold", value: 750, rarity: 16, hardness: 9.8, color: "#402080", pitch: 600, dim: RIFT },
    [REALITYTEAR]: { id: "realitytear", name: "Realitytear", value: 2800, rarity: 20, hardness: 16, color: "#c080ff", pitch: 740, dim: RIFT },
    [EVENTHORIZON]: { id: "eventhorizon", name: "EVENT HORIZON", value: 7000000000, rarity: 30, hardness: 40, color: "#100028", pitch: 60, dim: RIFT, shiny: true },
    [OMNIRIFT]: { id: "omnirift", name: "OMNIRIFT", value: 70000000000, rarity: 36, hardness: 55, color: "#e0c0ff", pitch: 1200, dim: RIFT, shiny: true },

    [ECLIPSEITE]: { id: "eclipseite", name: "Eclipseite", value: 5000, rarity: 22, hardness: 18, color: "#c8c8d8", pitch: 200, dim: SHADOWREALM },
    [UMBRALFORGE]: { id: "umbralforge", name: "Umbralforge", value: 50000, rarity: 26, hardness: 28, color: "#e0e0ff", pitch: 400, dim: SHADOWREALM },
    [NIGHTPULSE]: { id: "nightpulse", name: "Nightpulse", value: 500000, rarity: 30, hardness: 40, color: "#b0ffe8", pitch: 700, dim: SHADOWREALM },
    [VOIDBRIGHT]: { id: "voidbright", name: "VOID BRIGHT", value: 50000000000, rarity: 40, hardness: 70, color: "#ffffff", pitch: 1400, dim: SHADOWREALM, shiny: true, fanfare: true },
    [DECAQUITIN]: { id: "decaquitin", name: "DECAQUITIN", value: 9999999999999999, rarity: 99, hardness: 150, color: "#ffffff", pitch: 1600, dim: SHADOWREALM, shiny: true, fanfare: true, mega: true },
    [ABSOLUTESHADOW]: { id: "absoluteshadow", name: "ABSOLUTE SHADOW", value: 2500000000000000, rarity: 80, hardness: 120, color: "#f0f0ff", pitch: 1500, dim: SHADOWREALM, shiny: true, fanfare: true },
    [BEYONDQUITIN]: { id: "beyondquitin", name: "BEYONDQUITIN", value: 5e16, rarity: 120, hardness: 200, color: "#ffffff", pitch: 1700, dim: SHADOWREALM, shiny: true, fanfare: true, mega: true },
    [HEATSINGULARITY]: { id: "heatsingularity", name: "HEAT SINGULARITY", value: 2e17, rarity: 150, hardness: 280, color: "#ffe0ff", pitch: 1800, dim: SHADOWREALM, shiny: true, fanfare: true, mega: true },
    [ETERNALHEAT]: { id: "eternalheat", name: "ETERNAL HEAT", value: 1e18, rarity: 200, hardness: 400, color: "#ffffff", pitch: 2000, dim: SHADOWREALM, shiny: true, fanfare: true, mega: true },

  };

  const OVERWORLD_ORES = [
    COAL, COPPER, IRON, BRONZE, MULSTIN, TIN, SILVER, GOLD, LAPIS, QUARTZ, ZINC,
    EMERALD, RUBY, TOPAZ, SAPPHIRE, AMETHYST, BISMUTH, PLATINUM, URANIUM,
    DIAMOND, MYTHRIL, ADAMANT, NETHERITE, BEDROCK,
  ];
  const ABYSS_ORES = [VOIDITE, ECHO, CHRONITE, STARFRAG, AETHERITE, NULLSTONE];
  const NETHER_ORES = [BRIMSTONE, BLAZEITE, INFERNITE, MAGMA_CRYSTAL, HELLCORE];
  const FROST_ORES = [GLACITE, FROSTIRON, CRYONITE, POLARITE, ETERNIUM];
  const CHEESE_ORES = [CHEDDARITE, SWISSITE, BLUEVEIN, FONDUE, MOONCHEESE];
  const BLOOM_ORES = [MOSSITE, SPORELITE, VINECRYSTAL, BLOOMCORE, GAIUM];
  const TOXIC_ORES = [SLIMITE, ACIDITE, PLAGUITE, VENOMIUM, DECAYCORE];
  const CANDY_ORES = [SUGARITE, CARAMELITE, GUMDROP, COTTONITE, KINGCANDY];
  const STORM_ORES = [SPARKITE, THUNDERIUM, CLOUDSTONE, VOLTITE, STORMCORE, ZEUSCORE];
  const CRYSTAL_ORES = [PRISMITE, GLEAMSHARD, DIAMONDIUM, STARPRISM, COSMICGEM, INFINITIUM, BIGBANGITE];
  const SHADOW_ORES = [SHADEIRON, NIGHTGLASS, UMBRITE, VOIDCROWN, DARKSTAR, OBLIVIONITE];
  const OCEAN_ORES = [PEARLITE, ABYSSALITE, TIDALCRYSTAL, LEVIATHAN, OCEANHEART, POSEIDIUM];
  const NEON_ORES = [CYBERITE, PIXELIUM, LASERITE, HOLOGEM, MEGABYTE, SINGULARITYCHIP];
  const ANCIENT_ORES = [RELICIRON, RUNESTONE, TITANBONE, ELDERGEM, WORLDFORGE, ETERNALRELIC];
  const DREAM_ORES = [DREAMDUST, LUCIDITE, NIGHTMARE, ASTRALITE, SOMNIUM, REALITYSHARD, MULTIVERSE];
  const MIRAGE_ORES = [MIRAGITE, HEATGLASS, SUNBLEACH, OASISGEM, PHARAOHITE, DESERTSTAR];
  const HONEY_ORES = [HONEYITE, AMBROSIA, ROYALJELLY, BEEHIVECORE, NECTARIUM, QUEENSTONE];
  const VOLCANO_ORES = [BASALTITE, CINDERITE, LAVACORE, PYROCLAST, MAGMAHEART, ERUPTION];
  const FUNGI_ORES = [SPORESHARD, MYCELIUM, TOADSTOOL, FUNGCORE, MYCONITE, SPORENOVA];
  const AURORA_ORES = [BOREALITE, POLARLIGHT, SKYVEIN, AURORAGEM, NORTHSTAR, COSMOSHIMMER];
  const GEAR_ORES = [COGIRON, BRASSITE, STEAMCORE, GEARHEART, CLOCKWORK, TITANCOG];
  const GLITCH_ORES = [BITDUST, CORRUPTITE, ERRORGEM, NULLBYTE, CRASHCORE, SYSTEMBREAK];
  const RIFT_ORES = [RIFTDUST, TEARSTONE, VOIDFOLD, REALITYTEAR, EVENTHORIZON, OMNIRIFT];
  const SHADOWREALM_ORES = [ECLIPSEITE, UMBRALFORGE, NIGHTPULSE, VOIDBRIGHT, ABSOLUTESHADOW, DECAQUITIN, BEYONDQUITIN, HEATSINGULARITY, ETERNALHEAT];
  OVERWORLD_ORES.push(GODSTONE, UNIVERSIUM);
  ABYSS_ORES.push(OMEGAVOID);
  NETHER_ORES.push(SUNCORE);
  FROST_ORES.push(ABSOLUTEZERO);
  CHEESE_ORES.push(GALACTICCHEDDAR);
  BLOOM_ORES.push(WORLDFLOWER);
  TOXIC_ORES.push(APOCALYPTITE);
  CANDY_ORES.push(SUGARNOVA);
  const ALL_ORES = [
    ...OVERWORLD_ORES, ...ABYSS_ORES, ...NETHER_ORES, ...FROST_ORES, ...CHEESE_ORES,
    ...BLOOM_ORES, ...TOXIC_ORES, ...CANDY_ORES, ...STORM_ORES,
    ...CRYSTAL_ORES, ...SHADOW_ORES, ...OCEAN_ORES, ...NEON_ORES,
    ...ANCIENT_ORES, ...DREAM_ORES, ...MIRAGE_ORES, ...HONEY_ORES,
    ...VOLCANO_ORES, ...FUNGI_ORES, ...AURORA_ORES, ...GEAR_ORES, ...GLITCH_ORES, ...RIFT_ORES,
    ...SHADOWREALM_ORES,
  ];

  const BLOCK_HARDNESS = {
    [AIR]: 0, [GRASS]: 0.22, [DIRT]: 0.18, [ROCK]: 0.4, [COBBLE]: 0.45, [SAND]: 0.15,
    [LOG]: 0.45, [PLANKS]: 0.32, [LEAVES]: 0.1, [TORCH]: 0.05, [PORTAL]: 0.8,
    [ABYSS_ROCK]: 0.55, [NETHER_ROCK]: 0.5, [FROST_ROCK]: 0.48, [CHEESE_ROCK]: 0.4,
    [BLOOM_ROCK]: 0.42, [TOXIC_ROCK]: 0.46, [CANDY_ROCK]: 0.38, [STORM_ROCK]: 0.5,
    [CRYSTAL_ROCK]: 0.5, [SHADOW_ROCK]: 0.52, [OCEAN_ROCK]: 0.45, [NEON_ROCK]: 0.48,
    [ANCIENT_ROCK]: 0.55, [DREAM_ROCK]: 0.4, [MIRAGE_ROCK]: 0.44, [HONEY_ROCK]: 0.36,
    [VOLCANO_ROCK]: 0.52, [FUNGI_ROCK]: 0.4, [AURORA_ROCK]: 0.45, [GEAR_ROCK]: 0.55,
    [GLITCH_ROCK]: 0.48, [RIFT_ROCK]: 0.58, [REALM_ROCK]: 0.7,
  };
  for (const t of Object.keys(ORE_INFO)) BLOCK_HARDNESS[t] = ORE_INFO[t].hardness;

  function hardnessOf(type) {
    return BLOCK_HARDNESS[type] ?? 0.5;
  }

  /** Mine time at pick 0: ∛(score). 1k XP → 10s, 1M XP → 100s */
  function hardnessFromValue(value) {
    return Math.max(0.08, Math.cbrt(Math.max(1, Number(value) || 1)));
  }

  function syncOreHardnessFromValue() {
    for (const key of Object.keys(ORE_INFO)) {
      const info = ORE_INFO[key];
      if (!info) continue;
      info.hardness = hardnessFromValue(info.value);
      BLOCK_HARDNESS[key] = info.hardness;
    }
  }

  /** After a vein rule matches, high-value ores still fail most of the time (∝ 1/∛value) */
  function orePassesRarity(type, x, y, z) {
    const info = ORE_INFO[type];
    if (!info) return true;
    const v = Math.max(1, Number(info.value) || 1);
    const chance = Math.min(1, 10 / Math.cbrt(v));
    return hash3i(x * 19 + 3, y * 7 + 11, z * 13 + 5) < chance;
  }

  function rarityStars(n) {
    const filled = Math.min(5, Math.ceil(n / 4));
    return "★".repeat(filled) + "☆".repeat(5 - filled);
  }

  /** Approximate 1-in-N stone chance from vein thresh × value rarity gate. */
  function oreSpawnOneIn(type) {
    const info = ORE_INFO[type];
    if (!info) return 1;
    const v = Math.max(1, Number(info.value) || 1);
    const valueP = Math.min(1, 10 / Math.cbrt(v));
    let veinP = 0.08;
    const rule = ORE_SPAWN_RULE[type];
    if (rule) {
      veinP = Math.max(1e-12, 1 - rule.thresh);
    } else if (info.proc) {
      const listLen = Math.max(1, (PROC_BY_DIM[info.dim] || []).length);
      veinP = 0.022 / listLen;
    } else if (info.rarity) {
      veinP = Math.max(1e-6, 1 / Math.pow(1.4, info.rarity));
    }
    const p = Math.max(1e-18, veinP * valueP);
    return Math.max(1, Math.round(1 / p));
  }

  function formatRarityOdds(type) {
    return "1/" + formatScore(oreSpawnOneIn(type));
  }

  function formatScore(n) {
    n = Number(n) || 0;
    const abs = Math.abs(n);
    const sign = n < 0 ? "-" : "";
    if (abs >= 1e18) return sign + (abs / 1e18).toFixed(2) + "Qi";
    if (abs >= 1e15) return sign + (abs / 1e15).toFixed(2) + "Q";
    if (abs >= 1e12) return sign + (abs / 1e12).toFixed(2) + "T";
    if (abs >= 1e9) return sign + (abs / 1e9).toFixed(2) + "B";
    if (abs >= 1e6) return sign + (abs / 1e6).toFixed(2) + "M";
    if (abs >= 1e4) return sign + (abs / 1e3).toFixed(1) + "K";
    return sign + String(Math.floor(abs));
  }

  function formatMineTime(hardness, pickLevel = 0) {
    const speed = 1 + pickLevel * 0.45;
    const sec = Math.max(0.08, hardness) / speed;
    if (sec < 1) return Math.round(sec * 1000) + " ms";
    if (sec < 60) return sec.toFixed(1) + " s";
    const m = Math.floor(sec / 60);
    const s = Math.round(sec % 60);
    return m + "m " + s + "s";
  }

  const DIM_ORE_MAP = {
    [ABYSS]: ABYSS_ORES, [NETHER]: NETHER_ORES, [FROST]: FROST_ORES, [CHEESE]: CHEESE_ORES,
    [BLOOM]: BLOOM_ORES, [TOXIC]: TOXIC_ORES, [CANDY]: CANDY_ORES, [STORM]: STORM_ORES,
    [CRYSTAL]: CRYSTAL_ORES, [SHADOW]: SHADOW_ORES, [OCEAN]: OCEAN_ORES, [NEON]: NEON_ORES,
    [ANCIENT]: ANCIENT_ORES, [DREAM]: DREAM_ORES, [MIRAGE]: MIRAGE_ORES, [HONEY]: HONEY_ORES,
    [VOLCANO]: VOLCANO_ORES, [FUNGI]: FUNGI_ORES, [AURORA]: AURORA_ORES, [GEAR]: GEAR_ORES,
    [GLITCH]: GLITCH_ORES, [RIFT]: RIFT_ORES, [SHADOWREALM]: SHADOWREALM_ORES,
  };
  const DIM_ROCK_MAP = {
    [ABYSS]: ABYSS_ROCK, [NETHER]: NETHER_ROCK, [FROST]: FROST_ROCK, [CHEESE]: CHEESE_ROCK,
    [BLOOM]: BLOOM_ROCK, [TOXIC]: TOXIC_ROCK, [CANDY]: CANDY_ROCK, [STORM]: STORM_ROCK,
    [CRYSTAL]: CRYSTAL_ROCK, [SHADOW]: SHADOW_ROCK, [OCEAN]: OCEAN_ROCK, [NEON]: NEON_ROCK,
    [ANCIENT]: ANCIENT_ROCK, [DREAM]: DREAM_ROCK, [MIRAGE]: MIRAGE_ROCK, [HONEY]: HONEY_ROCK,
    [VOLCANO]: VOLCANO_ROCK, [FUNGI]: FUNGI_ROCK, [AURORA]: AURORA_ROCK, [GEAR]: GEAR_ROCK,
    [GLITCH]: GLITCH_ROCK, [RIFT]: RIFT_ROCK, [SHADOWREALM]: REALM_ROCK,
  };

  // ——— 10000 procedural ores (filled after noise helpers exist) ———
  const PROC_ORE_START = 1000;
  const PROC_ORE_COUNT = 10000;
  const PROC_TILE_VARIANTS = 64;
  const PROC_BY_DIM = Object.create(null);
  const PROC_ORE_LIST = [];

  function oresForDim(dim) {
    return DIM_ORE_MAP[dim] || OVERWORLD_ORES;
  }

  function rockForDim(dim) {
    return DIM_ROCK_MAP[dim] || ROCK;
  }

  const TILE_PX = 16;
  const CHUNK = 16;
  // Keep the live set small — big rings = lag + invisible mesh backlog
  const VIEW_R = 2;
  const VIEW_Y = 2;
  const UNLOAD_R = 4;
  const GEN_PER_FRAME = 3;
  const MESH_PER_FRAME = 4;

  const PLAYER_W = 0.6;
  const PLAYER_H = 1.8;
  const EYE = 1.62;
  const GRAVITY = 28;
  const JUMP = 8.6;
  const WALK = 5.6;
  const SPRINT = 8.4;

  const PICK_MAX = 100;
  const FORT_MAX = 100;
  const LAMP_MAX = 100;
  const JUMP_MAX = 100;
  const BOOT_MAX = 100;
  const WEALTH_MAX = 100;
  const REACH_MAX = 100;
  const DRILL_MAX = 100;
  const MAGNET_MAX = 100;
  const SHADOW_REALM_SCORE = 1000000;

  const OW_ORE_RULES = [
    { type: BEDROCK, minD: 70, maxD: 9999, scale: 0.2, thresh: 0.972, seed: 19.1 },
    { type: NETHERITE, minD: 55, maxD: 120, scale: 0.18, thresh: 0.96, seed: 18.1 },
    { type: ADAMANT, minD: 52, maxD: 115, scale: 0.175, thresh: 0.955, seed: 17.6 },
    { type: MYTHRIL, minD: 48, maxD: 110, scale: 0.17, thresh: 0.95, seed: 17.1 },
    { type: DIAMOND, minD: 40, maxD: 100, scale: 0.16, thresh: 0.94, seed: 16.1 },
    { type: URANIUM, minD: 35, maxD: 95, scale: 0.15, thresh: 0.93, seed: 15.1 },
    { type: PLATINUM, minD: 32, maxD: 92, scale: 0.15, thresh: 0.925, seed: 14.6 },
    { type: BISMUTH, minD: 30, maxD: 90, scale: 0.15, thresh: 0.92, seed: 14.1 },
    { type: AMETHYST, minD: 26, maxD: 80, scale: 0.14, thresh: 0.91, seed: 13.1 },
    { type: SAPPHIRE, minD: 22, maxD: 75, scale: 0.14, thresh: 0.90, seed: 12.1 },
    { type: TOPAZ, minD: 18, maxD: 70, scale: 0.13, thresh: 0.885, seed: 11.1 },
    { type: RUBY, minD: 16, maxD: 65, scale: 0.13, thresh: 0.875, seed: 10.1 },
    { type: EMERALD, minD: 14, maxD: 58, scale: 0.12, thresh: 0.86, seed: 9.1 },
    { type: ZINC, minD: 13, maxD: 56, scale: 0.12, thresh: 0.852, seed: 8.6 },
    { type: QUARTZ, minD: 12, maxD: 55, scale: 0.12, thresh: 0.845, seed: 8.1 },
    { type: LAPIS, minD: 10, maxD: 50, scale: 0.11, thresh: 0.83, seed: 7.1 },
    { type: GOLD, minD: 8, maxD: 48, scale: 0.11, thresh: 0.815, seed: 6.1 },
    { type: SILVER, minD: 6, maxD: 45, scale: 0.1, thresh: 0.80, seed: 5.5 },
    { type: TIN, minD: 5, maxD: 43, scale: 0.1, thresh: 0.79, seed: 5.3 },
    { type: MULSTIN, minD: 5, maxD: 42, scale: 0.1, thresh: 0.78, seed: 5.1 },
    { type: BRONZE, minD: 3, maxD: 38, scale: 0.095, thresh: 0.76, seed: 4.5 },
    { type: IRON, minD: 4, maxD: 40, scale: 0.095, thresh: 0.75, seed: 4.1 },
    { type: COPPER, minD: 2, maxD: 35, scale: 0.09, thresh: 0.72, seed: 3.1 },
    { type: COAL, minD: 1, maxD: 30, scale: 0.085, thresh: 0.68, seed: 2.1 },
  ];

  const ABYSS_ORE_RULES = [
    { type: NULLSTONE, minD: 60, maxD: 9999, scale: 0.2, thresh: 0.96, seed: 39.1 },
    { type: AETHERITE, minD: 45, maxD: 9999, scale: 0.18, thresh: 0.95, seed: 40.1 },
    { type: STARFRAG, minD: 30, maxD: 120, scale: 0.16, thresh: 0.92, seed: 41.1 },
    { type: CHRONITE, minD: 16, maxD: 90, scale: 0.14, thresh: 0.88, seed: 42.1 },
    { type: ECHO, minD: 6, maxD: 70, scale: 0.12, thresh: 0.82, seed: 43.1 },
    { type: VOIDITE, minD: 1, maxD: 55, scale: 0.1, thresh: 0.72, seed: 44.1 },
  ];

  const NETHER_ORE_RULES = [
    { type: HELLCORE, minD: 50, maxD: 9999, scale: 0.18, thresh: 0.955, seed: 50.1 },
    { type: MAGMA_CRYSTAL, minD: 28, maxD: 110, scale: 0.16, thresh: 0.915, seed: 51.1 },
    { type: INFERNITE, minD: 14, maxD: 85, scale: 0.14, thresh: 0.88, seed: 52.1 },
    { type: BLAZEITE, minD: 5, maxD: 65, scale: 0.12, thresh: 0.82, seed: 53.1 },
    { type: BRIMSTONE, minD: 0, maxD: 50, scale: 0.1, thresh: 0.7, seed: 54.1 },
  ];

  const FROST_ORE_RULES = [
    { type: ETERNIUM, minD: 50, maxD: 9999, scale: 0.18, thresh: 0.955, seed: 60.1 },
    { type: POLARITE, minD: 28, maxD: 110, scale: 0.16, thresh: 0.918, seed: 61.1 },
    { type: CRYONITE, minD: 14, maxD: 85, scale: 0.14, thresh: 0.885, seed: 62.1 },
    { type: FROSTIRON, minD: 5, maxD: 65, scale: 0.12, thresh: 0.825, seed: 63.1 },
    { type: GLACITE, minD: 0, maxD: 50, scale: 0.1, thresh: 0.7, seed: 64.1 },
  ];

  const CHEESE_ORE_RULES = [
    { type: MOONCHEESE, minD: 45, maxD: 9999, scale: 0.18, thresh: 0.95, seed: 70.1 },
    { type: FONDUE, minD: 24, maxD: 100, scale: 0.15, thresh: 0.91, seed: 71.1 },
    { type: BLUEVEIN, minD: 12, maxD: 75, scale: 0.13, thresh: 0.86, seed: 72.1 },
    { type: SWISSITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 73.1 },
    { type: CHEDDARITE, minD: 0, maxD: 40, scale: 0.095, thresh: 0.68, seed: 74.1 },
  ];

  const BLOOM_ORE_RULES = [
    { type: GAIUM, minD: 45, maxD: 9999, scale: 0.18, thresh: 0.952, seed: 80.1 },
    { type: BLOOMCORE, minD: 26, maxD: 100, scale: 0.15, thresh: 0.912, seed: 81.1 },
    { type: VINECRYSTAL, minD: 12, maxD: 75, scale: 0.13, thresh: 0.865, seed: 82.1 },
    { type: SPORELITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.805, seed: 83.1 },
    { type: MOSSITE, minD: 0, maxD: 40, scale: 0.095, thresh: 0.69, seed: 84.1 },
  ];

  const TOXIC_ORE_RULES = [
    { type: DECAYCORE, minD: 48, maxD: 9999, scale: 0.18, thresh: 0.954, seed: 90.1 },
    { type: VENOMIUM, minD: 26, maxD: 100, scale: 0.15, thresh: 0.91, seed: 91.1 },
    { type: PLAGUITE, minD: 12, maxD: 75, scale: 0.13, thresh: 0.86, seed: 92.1 },
    { type: ACIDITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 93.1 },
    { type: SLIMITE, minD: 0, maxD: 40, scale: 0.095, thresh: 0.685, seed: 94.1 },
  ];

  const CANDY_ORE_RULES = [
    { type: KINGCANDY, minD: 45, maxD: 9999, scale: 0.18, thresh: 0.95, seed: 100.1 },
    { type: COTTONITE, minD: 24, maxD: 100, scale: 0.15, thresh: 0.908, seed: 101.1 },
    { type: GUMDROP, minD: 10, maxD: 75, scale: 0.13, thresh: 0.855, seed: 102.1 },
    { type: CARAMELITE, minD: 3, maxD: 55, scale: 0.11, thresh: 0.795, seed: 103.1 },
    { type: SUGARITE, minD: 0, maxD: 40, scale: 0.095, thresh: 0.67, seed: 104.1 },
  ];

  const STORM_ORE_RULES = [

    { type: ZEUSCORE, minD: 80, maxD: 9999, scale: 0.22, thresh: 0.985, seed: 119.1 },

    { type: STORMCORE, minD: 50, maxD: 9999, scale: 0.18, thresh: 0.955, seed: 110.1 },

    { type: VOLTITE, minD: 28, maxD: 110, scale: 0.15, thresh: 0.915, seed: 111.1 },

    { type: CLOUDSTONE, minD: 14, maxD: 80, scale: 0.13, thresh: 0.87, seed: 112.1 },

    { type: THUNDERIUM, minD: 5, maxD: 60, scale: 0.11, thresh: 0.81, seed: 113.1 },

    { type: SPARKITE, minD: 0, maxD: 45, scale: 0.1, thresh: 0.7, seed: 114.1 },

  ];



  OW_ORE_RULES.unshift(
    { type: UNIVERSIUM, minD: 90, maxD: 9999, scale: 0.22, thresh: 0.982, seed: 0.5 },
    { type: GODSTONE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.972, seed: 0.7 }
  );

  ABYSS_ORE_RULES.unshift({ type: OMEGAVOID, minD: 80, maxD: 9999, scale: 0.22, thresh: 0.986, seed: 38.1 });

  NETHER_ORE_RULES.unshift({ type: SUNCORE, minD: 75, maxD: 9999, scale: 0.22, thresh: 0.985, seed: 49.1 });

  FROST_ORE_RULES.unshift({ type: ABSOLUTEZERO, minD: 75, maxD: 9999, scale: 0.22, thresh: 0.985, seed: 59.1 });

  CHEESE_ORE_RULES.unshift({ type: GALACTICCHEDDAR, minD: 70, maxD: 9999, scale: 0.22, thresh: 0.984, seed: 69.1 });

  BLOOM_ORE_RULES.unshift({ type: WORLDFLOWER, minD: 70, maxD: 9999, scale: 0.22, thresh: 0.984, seed: 79.1 });

  TOXIC_ORE_RULES.unshift({ type: APOCALYPTITE, minD: 70, maxD: 9999, scale: 0.22, thresh: 0.984, seed: 89.1 });

  CANDY_ORE_RULES.unshift({ type: SUGARNOVA, minD: 70, maxD: 9999, scale: 0.22, thresh: 0.984, seed: 99.1 });



  const CRYSTAL_ORE_RULES = [

    { type: BIGBANGITE, minD: 110, maxD: 9999, scale: 0.25, thresh: 0.994, seed: 120.1 },

    { type: INFINITIUM, minD: 85, maxD: 9999, scale: 0.23, thresh: 0.988, seed: 121.1 },

    { type: COSMICGEM, minD: 60, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 122.1 },

    { type: STARPRISM, minD: 30, maxD: 120, scale: 0.16, thresh: 0.93, seed: 123.1 },

    { type: DIAMONDIUM, minD: 14, maxD: 80, scale: 0.13, thresh: 0.88, seed: 124.1 },

    { type: GLEAMSHARD, minD: 4, maxD: 55, scale: 0.11, thresh: 0.81, seed: 125.1 },

    { type: PRISMITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.7, seed: 126.1 },

  ];

  const SHADOW_ORE_RULES = [

    { type: OBLIVIONITE, minD: 90, maxD: 9999, scale: 0.23, thresh: 0.989, seed: 130.1 },

    { type: DARKSTAR, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.979, seed: 131.1 },

    { type: VOIDCROWN, minD: 32, maxD: 120, scale: 0.16, thresh: 0.93, seed: 132.1 },

    { type: UMBRITE, minD: 14, maxD: 80, scale: 0.13, thresh: 0.875, seed: 133.1 },

    { type: NIGHTGLASS, minD: 4, maxD: 55, scale: 0.11, thresh: 0.805, seed: 134.1 },

    { type: SHADEIRON, minD: 0, maxD: 40, scale: 0.1, thresh: 0.7, seed: 135.1 },

  ];

  const OCEAN_ORE_RULES = [

    { type: POSEIDIUM, minD: 90, maxD: 9999, scale: 0.23, thresh: 0.989, seed: 140.1 },

    { type: OCEANHEART, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 141.1 },

    { type: LEVIATHAN, minD: 32, maxD: 120, scale: 0.16, thresh: 0.928, seed: 142.1 },

    { type: TIDALCRYSTAL, minD: 14, maxD: 80, scale: 0.13, thresh: 0.87, seed: 143.1 },

    { type: ABYSSALITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 144.1 },

    { type: PEARLITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 145.1 },

  ];

  const NEON_ORE_RULES = [

    { type: SINGULARITYCHIP, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 150.1 },

    { type: MEGABYTE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.98, seed: 151.1 },

    { type: HOLOGEM, minD: 30, maxD: 120, scale: 0.16, thresh: 0.93, seed: 152.1 },

    { type: LASERITE, minD: 12, maxD: 80, scale: 0.13, thresh: 0.87, seed: 153.1 },

    { type: PIXELIUM, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 154.1 },

    { type: CYBERITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 155.1 },

  ];

  const ANCIENT_ORE_RULES = [

    { type: ETERNALRELIC, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 160.1 },

    { type: WORLDFORGE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.979, seed: 161.1 },

    { type: ELDERGEM, minD: 30, maxD: 120, scale: 0.16, thresh: 0.93, seed: 162.1 },

    { type: TITANBONE, minD: 12, maxD: 80, scale: 0.13, thresh: 0.87, seed: 163.1 },

    { type: RUNESTONE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.805, seed: 164.1 },

    { type: RELICIRON, minD: 0, maxD: 40, scale: 0.1, thresh: 0.7, seed: 165.1 },

  ];

  const DREAM_ORE_RULES = [

    { type: MULTIVERSE, minD: 120, maxD: 9999, scale: 0.26, thresh: 0.995, seed: 170.1 },

    { type: REALITYSHARD, minD: 90, maxD: 9999, scale: 0.23, thresh: 0.99, seed: 171.1 },

    { type: SOMNIUM, minD: 60, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 172.1 },

    { type: ASTRALITE, minD: 28, maxD: 120, scale: 0.16, thresh: 0.925, seed: 173.1 },

    { type: NIGHTMARE, minD: 12, maxD: 80, scale: 0.13, thresh: 0.865, seed: 174.1 },

    { type: LUCIDITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 175.1 },

    { type: DREAMDUST, minD: 0, maxD: 40, scale: 0.1, thresh: 0.68, seed: 176.1 },

  ];

  const MIRAGE_ORE_RULES = [

    { type: DESERTSTAR, minD: 90, maxD: 9999, scale: 0.23, thresh: 0.989, seed: 180.1 },

    { type: PHARAOHITE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.979, seed: 181.1 },

    { type: OASISGEM, minD: 28, maxD: 120, scale: 0.16, thresh: 0.925, seed: 182.1 },

    { type: SUNBLEACH, minD: 12, maxD: 80, scale: 0.13, thresh: 0.865, seed: 183.1 },

    { type: HEATGLASS, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 184.1 },

    { type: MIRAGITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 185.1 },

  ];

  const HONEY_ORE_RULES = [

    { type: QUEENSTONE, minD: 90, maxD: 9999, scale: 0.23, thresh: 0.989, seed: 190.1 },

    { type: NECTARIUM, minD: 60, maxD: 9999, scale: 0.2, thresh: 0.977, seed: 191.1 },

    { type: BEEHIVECORE, minD: 28, maxD: 110, scale: 0.16, thresh: 0.92, seed: 192.1 },

    { type: ROYALJELLY, minD: 12, maxD: 75, scale: 0.13, thresh: 0.86, seed: 193.1 },

    { type: AMBROSIA, minD: 4, maxD: 55, scale: 0.11, thresh: 0.79, seed: 194.1 },

    { type: HONEYITE, minD: 0, maxD: 40, scale: 0.095, thresh: 0.67, seed: 195.1 },

  ];



  const VOLCANO_ORE_RULES = [
    { type: ERUPTION, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 200.1 },
    { type: MAGMAHEART, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 201.1 },
    { type: PYROCLAST, minD: 30, maxD: 120, scale: 0.16, thresh: 0.92, seed: 202.1 },
    { type: LAVACORE, minD: 14, maxD: 85, scale: 0.14, thresh: 0.87, seed: 203.1 },
    { type: CINDERITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 204.1 },
    { type: BASALTITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 205.1 },
  ];
  const FUNGI_ORE_RULES = [
    { type: SPORENOVA, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 210.1 },
    { type: MYCONITE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 211.1 },
    { type: FUNGCORE, minD: 28, maxD: 110, scale: 0.16, thresh: 0.918, seed: 212.1 },
    { type: TOADSTOOL, minD: 12, maxD: 80, scale: 0.13, thresh: 0.86, seed: 213.1 },
    { type: MYCELIUM, minD: 4, maxD: 55, scale: 0.11, thresh: 0.795, seed: 214.1 },
    { type: SPORESHARD, minD: 0, maxD: 40, scale: 0.1, thresh: 0.68, seed: 215.1 },
  ];
  const AURORA_ORE_RULES = [
    { type: COSMOSHIMMER, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 220.1 },
    { type: NORTHSTAR, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 221.1 },
    { type: AURORAGEM, minD: 28, maxD: 110, scale: 0.16, thresh: 0.92, seed: 222.1 },
    { type: SKYVEIN, minD: 12, maxD: 80, scale: 0.13, thresh: 0.865, seed: 223.1 },
    { type: POLARLIGHT, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 224.1 },
    { type: BOREALITE, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 225.1 },
  ];
  const GEAR_ORE_RULES = [
    { type: TITANCOG, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 230.1 },
    { type: CLOCKWORK, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 231.1 },
    { type: GEARHEART, minD: 28, maxD: 110, scale: 0.16, thresh: 0.92, seed: 232.1 },
    { type: STEAMCORE, minD: 12, maxD: 80, scale: 0.13, thresh: 0.865, seed: 233.1 },
    { type: BRASSITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 234.1 },
    { type: COGIRON, minD: 0, maxD: 40, scale: 0.1, thresh: 0.7, seed: 235.1 },
  ];
  const GLITCH_ORE_RULES = [
    { type: SYSTEMBREAK, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 240.1 },
    { type: CRASHCORE, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 241.1 },
    { type: NULLBYTE, minD: 28, maxD: 110, scale: 0.16, thresh: 0.92, seed: 242.1 },
    { type: ERRORGEM, minD: 12, maxD: 80, scale: 0.13, thresh: 0.86, seed: 243.1 },
    { type: CORRUPTITE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.795, seed: 244.1 },
    { type: BITDUST, minD: 0, maxD: 40, scale: 0.1, thresh: 0.68, seed: 245.1 },
  ];
  const RIFT_ORE_RULES = [
    { type: OMNIRIFT, minD: 95, maxD: 9999, scale: 0.24, thresh: 0.99, seed: 250.1 },
    { type: EVENTHORIZON, minD: 65, maxD: 9999, scale: 0.2, thresh: 0.978, seed: 251.1 },
    { type: REALITYTEAR, minD: 28, maxD: 110, scale: 0.16, thresh: 0.92, seed: 252.1 },
    { type: VOIDFOLD, minD: 12, maxD: 80, scale: 0.13, thresh: 0.865, seed: 253.1 },
    { type: TEARSTONE, minD: 4, maxD: 55, scale: 0.11, thresh: 0.8, seed: 254.1 },
    { type: RIFTDUST, minD: 0, maxD: 40, scale: 0.1, thresh: 0.69, seed: 255.1 },
  ];

  const EXTRA_DIM_RULES = {
    [CRYSTAL]: CRYSTAL_ORE_RULES, [SHADOW]: SHADOW_ORE_RULES, [OCEAN]: OCEAN_ORE_RULES,
    [NEON]: NEON_ORE_RULES, [ANCIENT]: ANCIENT_ORE_RULES, [DREAM]: DREAM_ORE_RULES,
    [MIRAGE]: MIRAGE_ORE_RULES, [HONEY]: HONEY_ORE_RULES,
    [VOLCANO]: VOLCANO_ORE_RULES, [FUNGI]: FUNGI_ORE_RULES, [AURORA]: AURORA_ORE_RULES,
    [GEAR]: GEAR_ORE_RULES, [GLITCH]: GLITCH_ORE_RULES, [RIFT]: RIFT_ORE_RULES,
    [SHADOWREALM]: [
      { type: ETERNALHEAT, minD: 260, maxD: 9999, scale: 0.38, thresh: 0.99985, seed: 790.1 },
      { type: HEATSINGULARITY, minD: 220, maxD: 9999, scale: 0.35, thresh: 0.9997, seed: 791.1 },
      { type: BEYONDQUITIN, minD: 200, maxD: 9999, scale: 0.34, thresh: 0.99955, seed: 792.1 },
      { type: DECAQUITIN, minD: 180, maxD: 9999, scale: 0.32, thresh: 0.9994, seed: 777.1 },
      { type: ABSOLUTESHADOW, minD: 140, maxD: 9999, scale: 0.28, thresh: 0.9985, seed: 778.1 },
      { type: VOIDBRIGHT, minD: 100, maxD: 9999, scale: 0.24, thresh: 0.996, seed: 779.1 },
      { type: NIGHTPULSE, minD: 50, maxD: 180, scale: 0.18, thresh: 0.97, seed: 780.1 },
      { type: UMBRALFORGE, minD: 20, maxD: 120, scale: 0.15, thresh: 0.93, seed: 781.1 },
      { type: ECLIPSEITE, minD: 0, maxD: 70, scale: 0.12, thresh: 0.82, seed: 782.1 },
    ],
  };

  const ORE_SPAWN_RULE = Object.create(null);
  (function indexSpawnRules() {
    const packs = [
      OW_ORE_RULES, ABYSS_ORE_RULES, NETHER_ORE_RULES, FROST_ORE_RULES, CHEESE_ORE_RULES,
      BLOOM_ORE_RULES, TOXIC_ORE_RULES, CANDY_ORE_RULES, STORM_ORE_RULES,
      CRYSTAL_ORE_RULES, SHADOW_ORE_RULES, OCEAN_ORE_RULES, NEON_ORE_RULES,
      ANCIENT_ORE_RULES, DREAM_ORE_RULES, MIRAGE_ORE_RULES, HONEY_ORE_RULES,
      VOLCANO_ORE_RULES, FUNGI_ORE_RULES, AURORA_ORE_RULES, GEAR_ORE_RULES,
      GLITCH_ORE_RULES, RIFT_ORE_RULES,
    ];
    for (const rules of packs) {
      for (const rule of rules) ORE_SPAWN_RULE[rule.type] = rule;
    }
    for (const rules of Object.values(EXTRA_DIM_RULES)) {
      for (const rule of rules) ORE_SPAWN_RULE[rule.type] = rule;
    }
  })();

  function chunkKey(dim, cx, cy, cz) {
    return dim + ":" + cx + ":" + cy + ":" + cz;
  }

  function idx(x, y, z) {
    return x + z * CHUNK + y * CHUNK * CHUNK;
  }

  function hash2i(x, z) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function hash3i(x, y, z) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1449055721);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function fade(t) { return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function valueNoise(x, z) {
    const x0 = Math.floor(x), z0 = Math.floor(z);
    const fx = fade(x - x0), fz = fade(z - z0);
    return lerp(
      lerp(hash2i(x0, z0), hash2i(x0 + 1, z0), fx),
      lerp(hash2i(x0, z0 + 1), hash2i(x0 + 1, z0 + 1), fx),
      fz
    );
  }

  function valueNoise3(x, y, z) {
    const x0 = Math.floor(x), y0 = Math.floor(y), z0 = Math.floor(z);
    const fx = fade(x - x0), fy = fade(y - y0), fz = fade(z - z0);
    const n = (a, b, c) => hash3i(a, b, c);
    const x00 = lerp(n(x0, y0, z0), n(x0 + 1, y0, z0), fx);
    const x10 = lerp(n(x0, y0 + 1, z0), n(x0 + 1, y0 + 1, z0), fx);
    const x01 = lerp(n(x0, y0, z0 + 1), n(x0 + 1, y0, z0 + 1), fx);
    const x11 = lerp(n(x0, y0 + 1, z0 + 1), n(x0 + 1, y0 + 1, z0 + 1), fx);
    return lerp(lerp(x00, x10, fy), lerp(x01, x11, fy), fz);
  }

  function fbm(x, z) {
    return valueNoise(x, z) * 0.55 + valueNoise(x * 2, z * 2) * 0.3 + valueNoise(x * 4, z * 4) * 0.15;
  }

  function mulberry32(seed) {
    return () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function tryProcOre(dim, depth, x, y, z) {
    const list = PROC_BY_DIM[dim];
    if (!list || !list.length) return null;
    // Much rarer proc spawns — deep helps a little
    const thresh = 0.978 - Math.min(0.025, depth * 0.0002);
    const n = valueNoise3(x * 0.085 + 77.7, y * 0.085, z * 0.085 + 33.3);
    if (n < thresh) return null;
    const h = hash3i(x * 3 + 11, y + 5, z * 7 + 19);
    const deep = Math.min(1, depth / 120);
    const bias = Math.floor(list.length * (0.25 + deep * 0.7));
    const span = Math.max(1, list.length - bias);
    const idx = bias + Math.floor(h * span);
    const type = list[Math.min(list.length - 1, idx)];
    if (!orePassesRarity(type, x, y, z)) return null;
    return type;
  }

  (function buildProcOres() {
    const PREFIX = [
      "Aether", "Blood", "Star", "Void", "Solar", "Lunar", "Chaos", "Myth", "Hyper", "Ultra",
      "Neon", "Crystal", "Shadow", "Frost", "Magma", "Storm", "Dream", "Quantum", "Omega", "Prime",
      "Giga", "Tera", "Nova", "Cosmic", "Astral", "Rune", "Soul", "Dark", "Light", "Thunder",
      "Flame", "Ice", "Jade", "Ruby", "Gold", "Iron", "Sky", "Deep", "Wild", "Pure",
      "Ancient", "Eternal", "Divine", "Cursed", "Toxic", "Sweet", "Sharp", "Bright", "Swift", "Heavy",
      "Royal", "Silent", "Lucky", "Epic", "Legendary", "Mythic", "Godly", "Alien", "Cyber", "Pixel",
      "Honey", "Sand", "Tide", "Spark", "Glow", "Flash", "Bolt", "Core", "Heart", "Fang",
      "Wing", "Horn", "Scale", "Shard", "Alloy", "Dust", "Vein", "Orb", "Cube", "Prism",
      "Flux", "Plasma", "Photon", "Neutron", "Quark", "Chrono", "Psycho", "Necro", "Pyro", "Cryo",
      "Geo", "Bio", "Nano", "Macro", "Mega", "Mini", "Turbo", "Sonic", "Radio", "Electro",
    ];
    const SUFFIX = ["ite", "ium", "ine", "yte", "ore", "gem", "on", "al", "ar", "us", "is"];
    const dims = [
      OVERWORLD, ABYSS, NETHER, FROST, CHEESE, BLOOM, TOXIC, CANDY, STORM,
      CRYSTAL, SHADOW, OCEAN, NEON, ANCIENT, DREAM, MIRAGE, HONEY,
      VOLCANO, FUNGI, AURORA, GEAR, GLITCH, RIFT, SHADOWREALM,
    ];
    for (const d of dims) PROC_BY_DIM[d] = [];
    function rgbToHex(r, g, b) {
      return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, v | 0)).toString(16).padStart(2, "0")).join("");
    }
    for (let i = 0; i < PROC_ORE_COUNT; i++) {
      const type = PROC_ORE_START + i;
      const rng = mulberry32(44000 + i * 13);
      const t = i / (PROC_ORE_COUNT - 1);
      const value = Math.max(40, Math.floor(Math.exp(Math.log(40) + t * t * (Math.log(5e11) - Math.log(40)))));
      const rarity = Math.min(50, 5 + Math.floor(t * 45));
      const hardness = hardnessFromValue(value);
      const shiny = t > 0.82 || i % 37 === 0;
      const dim = dims[i % dims.length];
      const hue = Math.floor(rng() * 360);
      const sat = 40 + Math.floor(rng() * 55);
      const lit = 35 + Math.floor(rng() * 45);
      const c = (1 - Math.abs(2 * (lit / 100) - 1)) * (sat / 100);
      const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
      const m = lit / 100 - c / 2;
      let r = 0, g = 0, b = 0;
      if (hue < 60) { r = c; g = x; }
      else if (hue < 120) { r = x; g = c; }
      else if (hue < 180) { g = c; b = x; }
      else if (hue < 240) { g = x; b = c; }
      else if (hue < 300) { r = x; b = c; }
      else { r = c; b = x; }
      const R = Math.floor((r + m) * 255), G = Math.floor((g + m) * 255), B = Math.floor((b + m) * 255);
      const rng2 = mulberry32(12000 + i * 97);
      const a = PREFIX[Math.floor(rng2() * PREFIX.length)];
      const bb = PREFIX[Math.floor(rng2() * PREFIX.length)];
      const s = SUFFIX[Math.floor(rng2() * SUFFIX.length)];
      let name = a === bb ? a + s : a + bb.toLowerCase() + s;
      name = name.charAt(0).toUpperCase() + name.slice(1);
      const id = "proc_" + i;
      ORE_INFO[type] = {
        id, name: shiny ? name.toUpperCase() : name, value, rarity, hardness,
        color: rgbToHex(R, G, B), pitch: 120 + Math.floor(t * 1000), dim, shiny,
        proc: true, tileVariant: i % PROC_TILE_VARIANTS,
      };
      NAMES[type] = ORE_INFO[type].name;
      BLOCK_HARDNESS[type] = hardness;
      PROC_ORE_LIST.push(type);
      PROC_BY_DIM[dim].push(type);
      ALL_ORES.push(type);
      if (DIM_ORE_MAP[dim]) DIM_ORE_MAP[dim].push(type);
      else if (dim === OVERWORLD) OVERWORLD_ORES.push(type);
    }
    syncOreHardnessFromValue();
  })();


  function setPx(data, x, y, r, g, b, a = 255) {
    const i = (y * TILE_PX + x) * 4;
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = a;
  }

  function jitter(rng, base, spread) {
    return Math.max(0, Math.min(255, base + Math.floor((rng() - 0.5) * spread)));
  }

  function heightAt(x, z) {
    const n = fbm(x * 0.03, z * 0.03);
    const ridge = valueNoise(x * 0.012, z * 0.012);
    return Math.floor(48 + n * 10 + ridge * 6);
  }

  function abyssIsland(x, z) {
    return 28 + Math.floor(fbm(x * 0.04 + 90, z * 0.04 + 40) * 14);
  }

  function netherSurface(x, z) {
    return 36 + Math.floor(fbm(x * 0.035 + 20, z * 0.035 + 70) * 12);
  }

  function frostIsland(x, z) {
    return 30 + Math.floor(fbm(x * 0.038 + 55, z * 0.038 + 15) * 13);
  }

  function cheeseIsland(x, z) {
    return 32 + Math.floor(fbm(x * 0.036 + 77, z * 0.036 + 33) * 12);
  }

  function bloomIsland(x, z) {
    return 34 + Math.floor(fbm(x * 0.034 + 11, z * 0.034 + 88) * 13);
  }

  function toxicSurface(x, z) {
    return 30 + Math.floor(fbm(x * 0.04 + 44, z * 0.04 + 22) * 11);
  }

  function candyIsland(x, z) {
    return 33 + Math.floor(fbm(x * 0.037 + 66, z * 0.037 + 99) * 12);
  }

  function stormPeak(x, z) {
    return 40 + Math.floor(fbm(x * 0.03 + 130, z * 0.03 + 50) * 16);
  }
  function crystalIsle(x, z) { return 35 + Math.floor(fbm(x * 0.033 + 200, z * 0.033 + 10) * 14); }
  function shadowIsle(x, z) { return 28 + Math.floor(fbm(x * 0.036 + 210, z * 0.036 + 20) * 12); }
  function oceanFloor(x, z) { return 26 + Math.floor(fbm(x * 0.03 + 220, z * 0.03 + 30) * 10); }
  function neonGrid(x, z) { return 38 + Math.floor(fbm(x * 0.04 + 230, z * 0.04 + 40) * 11); }
  function ancientRuin(x, z) { return 36 + Math.floor(fbm(x * 0.032 + 240, z * 0.032 + 50) * 13); }
  function dreamCloud(x, z) { return 42 + Math.floor(fbm(x * 0.028 + 250, z * 0.028 + 60) * 15); }
  function mirageDune(x, z) { return 32 + Math.floor(fbm(x * 0.038 + 260, z * 0.038 + 70) * 12); }
  function honeyComb(x, z) { return 34 + Math.floor(fbm(x * 0.035 + 270, z * 0.035 + 80) * 11); }
  function volcanoPeak(x, z) { return 40 + Math.floor(fbm(x * 0.034 + 280, z * 0.034 + 90) * 16); }
  function fungiCap(x, z) { return 33 + Math.floor(fbm(x * 0.036 + 290, z * 0.036 + 100) * 12); }
  function auroraRidge(x, z) { return 38 + Math.floor(fbm(x * 0.03 + 300, z * 0.03 + 110) * 14); }
  function gearForge(x, z) { return 36 + Math.floor(fbm(x * 0.032 + 310, z * 0.032 + 120) * 13); }
  function glitchGrid(x, z) { return 35 + Math.floor(fbm(x * 0.04 + 320, z * 0.04 + 130) * 11); }
  function riftScar(x, z) { return 30 + Math.floor(fbm(x * 0.038 + 330, z * 0.038 + 140) * 15); }
  function realmAbyss(x, z) { return 28 + Math.floor(fbm(x * 0.029 + 400, z * 0.029 + 180) * 18); }

  const EXTRA_SURFACE = {
    [CRYSTAL]: crystalIsle, [SHADOW]: shadowIsle, [OCEAN]: oceanFloor, [NEON]: neonGrid,
    [ANCIENT]: ancientRuin, [DREAM]: dreamCloud, [MIRAGE]: mirageDune, [HONEY]: honeyComb,
    [VOLCANO]: volcanoPeak, [FUNGI]: fungiCap, [AURORA]: auroraRidge, [GEAR]: gearForge,
    [GLITCH]: glitchGrid, [RIFT]: riftScar, [SHADOWREALM]: realmAbyss,
  };

  function surfaceAt(dim, x, z) {
    const xi = Math.floor(x), zi = Math.floor(z);
    if (EXTRA_SURFACE[dim]) return EXTRA_SURFACE[dim](xi, zi);
    if (dim === ABYSS) return abyssIsland(xi, zi);
    if (dim === NETHER) return netherSurface(xi, zi);
    if (dim === FROST) return frostIsland(xi, zi);
    if (dim === CHEESE) return cheeseIsland(xi, zi);
    if (dim === BLOOM) return bloomIsland(xi, zi);
    if (dim === TOXIC) return toxicSurface(xi, zi);
    if (dim === CANDY) return candyIsland(xi, zi);
    if (dim === STORM) return stormPeak(xi, zi);
    return heightAt(xi, zi);
  }

  function layerName(dim, depth) {
    if (dim === ABYSS) {
      if (depth < 15) return "Abyss shallows";
      if (depth < 40) return "Echo caves";
      if (depth < 70) return "Chronite wells";
      return "Null core";
    }
    if (dim === NETHER) {
      if (depth < 15) return "Brimstone shelf";
      if (depth < 40) return "Blaze tunnels";
      if (depth < 70) return "Magma deep";
      return "Hellcore";
    }
    if (dim === FROST) {
      if (depth < 15) return "Glacier rim";
      if (depth < 40) return "Cryo shafts";
      if (depth < 70) return "Polar veins";
      return "Eternium heart";
    }
    if (dim === CHEESE) {
      if (depth < 12) return "Cheddar crust";
      if (depth < 35) return "Swiss caves";
      if (depth < 60) return "Bluevein deep";
      return "Mooncheese core";
    }
    if (dim === BLOOM) {
      if (depth < 12) return "Moss canopy";
      if (depth < 35) return "Spore grottos";
      if (depth < 60) return "Vine shafts";
      return "Gaium heart";
    }
    if (dim === TOXIC) {
      if (depth < 12) return "Slime flats";
      if (depth < 35) return "Acid pools";
      if (depth < 60) return "Plague veins";
      return "Decay core";
    }
    if (dim === CANDY) {
      if (depth < 12) return "Sugar crust";
      if (depth < 35) return "Caramel caves";
      if (depth < 60) return "Gumdrop deep";
      return "Kingcandy vault";
    }
    if (dim === STORM) {
      if (depth < 15) return "Spark ridge";
      if (depth < 40) return "Thunder halls";
      if (depth < 70) return "Cloud veins";
      return "Stormcore";
    }
    if (depth < 8) return "Near surface";
    if (depth < 25) return "Coal / bronze";
    if (depth < 45) return "Gem shafts";
    if (depth < 70) return "Mythril deep";
    return "Bedrock veins";
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Failed to load " + src));
      img.src = src;
    });
  }

  function shinyStamp(ctx, tile, seed, base, spark) {
    const img = ctx.createImageData(TILE_PX, TILE_PX);
    const d = img.data;
    const rng = mulberry32(seed);
    for (let y = 0; y < TILE_PX; y++) {
      for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, base[0], 40), jitter(rng, base[1], 40), jitter(rng, base[2], 40));
        if (rng() < 0.35) setPx(d, x, y, spark[0], spark[1], spark[2]);
        if (rng() < 0.08) setPx(d, x, y, 255, 255, 255);
      }
    }
    // bright cross shine
    for (let i = 0; i < TILE_PX; i++) {
      setPx(d, 7, i, 255, 255, 255, 220);
      setPx(d, i, 7, 255, 255, 255, 200);
    }
    ctx.putImageData(img, tile * TILE_PX, 0);
  }

  /** Decaquitin-style generative stamp: black void + bright JS waveform glow */
  function decaStamp(ctx, tile, seed, mode) {
    const img = ctx.createImageData(TILE_PX, TILE_PX);
    const d = img.data;
    const buf = new Float32Array(TILE_PX * TILE_PX);
    for (let y = 0; y < TILE_PX; y++) {
      for (let x = 0; x < TILE_PX; x++) {
        const nx = (x / (TILE_PX - 1)) * 2 - 1;
        const ny = (y / (TILE_PX - 1)) * 2 - 1;
        let v = 0;
        if (mode === 0) {
          // thick white zigzag / saw wave (like the video opener)
          const wave = Math.sin(nx * 9 + seed * 0.01) * 0.55 + Math.sin(nx * 3.5) * 0.2;
          v = 1 - Math.min(1, Math.abs(ny - wave) * 7.5);
          v = Math.pow(Math.max(0, v), 0.55);
        } else if (mode === 1) {
          // plasma / product of sines
          v = Math.sin((nx * 8 + seed) * 1.7) * Math.sin((ny * 8 - seed) * 1.3);
          v = Math.sin(v * 6 + nx * ny * 8);
          v = (v + 1) * 0.5;
          v = Math.pow(v, 1.6);
        } else if (mode === 2) {
          // radial rings + spokes
          const r = Math.hypot(nx, ny);
          const a = Math.atan2(ny, nx);
          v = Math.sin(r * 18 - seed * 0.02) * 0.5 + 0.5;
          v *= 0.55 + 0.45 * Math.abs(Math.sin(a * 5 + seed));
          v = Math.pow(v, 1.4);
        } else if (mode === 3) {
          // XOR / bitbeat grid
          const ix = x ^ (y + (seed & 15));
          const iy = (x * 3 + y * 5 + seed) & 255;
          v = ((ix * 13) ^ (iy * 7)) / 255;
          v = Math.pow(v, 0.85);
        } else if (mode === 4) {
          // diamond lattice glow
          const m = Math.abs(nx) + Math.abs(ny);
          v = 1 - Math.min(1, Math.abs(Math.sin(m * 10 + seed * 0.03)) * 1.8);
          v = Math.max(v, 1 - Math.min(1, Math.abs(nx * ny) * 14));
          v = Math.pow(Math.max(0, v), 0.7);
        } else if (mode === 6) {
          // Heat Singularity — dense white cross + spinning arms
          const a = Math.atan2(ny, nx);
          const r = Math.hypot(nx, ny);
          const arms = Math.pow(Math.max(0, Math.cos(a * 6 + r * 10 + seed * 0.01)), 8);
          const ring = Math.pow(Math.max(0, 1 - Math.abs(r - 0.55) * 8), 2);
          const core = Math.pow(Math.max(0, 1 - r * 2.2), 3);
          v = Math.max(arms, ring * 0.85, core);
        } else if (mode === 7) {
          // Eternal Heat — full-frame searing zigzags
          const zig = 1 - Math.min(1, Math.abs(ny - Math.sin(nx * 14) * 0.85) * 4.5);
          const zig2 = 1 - Math.min(1, Math.abs(nx - Math.cos(ny * 12) * 0.7) * 5);
          const flood = Math.pow(Math.max(0, 0.55 - Math.hypot(nx, ny) * 0.35), 1.2);
          v = Math.max(zig, zig2, flood);
          v = Math.pow(Math.max(0, v), 0.35);
        } else {
          // ultimate Decaquitin / Beyond: stacked waveforms + hot core
          const w1 = Math.sin(nx * 11 + seed) * 0.4;
          const w2 = Math.cos(ny * 9 - seed * 0.5) * 0.35;
          const zig = 1 - Math.min(1, Math.abs(ny - Math.sin(nx * 7) * 0.7) * 6);
          const core = Math.max(0, 1 - Math.hypot(nx, ny) * 1.8);
          v = Math.max(zig, (Math.sin((w1 + w2) * 8) + 1) * 0.35, core * core);
          v = Math.pow(Math.max(0, v), 0.45);
        }
        buf[y * TILE_PX + x] = v;
      }
    }
    // soft glow bloom into neighbors
    const glow = new Float32Array(buf);
    for (let y = 1; y < TILE_PX - 1; y++) {
      for (let x = 1; x < TILE_PX - 1; x++) {
        const i = y * TILE_PX + x;
        glow[i] = Math.max(
          buf[i],
          buf[i - 1] * 0.55,
          buf[i + 1] * 0.55,
          buf[i - TILE_PX] * 0.55,
          buf[i + TILE_PX] * 0.55,
          buf[i - TILE_PX - 1] * 0.35,
          buf[i - TILE_PX + 1] * 0.35,
          buf[i + TILE_PX - 1] * 0.35,
          buf[i + TILE_PX + 1] * 0.35
        );
      }
    }
    for (let y = 0; y < TILE_PX; y++) {
      for (let x = 0; x < TILE_PX; x++) {
        const v = Math.min(1, glow[y * TILE_PX + x]);
        // pure black void, then grey halo, then searing white core (Decaquitin look)
        let r = 0, g = 0, b = 0;
        if (v > 0.02) {
          const t = Math.pow(v, 0.85);
          if (mode === 7) {
            r = 255; g = Math.min(255, Math.floor(200 + t * 55)); b = Math.min(255, Math.floor(180 + t * 75));
            if (t > 0.55) { r = 255; g = 255; b = 255; }
          } else if (mode === 6) {
            r = Math.min(255, Math.floor(80 + t * 255));
            g = Math.min(255, Math.floor(40 + t * 200));
            b = Math.min(255, Math.floor(120 + t * 255));
            if (t > 0.7) { r = 255; g = 255; b = 255; }
          } else if (mode === 5) {
            // mega: white-hot with magenta/cyan fringe
            r = Math.min(255, Math.floor(40 + t * 255 + (t > 0.7 ? 80 : 0)));
            g = Math.min(255, Math.floor(20 + t * 240));
            b = Math.min(255, Math.floor(60 + t * 255 + Math.sin(x + y) * 20));
            if (t > 0.82) { r = 255; g = 255; b = 255; }
          } else if (mode === 4) {
            r = Math.min(255, Math.floor(t * 220 + 30));
            g = Math.min(255, Math.floor(t * 180));
            b = Math.min(255, Math.floor(t * 255));
          } else if (mode === 1) {
            r = Math.min(255, Math.floor(t * 180));
            g = Math.min(255, Math.floor(t * 255));
            b = Math.min(255, Math.floor(t * 220));
          } else {
            const c = Math.min(255, Math.floor(t * 255));
            const halo = Math.min(255, Math.floor(t * 180));
            r = c; g = halo; b = c;
            if (t > 0.75) { r = 255; g = 255; b = 255; }
          }
        }
        setPx(d, x, y, r, g, b, 255);
      }
    }
    ctx.putImageData(img, tile * TILE_PX, 0);
  }

  function oreStamp(ctx, tile, seed, base, speck, density) {
    const img = ctx.createImageData(TILE_PX, TILE_PX);
    const d = img.data;
    const rng = mulberry32(seed);
    for (let y = 0; y < TILE_PX; y++) {
      for (let x = 0; x < TILE_PX; x++) {
        const n = jitter(rng, base[0], 30);
        setPx(d, x, y, n, jitter(rng, base[1], 28), jitter(rng, base[2], 28));
        if (rng() < density) setPx(d, x, y, speck[0], speck[1], speck[2]);
      }
    }
    ctx.putImageData(img, tile * TILE_PX, 0);
  }

  function makeCrackTextures() {
    const patterns = [
      [[3, 4], [4, 5], [5, 6], [8, 3], [9, 4]],
      [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [9, 2], [10, 3], [11, 5], [4, 10], [5, 11]],
      [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10],
        [10, 4], [11, 5], [12, 7], [3, 9], [4, 11], [6, 12], [8, 13], [12, 12]],
      [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10], [11, 11], [12, 12],
        [13, 4], [12, 5], [11, 7], [2, 8], [3, 10], [5, 12], [7, 13], [9, 14], [14, 9], [13, 13], [1, 12], [14, 2]],
    ];
    return patterns.map((pts) => {
      const c = document.createElement("canvas");
      c.width = TILE_PX;
      c.height = TILE_PX;
      const ctx = c.getContext("2d");
      const img = ctx.createImageData(TILE_PX, TILE_PX);
      for (const [x, y] of pts) {
        if (x >= 0 && y >= 0 && x < TILE_PX && y < TILE_PX) {
          setPx(img.data, x, y, 255, 255, 255, 230);
          if (x + 1 < TILE_PX) setPx(img.data, x + 1, y, 200, 200, 200, 160);
          if (y + 1 < TILE_PX) setPx(img.data, x, y + 1, 180, 180, 180, 140);
        }
      }
      ctx.putImageData(img, 0, 0);
      const tex = new THREE.CanvasTexture(c);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      return tex;
    });
  }

  async function makeAtlas() {
    const tileNames = [
      "grassTop", "grassSide", "dirt", "cobble", "sand", "logSide", "logTop", "planks", "leaves", "torch",
      "portal", "rock", "abyssRock", "netherRock", "frostRock", "cheeseRock",
      "bloomRock", "toxicRock", "candyRock", "stormRock",
      "coal", "copper", "iron", "bronze", "mulstin", "tin", "silver", "gold", "lapis", "quartz", "zinc",
      "emerald", "ruby", "topaz", "sapphire", "amethyst", "bismuth", "platinum", "uranium",
      "diamond", "mythril", "adamant", "netherite", "bedrock",
      "voidite", "echo", "chronite", "starfrag", "aetherite", "nullstone",
      "brimstone", "blazeite", "infernite", "magmaCrystal", "hellcore",
      "glacite", "frostiron", "cryonite", "polarite", "eternium",
      "cheddarite", "swissite", "bluevein", "fondue", "mooncheese",
      "mossite", "sporelite", "vinecrystal", "bloomcore", "gaium",
      "slimite", "acidite", "plaguite", "venomium", "decaycore",
      "sugarite", "caramelite", "gumdrop", "cottonite", "kingcandy",
      "sparkite", "thunderium", "cloudstone", "voltite", "stormcore",
      "crystalRock", "shadowRock", "oceanRock", "neonRock", "ancientRock", "dreamRock", "mirageRock", "honeyRock",
      "prismite", "gleamshard", "diamondium", "starprism", "cosmicgem", "infinitium",
      "shadeiron", "nightglass", "umbrite", "voidcrown", "darkstar", "oblivionite",
      "pearlite", "abyssalite", "tidalcrystal", "leviathan", "oceanheart", "poseidium",
      "cyberite", "pixelium", "laserite", "hologem", "megabyte", "singularitychip",
      "reliciron", "runestone", "titanbone", "eldergem", "worldforge", "eternalrelic",
      "dreamdust", "lucidite", "nightmare", "astralite", "somnium", "realityshard",
      "miragite", "heatglass", "sunbleach", "oasisgem", "pharaohite", "desertstar",
      "honeyite", "ambrosia", "royaljelly", "beehivecore", "nectarium", "queenstone",
      "godstone", "universium", "omegavoid", "suncore", "absolutezero", "galacticcheddar",
      "worldflower", "apocalyptite", "sugarnova", "zeuscore", "bigbangite", "multiverse",
      "volcanoRock", "fungiRock", "auroraRock", "gearRock", "glitchRock", "riftRock",
      "basaltite", "cinderite", "lavacore", "pyroclast", "magmaheart", "eruption",
      "sporeshard", "mycelium", "toadstool", "fungcore", "myconite", "sporenova",
      "borealite", "polarlight", "skyvein", "auroragem", "northstar", "cosmoshimmer",
      "cogiron", "brassite", "steamcore", "gearheart", "clockwork", "titancog",
      "bitdust", "corruptite", "errorgem", "nullbyte", "crashcore", "systembreak",
      "riftdust", "tearstone", "voidfold", "realitytear", "eventhorizon", "omnirift",
      "realmRock", "eclipseite", "umbralforge", "nightpulse", "voidbright", "decaquitin", "absoluteshadow",
      "beyondquitin", "heatsingularity", "eternalheat",
    ];
    for (let i = 0; i < PROC_TILE_VARIANTS; i++) tileNames.push("proc" + i);
    const TILE = Object.fromEntries(tileNames.map((n, i) => [n, i]));
    const TILE_COUNT = tileNames.length;

    const canvas = document.createElement("canvas");
    canvas.width = TILE_COUNT * TILE_PX;
    canvas.height = TILE_PX;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    const img = ctx.createImageData(TILE_PX, TILE_PX);

    function stamp(tile, paint) {
      img.data.fill(0);
      paint(img.data);
      ctx.putImageData(img, tile * TILE_PX, 0);
    }

    stamp(TILE.grassTop, (d) => {
      const rng = mulberry32(11);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 74, 28), jitter(rng, 148, 36), jitter(rng, 48, 22));
      }
    });
    stamp(TILE.grassSide, (d) => {
      const rng = mulberry32(12);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        if (y < 4) setPx(d, x, y, jitter(rng, 74, 24), jitter(rng, 140, 30), jitter(rng, 46, 18));
        else setPx(d, x, y, jitter(rng, 118, 22), jitter(rng, 82, 18), jitter(rng, 48, 14));
      }
    });
    stamp(TILE.dirt, (d) => {
      const rng = mulberry32(13);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 118, 24), jitter(rng, 82, 20), jitter(rng, 48, 16));
      }
    });
    stamp(TILE.cobble, (d) => {
      const rng = mulberry32(15);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const cell = Math.floor(x / 4) + Math.floor(y / 4) * 4;
        const n = 96 + ((cell * 37) % 50) + Math.floor(rng() * 18);
        setPx(d, x, y, n, n, n + 6);
        if (x % 4 === 0 || y % 4 === 0) setPx(d, x, y, 70, 70, 74);
      }
    });
    stamp(TILE.sand, (d) => {
      const rng = mulberry32(16);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 214, 20), jitter(rng, 196, 18), jitter(rng, 128, 16));
      }
    });
    stamp(TILE.logSide, (d) => {
      const rng = mulberry32(17);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        if (Math.sin(x * 0.9) > 0.2) setPx(d, x, y, jitter(rng, 92, 14), jitter(rng, 62, 12), jitter(rng, 32, 10));
        else setPx(d, x, y, jitter(rng, 128, 16), jitter(rng, 90, 14), jitter(rng, 48, 12));
      }
    });
    stamp(TILE.logTop, (d) => {
      const rng = mulberry32(18);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const ring = Math.floor(Math.hypot(x - 7.5, y - 7.5)) % 2 === 0;
        if (ring) setPx(d, x, y, jitter(rng, 140, 12), jitter(rng, 102, 12), jitter(rng, 58, 10));
        else setPx(d, x, y, jitter(rng, 96, 12), jitter(rng, 68, 10), jitter(rng, 36, 8));
      }
    });
    stamp(TILE.planks, (d) => {
      const rng = mulberry32(19);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const board = Math.floor(y / 4);
        setPx(d, x, y, jitter(rng, 168 - board * 6, 16), jitter(rng, 122 - board * 4, 14), jitter(rng, 62, 10));
        if (y % 4 === 0) setPx(d, x, y, 92, 64, 32);
      }
    });
    stamp(TILE.leaves, (d) => {
      const rng = mulberry32(20);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        if (rng() < 0.28) setPx(d, x, y, 0, 0, 0, 0);
        else setPx(d, x, y, jitter(rng, 52, 20), jitter(rng, 118, 28), jitter(rng, 36, 16));
      }
    });
    stamp(TILE.torch, (d) => {
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const dx = Math.abs(x - 7.5);
        if (y < 6 && dx < 4) setPx(d, x, y, 255, 210 - y * 8, 70);
        else if (y >= 6 && dx < 2) setPx(d, x, y, 96, 62, 32);
        else setPx(d, x, y, 0, 0, 0, 0);
      }
    });
    stamp(TILE.portal, (d) => {
      const rng = mulberry32(77);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const edge = x < 2 || x > 13 || y < 2 || y > 13;
        if (edge) setPx(d, x, y, 40, 20, 60);
        else setPx(d, x, y, jitter(rng, 120, 40), jitter(rng, 40, 30), jitter(rng, 200, 40));
      }
    });
    stamp(TILE.abyssRock, (d) => {
      const rng = mulberry32(88);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const n = jitter(rng, 48, 24);
        setPx(d, x, y, n, Math.floor(n * 0.7), n + 20);
      }
    });
    stamp(TILE.netherRock, (d) => {
      const rng = mulberry32(89);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const n = jitter(rng, 90, 28);
        setPx(d, x, y, n + 40, Math.floor(n * 0.45), Math.floor(n * 0.35));
      }
    });
    stamp(TILE.frostRock, (d) => {
      const rng = mulberry32(90);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const n = jitter(rng, 170, 30);
        setPx(d, x, y, n - 20, n, n + 20);
      }
    });
    stamp(TILE.cheeseRock, (d) => {
      const rng = mulberry32(91);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 230, 20), jitter(rng, 190, 24), jitter(rng, 70, 18));
      }
    });
    stamp(TILE.bloomRock, (d) => {
      const rng = mulberry32(92);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 60, 20), jitter(rng, 110, 28), jitter(rng, 50, 18));
      }
    });
    stamp(TILE.toxicRock, (d) => {
      const rng = mulberry32(93);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 70, 22), jitter(rng, 100, 24), jitter(rng, 40, 16));
      }
    });
    stamp(TILE.candyRock, (d) => {
      const rng = mulberry32(94);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        setPx(d, x, y, jitter(rng, 240, 18), jitter(rng, 180, 24), jitter(rng, 200, 22));
      }
    });
    stamp(TILE.stormRock, (d) => {
      const rng = mulberry32(95);
      for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
        const n = jitter(rng, 90, 28);
        setPx(d, x, y, n, n + 10, n + 40);
      }
    });

    const fileMap = {
      rock: TILE.rock, coal: TILE.coal, copper: TILE.copper, iron: TILE.iron, mulstin: TILE.mulstin,
      gold: TILE.gold, lapis: TILE.lapis, emerald: TILE.emerald, ruby: TILE.ruby, amethyst: TILE.amethyst,
      bismuth: TILE.bismuth, diamond: TILE.diamond, netherite: TILE.netherite, bedrock: TILE.bedrock,
    };

    for (const [name, tile] of Object.entries(fileMap)) {
      try {
        const image = await loadImage("textures/" + name + ".png");
        ctx.drawImage(image, tile * TILE_PX, 0, TILE_PX, TILE_PX);
      } catch {
        oreStamp(ctx, tile, name.length * 17, [120, 120, 124], [200, 200, 200], 0.2);
      }
    }

    oreStamp(ctx, TILE.tin, 100, [120, 125, 130], [200, 210, 220], 0.26);
    oreStamp(ctx, TILE.bronze, 1005, [120, 90, 50], [205, 127, 50], 0.3);
    oreStamp(ctx, TILE.silver, 101, [130, 130, 140], [230, 235, 245], 0.28);
    oreStamp(ctx, TILE.quartz, 102, [140, 140, 145], [250, 248, 240], 0.3);
    oreStamp(ctx, TILE.zinc, 1025, [110, 120, 115], [170, 190, 175], 0.26);
    oreStamp(ctx, TILE.topaz, 103, [130, 120, 90], [240, 170, 40], 0.28);
    oreStamp(ctx, TILE.sapphire, 104, [90, 100, 140], [40, 100, 255], 0.28);
    oreStamp(ctx, TILE.platinum, 1045, [140, 145, 155], [240, 245, 255], 0.26);
    oreStamp(ctx, TILE.uranium, 105, [110, 130, 90], [170, 255, 50], 0.3);
    oreStamp(ctx, TILE.mythril, 106, [100, 110, 140], [150, 190, 255], 0.26);
    oreStamp(ctx, TILE.adamant, 107, [120, 90, 100], [200, 110, 140], 0.26);
    oreStamp(ctx, TILE.voidite, 201, [40, 30, 60], [90, 30, 160], 0.3);
    oreStamp(ctx, TILE.echo, 202, [40, 70, 80], [60, 230, 210], 0.28);
    oreStamp(ctx, TILE.chronite, 203, [80, 40, 70], [255, 90, 170], 0.28);
    oreStamp(ctx, TILE.starfrag, 204, [70, 70, 50], [255, 230, 120], 0.32);
    oreStamp(ctx, TILE.aetherite, 205, [90, 110, 130], [200, 245, 255], 0.3);
    oreStamp(ctx, TILE.nullstone, 206, [30, 20, 40], [20, 10, 50], 0.22);
    oreStamp(ctx, TILE.brimstone, 301, [100, 80, 40], [220, 180, 50], 0.3);
    oreStamp(ctx, TILE.blazeite, 302, [110, 60, 30], [255, 140, 30], 0.3);
    oreStamp(ctx, TILE.infernite, 303, [100, 40, 30], [255, 60, 30], 0.28);
    oreStamp(ctx, TILE.magmaCrystal, 304, [90, 40, 50], [255, 90, 120], 0.3);
    oreStamp(ctx, TILE.hellcore, 305, [60, 20, 20], [160, 30, 20], 0.24);
    oreStamp(ctx, TILE.glacite, 401, [140, 160, 180], [180, 220, 240], 0.28);
    oreStamp(ctx, TILE.frostiron, 402, [90, 110, 130], [120, 170, 210], 0.28);
    oreStamp(ctx, TILE.cryonite, 403, [70, 120, 150], [60, 200, 255], 0.3);
    oreStamp(ctx, TILE.polarite, 404, [150, 170, 190], [240, 248, 255], 0.28);
    oreStamp(ctx, TILE.eternium, 405, [100, 150, 180], [150, 230, 255], 0.26);
    oreStamp(ctx, TILE.cheddarite, 501, [180, 140, 50], [240, 160, 30], 0.3);
    oreStamp(ctx, TILE.swissite, 502, [200, 180, 120], [245, 230, 160], 0.22);
    oreStamp(ctx, TILE.bluevein, 503, [140, 140, 100], [90, 140, 210], 0.28);
    oreStamp(ctx, TILE.fondue, 504, [170, 140, 60], [232, 192, 96], 0.3);
    oreStamp(ctx, TILE.mooncheese, 505, [200, 190, 140], [255, 240, 190], 0.26);

    oreStamp(ctx, TILE.mossite, 510, [50, 90, 40], [80, 160, 60], 0.3);
    oreStamp(ctx, TILE.sporelite, 511, [70, 110, 50], [160, 220, 90], 0.28);
    oreStamp(ctx, TILE.vinecrystal, 512, [40, 100, 60], [40, 220, 120], 0.26);
    oreStamp(ctx, TILE.bloomcore, 513, [80, 50, 70], [255, 100, 160], 0.28);
    oreStamp(ctx, TILE.gaium, 514, [30, 60, 30], [40, 120, 50], 0.24);

    oreStamp(ctx, TILE.slimite, 520, [60, 100, 40], [120, 230, 60], 0.3);
    oreStamp(ctx, TILE.acidite, 521, [90, 120, 30], [200, 255, 40], 0.28);
    oreStamp(ctx, TILE.plaguite, 522, [70, 90, 30], [140, 180, 40], 0.26);
    oreStamp(ctx, TILE.venomium, 523, [50, 110, 40], [160, 255, 90], 0.28);
    oreStamp(ctx, TILE.decaycore, 524, [30, 40, 20], [60, 80, 30], 0.22);

    oreStamp(ctx, TILE.sugarite, 530, [200, 180, 190], [255, 230, 245], 0.3);
    oreStamp(ctx, TILE.caramelite, 531, [140, 90, 40], [220, 150, 60], 0.28);
    oreStamp(ctx, TILE.gumdrop, 532, [160, 60, 120], [255, 90, 190], 0.3);
    oreStamp(ctx, TILE.cottonite, 533, [220, 210, 220], [255, 250, 255], 0.22);
    oreStamp(ctx, TILE.kingcandy, 534, [180, 150, 40], [255, 215, 0], 0.28);

    oreStamp(ctx, TILE.sparkite, 540, [140, 120, 50], [255, 230, 80], 0.3);
    oreStamp(ctx, TILE.thunderium, 541, [70, 100, 140], [120, 190, 255], 0.28);
    oreStamp(ctx, TILE.cloudstone, 542, [180, 190, 210], [240, 248, 255], 0.24);
    oreStamp(ctx, TILE.voltite, 543, [120, 40, 140], [255, 60, 255], 0.28);
    oreStamp(ctx, TILE.stormcore, 544, [40, 50, 90], [70, 90, 180], 0.24);

    stamp(TILE.crystalRock, (d) => { const r = mulberry32(200); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,180,30),jitter(r,200,30),jitter(r,220,30)); });
    stamp(TILE.shadowRock, (d) => { const r = mulberry32(201); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,30,20),jitter(r,20,15),jitter(r,45,25)); });
    stamp(TILE.oceanRock, (d) => { const r = mulberry32(202); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,40,20),jitter(r,80,25),jitter(r,120,30)); });
    stamp(TILE.neonRock, (d) => { const r = mulberry32(203); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,20,15),jitter(r,30,20),jitter(r,50,25)); });
    stamp(TILE.ancientRock, (d) => { const r = mulberry32(204); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,110,25),jitter(r,95,20),jitter(r,60,18)); });
    stamp(TILE.dreamRock, (d) => { const r = mulberry32(205); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,140,30),jitter(r,100,25),jitter(r,180,30)); });
    stamp(TILE.mirageRock, (d) => { const r = mulberry32(206); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,200,25),jitter(r,160,25),jitter(r,80,20)); });
    stamp(TILE.honeyRock, (d) => { const r = mulberry32(207); for (let y=0;y<TILE_PX;y++) for (let x=0;x<TILE_PX;x++) setPx(d,x,y,jitter(r,210,20),jitter(r,160,20),jitter(r,40,15)); });

    oreStamp(ctx, TILE.prismite, 600, [200,210,230], [255,255,255], 0.35);
    oreStamp(ctx, TILE.gleamshard, 601, [220,230,240], [255,255,255], 0.4);
    oreStamp(ctx, TILE.diamondium, 602, [160,220,255], [255,255,255], 0.35);
    oreStamp(ctx, TILE.starprism, 603, [240,200,255], [255,255,255], 0.4);
    shinyStamp(ctx, TILE.cosmicgem, 604, [255,220,255], [255,255,255]);
    shinyStamp(ctx, TILE.infinitium, 605, [255,255,255], [200,240,255]);
    oreStamp(ctx, TILE.shadeiron, 610, [40,40,60], [80,60,120], 0.3);
    oreStamp(ctx, TILE.nightglass, 611, [20,10,40], [100,40,160], 0.28);
    oreStamp(ctx, TILE.umbrite, 612, [50,20,80], [120,40,200], 0.3);
    oreStamp(ctx, TILE.voidcrown, 613, [10,0,20], [60,0,100], 0.25);
    shinyStamp(ctx, TILE.darkstar, 614, [80,0,160], [200,100,255]);
    shinyStamp(ctx, TILE.oblivionite, 615, [10,0,20], [120,0,255]);
    oreStamp(ctx, TILE.pearlite, 620, [220,230,240], [255,255,255], 0.32);
    oreStamp(ctx, TILE.abyssalite, 621, [20,50,100], [40,120,200], 0.28);
    oreStamp(ctx, TILE.tidalcrystal, 622, [40,160,230], [180,240,255], 0.32);
    oreStamp(ctx, TILE.leviathan, 623, [10,40,80], [30,100,180], 0.26);
    shinyStamp(ctx, TILE.oceanheart, 624, [0,200,255], [200,255,255]);
    shinyStamp(ctx, TILE.poseidium, 625, [100,255,255], [255,255,255]);
    oreStamp(ctx, TILE.cyberite, 630, [0,180,140], [0,255,200], 0.35);
    oreStamp(ctx, TILE.pixelium, 631, [200,0,140], [255,0,200], 0.35);
    oreStamp(ctx, TILE.laserite, 632, [0,120,255], [100,200,255], 0.35);
    oreStamp(ctx, TILE.hologem, 633, [160,255,0], [220,255,100], 0.35);
    shinyStamp(ctx, TILE.megabyte, 634, [255,40,255], [255,200,255]);
    shinyStamp(ctx, TILE.singularitychip, 635, [255,255,255], [255,0,255]);
    oreStamp(ctx, TILE.reliciron, 640, [120,100,60], [180,150,80], 0.28);
    oreStamp(ctx, TILE.runestone, 641, [80,70,50], [140,120,60], 0.28);
    oreStamp(ctx, TILE.titanbone, 642, [200,190,150], [255,250,220], 0.26);
    oreStamp(ctx, TILE.eldergem, 643, [180,150,50], [255,220,80], 0.3);
    shinyStamp(ctx, TILE.worldforge, 644, [255,180,40], [255,255,180]);
    shinyStamp(ctx, TILE.eternalrelic, 645, [255,230,150], [255,255,255]);
    oreStamp(ctx, TILE.dreamdust, 650, [200,160,255], [255,220,255], 0.35);
    oreStamp(ctx, TILE.lucidite, 651, [140,100,255], [200,180,255], 0.3);
    oreStamp(ctx, TILE.nightmare, 652, [80,20,100], [160,40,200], 0.28);
    oreStamp(ctx, TILE.astralite, 653, [255,100,200], [255,200,240], 0.32);
    shinyStamp(ctx, TILE.somnium, 654, [255,180,255], [255,255,255]);
    shinyStamp(ctx, TILE.realityshard, 655, [255,255,255], [255,0,255]);
    oreStamp(ctx, TILE.miragite, 660, [220,180,80], [255,220,120], 0.3);
    oreStamp(ctx, TILE.heatglass, 661, [255,120,40], [255,200,100], 0.3);
    oreStamp(ctx, TILE.sunbleach, 662, [255,220,120], [255,255,200], 0.32);
    oreStamp(ctx, TILE.oasisgem, 663, [40,200,140], [120,255,200], 0.3);
    shinyStamp(ctx, TILE.pharaohite, 664, [255,200,0], [255,255,180]);
    shinyStamp(ctx, TILE.desertstar, 665, [255,248,180], [255,255,255]);
    oreStamp(ctx, TILE.honeyite, 670, [230,160,30], [255,200,60], 0.3);
    oreStamp(ctx, TILE.ambrosia, 671, [255,200,80], [255,240,160], 0.3);
    oreStamp(ctx, TILE.royaljelly, 672, [255,230,150], [255,250,200], 0.28);
    oreStamp(ctx, TILE.beehivecore, 673, [180,120,30], [230,170,50], 0.28);
    shinyStamp(ctx, TILE.nectarium, 674, [255,200,0], [255,255,120]);
    shinyStamp(ctx, TILE.queenstone, 675, [255,240,150], [255,255,255]);
    shinyStamp(ctx, TILE.godstone, 680, [255,220,60], [255,255,200]);
    shinyStamp(ctx, TILE.universium, 681, [255,255,255], [200,220,255]);
    shinyStamp(ctx, TILE.omegavoid, 682, [160,80,255], [255,200,255]);
    shinyStamp(ctx, TILE.suncore, 683, [255,60,0], [255,200,80]);
    shinyStamp(ctx, TILE.absolutezero, 684, [200,255,255], [255,255,255]);
    shinyStamp(ctx, TILE.galacticcheddar, 685, [255,170,0], [255,230,120]);
    shinyStamp(ctx, TILE.worldflower, 686, [255,80,180], [255,200,230]);
    shinyStamp(ctx, TILE.apocalyptite, 687, [160,255,20], [220,255,120]);
    shinyStamp(ctx, TILE.sugarnova, 688, [255,100,200], [255,220,255]);
    shinyStamp(ctx, TILE.zeuscore, 689, [255,255,100], [255,255,255]);
    shinyStamp(ctx, TILE.bigbangite, 690, [255,255,255], [255,200,100]);
    shinyStamp(ctx, TILE.multiverse, 691, [255,0,255], [255,255,255]);
    oreStamp(ctx, TILE.volcanoRock, 700, [60,40,30], [120,60,30], 0.2);
    oreStamp(ctx, TILE.fungiRock, 701, [70,60,80], [120,100,140], 0.2);
    oreStamp(ctx, TILE.auroraRock, 702, [40,70,90], [80,200,180], 0.22);
    oreStamp(ctx, TILE.gearRock, 703, [80,70,55], [160,140,80], 0.22);
    oreStamp(ctx, TILE.glitchRock, 704, [30,40,30], [80,255,80], 0.25);
    oreStamp(ctx, TILE.riftRock, 705, [40,20,70], [120,80,200], 0.22);
    oreStamp(ctx, TILE.basaltite, 710, [50,40,30], [100,60,40], 0.3);
    oreStamp(ctx, TILE.cinderite, 711, [140,50,20], [255,100,40], 0.32);
    oreStamp(ctx, TILE.lavacore, 712, [200,40,0], [255,120,40], 0.34);
    oreStamp(ctx, TILE.pyroclast, 713, [255,90,40], [255,200,80], 0.3);
    shinyStamp(ctx, TILE.magmaheart, 714, [255,40,0], [255,200,80]);
    shinyStamp(ctx, TILE.eruption, 715, [255,160,40], [255,255,200]);
    oreStamp(ctx, TILE.sporeshard, 720, [100,70,140], [180,140,220], 0.3);
    oreStamp(ctx, TILE.mycelium, 721, [140,110,160], [200,180,220], 0.28);
    oreStamp(ctx, TILE.toadstool, 722, [200,50,80], [255,120,160], 0.3);
    oreStamp(ctx, TILE.fungcore, 723, [60,180,100], [160,255,180], 0.3);
    shinyStamp(ctx, TILE.myconite, 724, [160,255,200], [255,255,255]);
    shinyStamp(ctx, TILE.sporenova, 725, [255,200,255], [255,255,255]);
    oreStamp(ctx, TILE.borealite, 730, [60,200,180], [140,255,220], 0.3);
    oreStamp(ctx, TILE.polarlight, 731, [40,255,160], [180,255,220], 0.3);
    oreStamp(ctx, TILE.skyvein, 732, [100,140,255], [180,200,255], 0.3);
    oreStamp(ctx, TILE.auroragem, 733, [255,100,200], [255,200,255], 0.3);
    shinyStamp(ctx, TILE.northstar, 734, [200,255,255], [255,255,255]);
    shinyStamp(ctx, TILE.cosmoshimmer, 735, [255,255,255], [200,220,255]);
    oreStamp(ctx, TILE.cogiron, 740, [120,100,80], [180,160,120], 0.28);
    oreStamp(ctx, TILE.brassite, 741, [180,150,50], [255,220,100], 0.3);
    oreStamp(ctx, TILE.steamcore, 742, [180,180,200], [240,240,255], 0.28);
    oreStamp(ctx, TILE.gearheart, 743, [220,180,80], [255,230,140], 0.3);
    shinyStamp(ctx, TILE.clockwork, 744, [255,220,100], [255,255,200]);
    shinyStamp(ctx, TILE.titancog, 745, [255,240,180], [255,255,255]);
    oreStamp(ctx, TILE.bitdust, 750, [40,200,40], [120,255,120], 0.32);
    oreStamp(ctx, TILE.corruptite, 751, [220,20,100], [255,80,180], 0.32);
    oreStamp(ctx, TILE.errorgem, 752, [255,40,40], [255,160,80], 0.3);
    oreStamp(ctx, TILE.nullbyte, 753, [20,20,20], [80,80,80], 0.35);
    shinyStamp(ctx, TILE.crashcore, 754, [255,0,160], [255,200,255]);
    shinyStamp(ctx, TILE.systembreak, 755, [0,255,120], [200,255,220]);
    oreStamp(ctx, TILE.riftdust, 760, [80,50,140], [160,100,220], 0.3);
    oreStamp(ctx, TILE.tearstone, 761, [100,80,200], [180,140,255], 0.3);
    oreStamp(ctx, TILE.voidfold, 762, [50,20,100], [120,60,200], 0.32);
    oreStamp(ctx, TILE.realitytear, 763, [180,100,255], [255,200,255], 0.3);
    shinyStamp(ctx, TILE.eventhorizon, 764, [20,0,40], [160,80,255]);
    shinyStamp(ctx, TILE.omnirift, 765, [220,180,255], [255,255,255]);
    oreStamp(ctx, TILE.realmRock, 800, [8, 4, 16], [40, 20, 70], 0.12);
    decaStamp(ctx, TILE.eclipseite, 801, 3);
    decaStamp(ctx, TILE.umbralforge, 802, 2);
    decaStamp(ctx, TILE.nightpulse, 803, 1);
    decaStamp(ctx, TILE.voidbright, 804, 4);
    decaStamp(ctx, TILE.absoluteshadow, 806, 0);
    decaStamp(ctx, TILE.decaquitin, 805, 5);
    decaStamp(ctx, TILE.beyondquitin, 807, 5);
    decaStamp(ctx, TILE.heatsingularity, 808, 6);
    decaStamp(ctx, TILE.eternalheat, 809, 7);
    for (let i = 0; i < PROC_TILE_VARIANTS; i++) {
      const rng = mulberry32(99000 + i * 19);
      const base = [
        40 + Math.floor(rng() * 200),
        40 + Math.floor(rng() * 200),
        40 + Math.floor(rng() * 200),
      ];
      const spark = [
        Math.min(255, base[0] + 80),
        Math.min(255, base[1] + 80),
        Math.min(255, base[2] + 80),
      ];
      if (i % 4 === 0) shinyStamp(ctx, TILE["proc" + i], 100000 + i, base, [255, 255, 255]);
      else oreStamp(ctx, TILE["proc" + i], 100000 + i, base, spark, 0.28 + (i % 5) * 0.04);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.colorSpace = THREE.SRGBColorSpace;

    return { canvas, texture: tex, TILE, TILE_COUNT, crackTextures: makeCrackTextures() };
  }

  const EXTRA_TILE_MAP = {
    [CRYSTAL_ROCK]: "crystalRock", [SHADOW_ROCK]: "shadowRock", [OCEAN_ROCK]: "oceanRock", [NEON_ROCK]: "neonRock",
    [ANCIENT_ROCK]: "ancientRock", [DREAM_ROCK]: "dreamRock", [MIRAGE_ROCK]: "mirageRock", [HONEY_ROCK]: "honeyRock",
    [PRISMITE]: "prismite", [GLEAMSHARD]: "gleamshard", [DIAMONDIUM]: "diamondium", [STARPRISM]: "starprism",
    [COSMICGEM]: "cosmicgem", [INFINITIUM]: "infinitium",
    [SHADEIRON]: "shadeiron", [NIGHTGLASS]: "nightglass", [UMBRITE]: "umbrite", [VOIDCROWN]: "voidcrown",
    [DARKSTAR]: "darkstar", [OBLIVIONITE]: "oblivionite",
    [PEARLITE]: "pearlite", [ABYSSALITE]: "abyssalite", [TIDALCRYSTAL]: "tidalcrystal", [LEVIATHAN]: "leviathan",
    [OCEANHEART]: "oceanheart", [POSEIDIUM]: "poseidium",
    [CYBERITE]: "cyberite", [PIXELIUM]: "pixelium", [LASERITE]: "laserite", [HOLOGEM]: "hologem",
    [MEGABYTE]: "megabyte", [SINGULARITYCHIP]: "singularitychip",
    [RELICIRON]: "reliciron", [RUNESTONE]: "runestone", [TITANBONE]: "titanbone", [ELDERGEM]: "eldergem",
    [WORLDFORGE]: "worldforge", [ETERNALRELIC]: "eternalrelic",
    [DREAMDUST]: "dreamdust", [LUCIDITE]: "lucidite", [NIGHTMARE]: "nightmare", [ASTRALITE]: "astralite",
    [SOMNIUM]: "somnium", [REALITYSHARD]: "realityshard",
    [MIRAGITE]: "miragite", [HEATGLASS]: "heatglass", [SUNBLEACH]: "sunbleach", [OASISGEM]: "oasisgem",
    [PHARAOHITE]: "pharaohite", [DESERTSTAR]: "desertstar",
    [HONEYITE]: "honeyite", [AMBROSIA]: "ambrosia", [ROYALJELLY]: "royaljelly", [BEEHIVECORE]: "beehivecore",
    [NECTARIUM]: "nectarium", [QUEENSTONE]: "queenstone",
    [GODSTONE]: "godstone", [UNIVERSIUM]: "universium", [OMEGAVOID]: "omegavoid", [SUNCORE]: "suncore",
    [ABSOLUTEZERO]: "absolutezero", [GALACTICCHEDDAR]: "galacticcheddar", [WORLDFLOWER]: "worldflower",
    [APOCALYPTITE]: "apocalyptite", [SUGARNOVA]: "sugarnova", [ZEUSCORE]: "zeuscore",
    [BIGBANGITE]: "bigbangite", [MULTIVERSE]: "multiverse",
    [VOLCANO_ROCK]: "volcanoRock", [FUNGI_ROCK]: "fungiRock", [AURORA_ROCK]: "auroraRock",
    [GEAR_ROCK]: "gearRock", [GLITCH_ROCK]: "glitchRock", [RIFT_ROCK]: "riftRock",
    [BASALTITE]: "basaltite", [CINDERITE]: "cinderite", [LAVACORE]: "lavacore",
    [PYROCLAST]: "pyroclast", [MAGMAHEART]: "magmaheart", [ERUPTION]: "eruption",
    [SPORESHARD]: "sporeshard", [MYCELIUM]: "mycelium", [TOADSTOOL]: "toadstool",
    [FUNGCORE]: "fungcore", [MYCONITE]: "myconite", [SPORENOVA]: "sporenova",
    [BOREALITE]: "borealite", [POLARLIGHT]: "polarlight", [SKYVEIN]: "skyvein",
    [AURORAGEM]: "auroragem", [NORTHSTAR]: "northstar", [COSMOSHIMMER]: "cosmoshimmer",
    [COGIRON]: "cogiron", [BRASSITE]: "brassite", [STEAMCORE]: "steamcore",
    [GEARHEART]: "gearheart", [CLOCKWORK]: "clockwork", [TITANCOG]: "titancog",
    [BITDUST]: "bitdust", [CORRUPTITE]: "corruptite", [ERRORGEM]: "errorgem",
    [NULLBYTE]: "nullbyte", [CRASHCORE]: "crashcore", [SYSTEMBREAK]: "systembreak",
    [RIFTDUST]: "riftdust", [TEARSTONE]: "tearstone", [VOIDFOLD]: "voidfold",
    [REALITYTEAR]: "realitytear", [EVENTHORIZON]: "eventhorizon", [OMNIRIFT]: "omnirift",
    [REALM_ROCK]: "realmRock", [ECLIPSEITE]: "eclipseite", [UMBRALFORGE]: "umbralforge",
    [NIGHTPULSE]: "nightpulse", [VOIDBRIGHT]: "voidbright", [DECAQUITIN]: "decaquitin",
    [ABSOLUTESHADOW]: "absoluteshadow",
    [BEYONDQUITIN]: "beyondquitin", [HEATSINGULARITY]: "heatsingularity", [ETERNALHEAT]: "eternalheat",
  };

  function tilesFor(type, TILE) {
    const all = (t) => ({ top: t, bottom: t, side: t });
    if (type >= PROC_ORE_START && type < PROC_ORE_START + PROC_ORE_COUNT) {
      const info = ORE_INFO[type];
      const v = (info && info.tileVariant != null) ? info.tileVariant : (type % PROC_TILE_VARIANTS);
      const tn = TILE["proc" + v];
      if (tn != null) return all(tn);
    }
    const extra = EXTRA_TILE_MAP[type];
    if (extra != null && TILE[extra] != null) return all(TILE[extra]);
    switch (type) {
      case GRASS: return { top: TILE.grassTop, bottom: TILE.dirt, side: TILE.grassSide };
      case DIRT: return all(TILE.dirt);
      case ROCK: return all(TILE.rock);
      case COBBLE: return all(TILE.cobble);
      case SAND: return all(TILE.sand);
      case LOG: return { top: TILE.logTop, bottom: TILE.logTop, side: TILE.logSide };
      case PLANKS: return all(TILE.planks);
      case LEAVES: return all(TILE.leaves);
      case TORCH: return all(TILE.torch);
      case PORTAL: return all(TILE.portal);
      case ABYSS_ROCK: return all(TILE.abyssRock);
      case NETHER_ROCK: return all(TILE.netherRock);
      case FROST_ROCK: return all(TILE.frostRock);
      case CHEESE_ROCK: return all(TILE.cheeseRock);
      case BEDROCK: return all(TILE.bedrock);
      case COAL: return all(TILE.coal);
      case COPPER: return all(TILE.copper);
      case IRON: return all(TILE.iron);
      case BRONZE: return all(TILE.bronze);
      case MULSTIN: return all(TILE.mulstin);
      case TIN: return all(TILE.tin);
      case SILVER: return all(TILE.silver);
      case GOLD: return all(TILE.gold);
      case LAPIS: return all(TILE.lapis);
      case QUARTZ: return all(TILE.quartz);
      case ZINC: return all(TILE.zinc);
      case EMERALD: return all(TILE.emerald);
      case RUBY: return all(TILE.ruby);
      case TOPAZ: return all(TILE.topaz);
      case SAPPHIRE: return all(TILE.sapphire);
      case AMETHYST: return all(TILE.amethyst);
      case BISMUTH: return all(TILE.bismuth);
      case PLATINUM: return all(TILE.platinum);
      case URANIUM: return all(TILE.uranium);
      case DIAMOND: return all(TILE.diamond);
      case MYTHRIL: return all(TILE.mythril);
      case ADAMANT: return all(TILE.adamant);
      case NETHERITE: return all(TILE.netherite);
      case VOIDITE: return all(TILE.voidite);
      case ECHO: return all(TILE.echo);
      case CHRONITE: return all(TILE.chronite);
      case STARFRAG: return all(TILE.starfrag);
      case AETHERITE: return all(TILE.aetherite);
      case NULLSTONE: return all(TILE.nullstone);
      case BRIMSTONE: return all(TILE.brimstone);
      case BLAZEITE: return all(TILE.blazeite);
      case INFERNITE: return all(TILE.infernite);
      case MAGMA_CRYSTAL: return all(TILE.magmaCrystal);
      case HELLCORE: return all(TILE.hellcore);
      case GLACITE: return all(TILE.glacite);
      case FROSTIRON: return all(TILE.frostiron);
      case CRYONITE: return all(TILE.cryonite);
      case POLARITE: return all(TILE.polarite);
      case ETERNIUM: return all(TILE.eternium);
      case CHEDDARITE: return all(TILE.cheddarite);
      case SWISSITE: return all(TILE.swissite);
      case BLUEVEIN: return all(TILE.bluevein);
      case FONDUE: return all(TILE.fondue);
      case MOONCHEESE: return all(TILE.mooncheese);
      case MOSSITE: return all(TILE.mossite);
      case SPORELITE: return all(TILE.sporelite);
      case VINECRYSTAL: return all(TILE.vinecrystal);
      case BLOOMCORE: return all(TILE.bloomcore);
      case GAIUM: return all(TILE.gaium);
      case SLIMITE: return all(TILE.slimite);
      case ACIDITE: return all(TILE.acidite);
      case PLAGUITE: return all(TILE.plaguite);
      case VENOMIUM: return all(TILE.venomium);
      case DECAYCORE: return all(TILE.decaycore);
      case SUGARITE: return all(TILE.sugarite);
      case CARAMELITE: return all(TILE.caramelite);
      case GUMDROP: return all(TILE.gumdrop);
      case COTTONITE: return all(TILE.cottonite);
      case KINGCANDY: return all(TILE.kingcandy);
      case SPARKITE: return all(TILE.sparkite);
      case THUNDERIUM: return all(TILE.thunderium);
      case CLOUDSTONE: return all(TILE.cloudstone);
      case VOLTITE: return all(TILE.voltite);
      case STORMCORE: return all(TILE.stormcore);
      case BLOOM_ROCK: return all(TILE.bloomRock);
      case TOXIC_ROCK: return all(TILE.toxicRock);
      case CANDY_ROCK: return all(TILE.candyRock);
      case STORM_ROCK: return all(TILE.stormRock);
      default: return all(TILE.rock);
    }
  }

  const FACES = [
    { dir: [0, 1, 0], corners: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]], tile: "top" },
    { dir: [0, -1, 0], corners: [[0, 0, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1]], tile: "bottom" },
    { dir: [1, 0, 0], corners: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], tile: "side" },
    { dir: [-1, 0, 0], corners: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]], tile: "side" },
    { dir: [0, 0, 1], corners: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]], tile: "side" },
    { dir: [0, 0, -1], corners: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]], tile: "side" },
  ];

  function pickOre(rules, depth, x, y, z, dim) {
    for (const rule of rules) {
      if (depth < rule.minD || depth > rule.maxD) continue;
      const n = valueNoise3(x * rule.scale + rule.seed, y * rule.scale, z * rule.scale + rule.seed);
      if (n <= rule.thresh) continue;
      if (!orePassesRarity(rule.type, x, y, z)) continue;
      return rule.type;
    }
    if (dim) {
      const proc = tryProcOre(dim, depth, x, y, z);
      if (proc) return proc;
    }
    return null;
  }

  function isCave(x, y, z, surface) {
    if (y > surface - 3) return false;
    const blob = valueNoise3(x * 0.055, y * 0.07, z * 0.055);
    if (blob > 0.74) return true;
    const worm = valueNoise3(x * 0.035, y * 0.16, z * 0.035);
    return Math.abs(worm - 0.5) < 0.04 && valueNoise(x * 0.02, z * 0.02) > 0.42;
  }

  function isMagmaCave(x, y, z, surface) {
    if (y > surface - 2) return false;
    const blob = valueNoise3(x * 0.06 + 3, y * 0.08, z * 0.06 + 3);
    if (blob > 0.72) return true;
    const pocket = valueNoise3(x * 0.04, y * 0.12 + 8, z * 0.04);
    return pocket > 0.78;
  }

  function genExtraDimBlock(wx, wy, wz, dim) {
    const top = surfaceAt(dim, wx, wz);
    const depth = top - wy;
    const rock = rockForDim(dim);
    const rules = EXTRA_DIM_RULES[dim];
    if (wy > top + 8) return AIR;
    const solid = dim === OCEAN || dim === NEON || dim === ANCIENT;
    if (solid) {
      if (wy > top) return AIR;
      if (isCave(wx, wy, wz, top)) return AIR;
      return pickOre(rules, Math.max(0, depth), wx, wy, wz, dim) || rock;
    }
    const seed = dim.length * 17;
    const island = valueNoise(wx * 0.034 + seed, wz * 0.034 + seed) > 0.4;
    if (wy > top) return AIR;
    if (wy > top - 2 && island) {
      if (isCave(wx, wy, wz, top)) return AIR;
      return pickOre(rules, Math.max(0, depth), wx, wy, wz, dim) || rock;
    }
    if (!island && wy > top - 18) {
      if (hash2i(wx + seed, wz + seed) > 0.965) {
        return pickOre(rules, Math.max(0, depth), wx, wy, wz, dim) || rock;
      }
      return AIR;
    }
    if (isCave(wx, wy, wz, top)) return AIR;
    return pickOre(rules, Math.max(0, depth), wx, wy, wz, dim) || rock;
  }

  class World {
    constructor(scene, atlas) {
      this.scene = scene;
      this.atlas = atlas;
      this.dim = OVERWORLD;
      this.chunks = new Map();
      this.genQueue = [];
      this.lastPcx = null;
      this.lastPcy = null;
      this.lastPcz = null;
      this.netEdits = new Map(); // "dim:x:y:z" -> type
      this.material = new THREE.MeshLambertMaterial({
        map: atlas.texture,
        alphaTest: 0.4,
      });
    }

    editKey(dim, x, y, z) {
      return dim + ":" + x + ":" + y + ":" + z;
    }

    rememberEdit(dim, x, y, z, type) {
      this.netEdits.set(this.editKey(dim, x, y, z), type);
    }

    applyNetEdit(dim, x, y, z, type) {
      this.rememberEdit(dim, x, y, z, type);
      if (dim !== this.dim) return;
      const cx = Math.floor(x / CHUNK);
      const cy = Math.floor(y / CHUNK);
      const cz = Math.floor(z / CHUNK);
      if (!this.getChunk(cx, cy, cz)) return;
      this.set(x, y, z, type);
      this.rebuildDirty(6);
    }

    applyEditsToBlocks(blocks, cx, cy, cz, dim) {
      const x0 = cx * CHUNK, y0 = cy * CHUNK, z0 = cz * CHUNK;
      for (const [key, type] of this.netEdits) {
        const parts = key.split(":");
        if (parts[0] !== dim) continue;
        const wx = +parts[1], wy = +parts[2], wz = +parts[3];
        if (wx < x0 || wx >= x0 + CHUNK || wy < y0 || wy >= y0 + CHUNK || wz < z0 || wz >= z0 + CHUNK) continue;
        blocks[idx(wx - x0, wy - y0, wz - z0)] = type;
      }
    }

    getChunk(cx, cy, cz) {
      return this.chunks.get(chunkKey(this.dim, cx, cy, cz));
    }

    get(x, y, z) {
      const cx = Math.floor(x / CHUNK);
      const cy = Math.floor(y / CHUNK);
      const cz = Math.floor(z / CHUNK);
      const chunk = this.getChunk(cx, cy, cz);
      if (!chunk) return rockForDim(this.dim);
      const lx = x - cx * CHUNK;
      const ly = y - cy * CHUNK;
      const lz = z - cz * CHUNK;
      return chunk.blocks[idx(lx, ly, lz)];
    }

    /** For mesh face culling — missing chunks count as air so outer faces stay visible */
    getMeshing(x, y, z) {
      const cx = Math.floor(x / CHUNK);
      const cy = Math.floor(y / CHUNK);
      const cz = Math.floor(z / CHUNK);
      const chunk = this.getChunk(cx, cy, cz);
      if (!chunk) return AIR;
      const lx = x - cx * CHUNK;
      const ly = y - cy * CHUNK;
      const lz = z - cz * CHUNK;
      return chunk.blocks[idx(lx, ly, lz)];
    }

    isSolid(x, y, z) {
      const t = this.get(x, y, z);
      return t !== AIR && t !== TORCH && t !== PORTAL;
    }

    set(x, y, z, type) {
      const cx = Math.floor(x / CHUNK);
      const cy = Math.floor(y / CHUNK);
      const cz = Math.floor(z / CHUNK);
      const chunk = this.loadChunk(cx, cy, cz);
      const lx = x - cx * CHUNK;
      const ly = y - cy * CHUNK;
      const lz = z - cz * CHUNK;
      chunk.blocks[idx(lx, ly, lz)] = type;
      chunk.edited = true;
      this.markDirty(x, y, z);
    }

    markDirty(x, y, z) {
      const cx = Math.floor(x / CHUNK);
      const cy = Math.floor(y / CHUNK);
      const cz = Math.floor(z / CHUNK);
      const mark = (a, b, c) => {
        const ch = this.getChunk(a, b, c);
        if (ch) ch.dirty = true;
      };
      mark(cx, cy, cz);
      const lx = ((x % CHUNK) + CHUNK) % CHUNK;
      const ly = ((y % CHUNK) + CHUNK) % CHUNK;
      const lz = ((z % CHUNK) + CHUNK) % CHUNK;
      if (lx === 0) mark(cx - 1, cy, cz);
      if (lx === CHUNK - 1) mark(cx + 1, cy, cz);
      if (ly === 0) mark(cx, cy - 1, cz);
      if (ly === CHUNK - 1) mark(cx, cy + 1, cz);
      if (lz === 0) mark(cx, cy, cz - 1);
      if (lz === CHUNK - 1) mark(cx, cy, cz + 1);
    }

    generateBlock(wx, wy, wz) {
      if (EXTRA_DIM_RULES[this.dim]) {
        return genExtraDimBlock(wx, wy, wz, this.dim);
      }
      if (this.dim === ABYSS) {
        const top = abyssIsland(wx, wz);
        const depth = top - wy;
        if (wy > top + 8) return AIR;
        const island = valueNoise(wx * 0.03, wz * 0.03) > 0.42;
        if (wy > top) return AIR;
        if (wy > top - 2 && island) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(ABYSS_ORE_RULES, Math.max(0, depth), wx, wy, wz, ABYSS) || ABYSS_ROCK;
        }
        if (!island && wy > top - 20) {
          if (hash2i(wx, wz) > 0.97 && wy > top - 18) {
            return pickOre(ABYSS_ORE_RULES, Math.max(0, depth), wx, wy, wz, ABYSS) || ABYSS_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(ABYSS_ORE_RULES, Math.max(0, depth), wx, wy, wz, ABYSS) || ABYSS_ROCK;
      }

      if (this.dim === NETHER) {
        const top = netherSurface(wx, wz);
        const depth = top - wy;
        if (wy > top + 4) return AIR;
        if (wy > top) return AIR;
        if (isMagmaCave(wx, wy, wz, top)) return AIR;
        if (wy === top && hash2i(wx + 3, wz + 7) > 0.92) return BRIMSTONE;
        return pickOre(NETHER_ORE_RULES, Math.max(0, depth), wx, wy, wz, NETHER) || NETHER_ROCK;
      }

      if (this.dim === FROST) {
        const top = frostIsland(wx, wz);
        const depth = top - wy;
        if (wy > top + 8) return AIR;
        const island = valueNoise(wx * 0.028 + 12, wz * 0.028 + 12) > 0.4;
        if (wy > top) return AIR;
        if (wy > top - 2 && island) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(FROST_ORE_RULES, Math.max(0, depth), wx, wy, wz, FROST) || FROST_ROCK;
        }
        if (!island && wy > top - 18) {
          if (hash2i(wx + 9, wz + 2) > 0.965) {
            return pickOre(FROST_ORE_RULES, Math.max(0, depth), wx, wy, wz, FROST) || FROST_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(FROST_ORE_RULES, Math.max(0, depth), wx, wy, wz, FROST) || FROST_ROCK;
      }

      if (this.dim === CHEESE) {
        const top = cheeseIsland(wx, wz);
        const depth = top - wy;
        if (wy > top + 6) return AIR;
        const mound = valueNoise(wx * 0.04 + 5, wz * 0.04 + 9) > 0.38;
        if (wy > top) return AIR;
        if (wy > top - 3 && mound) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(CHEESE_ORE_RULES, Math.max(0, depth), wx, wy, wz, CHEESE) || CHEESE_ROCK;
        }
        if (!mound && wy > top - 16) {
          if (hash2i(wx + 4, wz + 11) > 0.96) {
            return pickOre(CHEESE_ORE_RULES, Math.max(0, depth), wx, wy, wz, CHEESE) || CHEESE_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(CHEESE_ORE_RULES, Math.max(0, depth), wx, wy, wz, CHEESE) || CHEESE_ROCK;
      }

      if (this.dim === BLOOM) {
        const top = bloomIsland(wx, wz);
        const depth = top - wy;
        if (wy > top + 8) return AIR;
        const grove = valueNoise(wx * 0.032 + 3, wz * 0.032 + 7) > 0.4;
        if (wy > top) return AIR;
        if (wy > top - 2 && grove) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(BLOOM_ORE_RULES, Math.max(0, depth), wx, wy, wz, BLOOM) || BLOOM_ROCK;
        }
        if (!grove && wy > top - 18) {
          if (hash2i(wx + 2, wz + 8) > 0.965) {
            return pickOre(BLOOM_ORE_RULES, Math.max(0, depth), wx, wy, wz, BLOOM) || BLOOM_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(BLOOM_ORE_RULES, Math.max(0, depth), wx, wy, wz, BLOOM) || BLOOM_ROCK;
      }

      if (this.dim === TOXIC) {
        const top = toxicSurface(wx, wz);
        const depth = top - wy;
        if (wy > top + 4) return AIR;
        if (wy > top) return AIR;
        if (isCave(wx, wy, wz, top)) return AIR;
        if (wy === top && hash2i(wx + 1, wz + 5) > 0.9) return SLIMITE;
        return pickOre(TOXIC_ORE_RULES, Math.max(0, depth), wx, wy, wz, TOXIC) || TOXIC_ROCK;
      }

      if (this.dim === CANDY) {
        const top = candyIsland(wx, wz);
        const depth = top - wy;
        if (wy > top + 6) return AIR;
        const swirl = valueNoise(wx * 0.045 + 8, wz * 0.045 + 2) > 0.36;
        if (wy > top) return AIR;
        if (wy > top - 3 && swirl) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(CANDY_ORE_RULES, Math.max(0, depth), wx, wy, wz, CANDY) || CANDY_ROCK;
        }
        if (!swirl && wy > top - 16) {
          if (hash2i(wx + 6, wz + 3) > 0.96) {
            return pickOre(CANDY_ORE_RULES, Math.max(0, depth), wx, wy, wz, CANDY) || CANDY_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(CANDY_ORE_RULES, Math.max(0, depth), wx, wy, wz, CANDY) || CANDY_ROCK;
      }

      if (this.dim === STORM) {
        const top = stormPeak(wx, wz);
        const depth = top - wy;
        if (wy > top + 10) return AIR;
        const peak = valueNoise(wx * 0.025 + 15, wz * 0.025 + 21) > 0.45;
        if (wy > top) return AIR;
        if (wy > top - 2 && peak) {
          if (isCave(wx, wy, wz, top)) return AIR;
          return pickOre(STORM_ORE_RULES, Math.max(0, depth), wx, wy, wz, STORM) || STORM_ROCK;
        }
        if (!peak && wy > top - 22) {
          if (hash2i(wx + 7, wz + 14) > 0.97) {
            return pickOre(STORM_ORE_RULES, Math.max(0, depth), wx, wy, wz, STORM) || STORM_ROCK;
          }
          return AIR;
        }
        if (isCave(wx, wy, wz, top)) return AIR;
        return pickOre(STORM_ORE_RULES, Math.max(0, depth), wx, wy, wz, STORM) || STORM_ROCK;
      }

      const h = heightAt(wx, wz);
      const depth = h - wy;
      if (wy > h) return AIR;
      const beach = h <= 44 && valueNoise(wx * 0.06, wz * 0.06) > 0.58;
      let type;
      if (beach && wy > h - 3) type = SAND;
      else if (wy === h) type = GRASS;
      else if (wy > h - 4) type = DIRT;
      else type = ROCK;
      if (type !== AIR && isCave(wx, wy, wz, h)) type = AIR;
      if (type === ROCK) {
        const ore = pickOre(OW_ORE_RULES, depth, wx, wy, wz, OVERWORLD);
        if (ore) type = ore;
      }
      return type;
    }

    generateChunk(cx, cy, cz) {
      const blocks = new Uint16Array(CHUNK * CHUNK * CHUNK);
      for (let lz = 0; lz < CHUNK; lz++) {
        for (let ly = 0; ly < CHUNK; ly++) {
          for (let lx = 0; lx < CHUNK; lx++) {
            const wx = cx * CHUNK + lx;
            const wy = cy * CHUNK + ly;
            const wz = cz * CHUNK + lz;
            blocks[idx(lx, ly, lz)] = this.generateBlock(wx, wy, wz);
          }
        }
      }

      if (this.dim === OVERWORLD) {
        for (let lz = 2; lz < CHUNK - 2; lz++) {
          for (let lx = 2; lx < CHUNK - 2; lx++) {
            const wx = cx * CHUNK + lx;
            const wz = cz * CHUNK + lz;
            if (hash2i(wx * 3, wz * 7) > 0.015) continue;
            const h = heightAt(wx, wz);
            const ly = h - cy * CHUNK;
            if (ly < 0 || ly >= CHUNK) continue;
            if (blocks[idx(lx, ly, lz)] !== GRASS) continue;
            const tall = 4 + Math.floor(hash2i(wx, wz) * 3);
            for (let i = 1; i <= tall; i++) {
              const ty = ly + i;
              if (ty < CHUNK) blocks[idx(lx, ty, lz)] = LOG;
              else this.set(wx, h + i, wz, LOG);
            }
          }
        }
      }

      this.applyEditsToBlocks(blocks, cx, cy, cz, this.dim);
      return { cx, cy, cz, dim: this.dim, blocks, mesh: null, dirty: true, edited: false };
    }

    loadChunk(cx, cy, cz) {
      const k = chunkKey(this.dim, cx, cy, cz);
      if (this.chunks.has(k)) return this.chunks.get(k);
      const chunk = this.generateChunk(cx, cy, cz);
      this.chunks.set(k, chunk);
      return chunk;
    }

    /** Queue chunk gen without blocking the frame */
    requestChunk(cx, cy, cz) {
      const k = chunkKey(this.dim, cx, cy, cz);
      if (this.chunks.has(k)) return this.chunks.get(k);
      if (!this.genQueue.some((q) => q.k === k)) this.genQueue.push({ k, cx, cy, cz });
      return null;
    }

    pumpGeneration(max = GEN_PER_FRAME) {
      let n = 0;
      while (n < max && this.genQueue.length) {
        const job = this.genQueue.shift();
        if (this.chunks.has(job.k)) continue;
        // Drop jobs for another dim or far away
        if (!job.k.startsWith(this.dim + ":")) continue;
        this.chunks.set(job.k, this.generateChunk(job.cx, job.cy, job.cz));
        n++;
      }
    }

    disposeMesh(chunk) {
      if (!chunk.mesh) return;
      this.scene.remove(chunk.mesh);
      chunk.mesh.geometry.dispose();
      chunk.mesh = null;
    }

    clearMeshes() {
      for (const chunk of this.chunks.values()) {
        this.disposeMesh(chunk);
        chunk.dirty = true;
      }
    }

    setDimension(dim) {
      this.clearMeshes();
      this.genQueue.length = 0;
      // Drop unedited chunks from other worlds to cap memory
      for (const [k, chunk] of this.chunks) {
        if (chunk.dim !== dim && !chunk.edited) this.chunks.delete(k);
      }
      this.dim = dim;
      this.lastPcx = this.lastPcy = this.lastPcz = null;
    }

    syncAround(px, py, pz, immediate) {
      const pcx = Math.floor(px / CHUNK);
      const pcy = Math.floor(py / CHUNK);
      const pcz = Math.floor(pz / CHUNK);
      const moved = pcx !== this.lastPcx || pcy !== this.lastPcy || pcz !== this.lastPcz;

      if (moved || immediate) {
        this.lastPcx = pcx;
        this.lastPcy = pcy;
        this.lastPcz = pcz;
        this.genQueue.length = 0;

        const wanted = [];
        for (let dy = -VIEW_Y; dy <= VIEW_Y; dy++) {
          for (let dz = -VIEW_R; dz <= VIEW_R; dz++) {
            for (let dx = -VIEW_R; dx <= VIEW_R; dx++) {
              const cx = pcx + dx, cy = pcy + dy, cz = pcz + dz;
              const dist = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
              wanted.push({ cx, cy, cz, dist });
            }
          }
        }
        wanted.sort((a, b) => a.dist - b.dist);

        if (immediate) {
          // Portal / spawn: generate everything nearby now so terrain appears
          for (const w of wanted) this.loadChunk(w.cx, w.cy, w.cz);
        } else {
          for (const w of wanted) {
            const k = chunkKey(this.dim, w.cx, w.cy, w.cz);
            if (this.chunks.has(k)) {
              const ch = this.chunks.get(k);
              if (!ch.mesh) ch.dirty = true;
            } else {
              this.genQueue.push({ k, cx: w.cx, cy: w.cy, cz: w.cz });
            }
          }
        }

        // Unload far chunks — keep meshes for near ring so we don't thrash
        for (const [k, chunk] of this.chunks) {
          if (chunk.dim !== this.dim) {
            this.disposeMesh(chunk);
            continue;
          }
          const dist = Math.max(
            Math.abs(chunk.cx - pcx),
            Math.abs(chunk.cy - pcy),
            Math.abs(chunk.cz - pcz)
          );
          if (dist > UNLOAD_R) {
            this.disposeMesh(chunk);
            if (!chunk.edited) this.chunks.delete(k);
            else chunk.dirty = true;
          }
        }
      }

      this.pumpGeneration(immediate ? 999 : GEN_PER_FRAME);
      this.rebuildDirty(immediate ? 999 : MESH_PER_FRAME);
    }

    rebuildDirty(max = MESH_PER_FRAME) {
      const pcx = this.lastPcx || 0;
      const pcy = this.lastPcy || 0;
      const pcz = this.lastPcz || 0;
      const pending = [];
      for (const chunk of this.chunks.values()) {
        if (chunk.dim !== this.dim) continue;
        if (!chunk.dirty && chunk.mesh) continue;
        if (Math.abs(chunk.cx - pcx) > VIEW_R) continue;
        if (Math.abs(chunk.cz - pcz) > VIEW_R) continue;
        if (Math.abs(chunk.cy - pcy) > VIEW_Y) continue;
        const dist = Math.max(
          Math.abs(chunk.cx - pcx),
          Math.abs(chunk.cy - pcy),
          Math.abs(chunk.cz - pcz)
        );
        pending.push({ chunk, dist });
      }
      pending.sort((a, b) => a.dist - b.dist);
      let n = 0;
      for (const { chunk } of pending) {
        this.rebuildChunk(chunk);
        chunk.dirty = false;
        n++;
        if (n >= max) break;
      }
    }

    rebuildChunk(chunk) {
      this.disposeMesh(chunk);
      const positions = [];
      const normals = [];
      const uvs = [];
      const TILE = this.atlas.TILE;
      const TILE_COUNT = this.atlas.TILE_COUNT;
      const inset = 0.5 / (TILE_COUNT * TILE_PX);
      const tileW = 1 / TILE_COUNT;
      const x0 = chunk.cx * CHUNK;
      const y0 = chunk.cy * CHUNK;
      const z0 = chunk.cz * CHUNK;
      const blocks = chunk.blocks;

      for (let z = 0; z < CHUNK; z++) {
        for (let y = 0; y < CHUNK; y++) {
          for (let x = 0; x < CHUNK; x++) {
            const type = blocks[idx(x, y, z)];
            if (type === AIR) continue;
            const wx = x0 + x, wy = y0 + y, wz = z0 + z;
            const tiles = tilesFor(type, TILE);
            for (let f = 0; f < 6; f++) {
              const face = FACES[f];
              const lx = x + face.dir[0];
              const ly = y + face.dir[1];
              const lz = z + face.dir[2];
              let neighbor;
              if (lx >= 0 && lx < CHUNK && ly >= 0 && ly < CHUNK && lz >= 0 && lz < CHUNK) {
                neighbor = blocks[idx(lx, ly, lz)];
              } else {
                neighbor = this.getMeshing(wx + face.dir[0], wy + face.dir[1], wz + face.dir[2]);
              }
              if (neighbor !== AIR && neighbor !== LEAVES && neighbor !== TORCH && neighbor !== PORTAL) continue;
              if (type === LEAVES && neighbor === LEAVES) continue;
              const tile = tiles[face.tile];
              if (tile == null) continue;
              const u0 = tile * tileW + inset;
              const u1 = (tile + 1) * tileW - inset;
              const v0 = inset, v1 = 1 - inset;
              const c = face.corners;
              const verts = [c[0], c[1], c[2], c[0], c[2], c[3]];
              const uvPairs = [[u0, v0], [u0, v1], [u1, v1], [u0, v0], [u1, v1], [u1, v0]];
              for (let i = 0; i < 6; i++) {
                positions.push(wx + verts[i][0], wy + verts[i][1], wz + verts[i][2]);
                normals.push(face.dir[0], face.dir[1], face.dir[2]);
                uvs.push(uvPairs[i][0], uvPairs[i][1]);
              }
            }
          }
        }
      }
      if (!positions.length) {
        chunk.mesh = null;
        return;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      const mesh = new THREE.Mesh(geo, this.material);
      mesh.frustumCulled = true;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.scene.add(mesh);
      chunk.mesh = mesh;
    }

    surfaceY(x, z) {
      return surfaceAt(this.dim, x, z) + 1;
    }

    raycast(origin, dir, maxDist = 8) {
      let x = Math.floor(origin.x);
      let y = Math.floor(origin.y);
      let z = Math.floor(origin.z);
      const stepX = dir.x >= 0 ? 1 : -1;
      const stepY = dir.y >= 0 ? 1 : -1;
      const stepZ = dir.z >= 0 ? 1 : -1;
      const tDeltaX = dir.x === 0 ? Infinity : Math.abs(1 / dir.x);
      const tDeltaY = dir.y === 0 ? Infinity : Math.abs(1 / dir.y);
      const tDeltaZ = dir.z === 0 ? Infinity : Math.abs(1 / dir.z);
      const nextBoundary = (v, step) => (step > 0 ? Math.floor(v) + 1 : Math.ceil(v) - 1);
      let tMaxX = tDeltaX === Infinity ? Infinity : (nextBoundary(origin.x, stepX) - origin.x) / dir.x;
      let tMaxY = tDeltaY === Infinity ? Infinity : (nextBoundary(origin.y, stepY) - origin.y) / dir.y;
      let tMaxZ = tDeltaZ === Infinity ? Infinity : (nextBoundary(origin.z, stepZ) - origin.z) / dir.z;
      let t = 0, nx = 0, ny = 0, nz = 0;

      while (t <= maxDist) {
        const block = this.get(x, y, z);
        if (block !== AIR) return { x, y, z, nx, ny, nz, t, type: block };
        if (tMaxX < tMaxY && tMaxX < tMaxZ) {
          t = tMaxX; x += stepX; tMaxX += tDeltaX; nx = -stepX; ny = 0; nz = 0;
        } else if (tMaxY < tMaxZ) {
          t = tMaxY; y += stepY; tMaxY += tDeltaY; nx = 0; ny = -stepY; nz = 0;
        } else {
          t = tMaxZ; z += stepZ; tMaxZ += tDeltaZ; nx = 0; ny = 0; nz = -stepZ;
        }
      }
      return null;
    }
  }

  class Player {
    constructor(world, camera) {
      this.world = world;
      this.camera = camera;
      this.pos = new THREE.Vector3(0.5, 0, 0.5);
      this.pos.y = world.surfaceY(this.pos.x, this.pos.z) + 0.01;
      this.vel = new THREE.Vector3();
      this.yaw = 0.4;
      this.pitch = -0.2;
      this.onGround = false;
      this.keys = Object.create(null);
      this.spawn = this.pos.clone();
      this.owAnchor = this.pos.clone();
      this.jumpBoost = 1;
      this.speedBoost = 1;
    }

    box(px, py, pz) {
      const hw = PLAYER_W / 2;
      return { minX: px - hw, maxX: px + hw, minY: py, maxY: py + PLAYER_H, minZ: pz - hw, maxZ: pz + hw };
    }

    overlaps(b) {
      const x0 = Math.floor(b.minX), y0 = Math.floor(b.minY), z0 = Math.floor(b.minZ);
      const x1 = Math.floor(b.maxX - 1e-6), y1 = Math.floor(b.maxY - 1e-6), z1 = Math.floor(b.maxZ - 1e-6);
      for (let y = y0; y <= y1; y++) {
        for (let z = z0; z <= z1; z++) {
          for (let x = x0; x <= x1; x++) {
            if (this.world.isSolid(x, y, z)) return { x, y, z };
          }
        }
      }
      return null;
    }

    resolve(axis, amount) {
      this.pos[axis] += amount;
      const hit = this.overlaps(this.box(this.pos.x, this.pos.y, this.pos.z));
      if (!hit) return false;
      const hw = PLAYER_W / 2;
      if (axis === "x") this.pos.x = amount > 0 ? hit.x - hw - 1e-4 : hit.x + 1 + hw + 1e-4;
      else if (axis === "z") this.pos.z = amount > 0 ? hit.z - hw - 1e-4 : hit.z + 1 + hw + 1e-4;
      else if (amount > 0) this.pos.y = hit.y - PLAYER_H - 1e-4;
      else {
        this.pos.y = hit.y + 1 + 1e-4;
        this.onGround = true;
      }
      this.vel[axis] = 0;
      return true;
    }

    wouldFit(x, y, z) {
      return !this.overlaps(this.box(x, y, z));
    }

    update(dt) {
      const sprint = !!this.keys.ShiftLeft || !!this.keys.ShiftRight;
      const speed = (sprint ? SPRINT : WALK) * this.speedBoost;
      const forward = (this.keys.KeyW ? 1 : 0) - (this.keys.KeyS ? 1 : 0);
      const strafe = (this.keys.KeyD ? 1 : 0) - (this.keys.KeyA ? 1 : 0);
      const wish = new THREE.Vector3(strafe, 0, -forward);
      if (wish.lengthSq() > 0) {
        wish.normalize();
        const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
        this.vel.x = (wish.x * c + wish.z * s) * speed;
        this.vel.z = (wish.z * c - wish.x * s) * speed;
      } else {
        this.vel.x = 0;
        this.vel.z = 0;
      }
      this.vel.y -= GRAVITY * dt;
      if (this.onGround && this.keys.Space) {
        this.vel.y = JUMP * this.jumpBoost;
        this.onGround = false;
      }
      this.onGround = false;
      this.resolve("x", this.vel.x * dt);
      this.resolve("z", this.vel.z * dt);
      this.resolve("y", this.vel.y * dt);

      if (this.pos.y < -5000) {
        this.pos.copy(this.spawn);
        this.vel.set(0, 0, 0);
      }

      this.camera.position.set(this.pos.x, this.pos.y + EYE, this.pos.z);
      this.camera.rotation.order = "YXZ";
      this.camera.rotation.y = this.yaw;
      this.camera.rotation.x = this.pitch;
    }
  }

  class Game {
    constructor(atlas) {
      this.overlay = document.getElementById("overlay");
      this.hotbarEl = document.getElementById("hotbar");
      this.nameEl = document.getElementById("block-name");
      this.statsEl = document.getElementById("stats");
      this.oresEl = document.getElementById("ores");
      this.wikiEl = document.getElementById("wiki");
      this.wikiBtn = document.getElementById("wiki-btn");
      this.wikiClose = document.getElementById("wiki-close");
      this.wikiSearch = document.getElementById("wiki-search");
      this.wikiDim = document.getElementById("wiki-dim");
      this.wikiBody = document.getElementById("wiki-tbody");
      this.wikiMeta = document.getElementById("wiki-meta");
      this.pickupEl = document.getElementById("pickup");
      this.wikiOpen = false;
      this.wikiBuilt = false;
      this.crackHud = document.getElementById("crack-hud");
      this.dimBadge = document.getElementById("dim-badge");
      this.shopEl = document.getElementById("shop");
      this.portalDestEl = document.getElementById("portal-dest");
      this.shopPickLv = document.getElementById("shop-pick-lv");
      this.shopFortLv = document.getElementById("shop-fort-lv");
      this.shopLampLv = document.getElementById("shop-lamp-lv");
      this.shopJumpLv = document.getElementById("shop-jump-lv");
      this.shopBootLv = document.getElementById("shop-boot-lv");
      this.shopPickCost = document.getElementById("shop-pick-cost");
      this.shopFortCost = document.getElementById("shop-fort-cost");
      this.shopLampCost = document.getElementById("shop-lamp-cost");
      this.shopJumpCost = document.getElementById("shop-jump-cost");
      this.shopBootCost = document.getElementById("shop-boot-cost");
      this.shopWealthLv = document.getElementById("shop-wealth-lv");
      this.shopReachLv = document.getElementById("shop-reach-lv");
      this.shopDrillLv = document.getElementById("shop-drill-lv");
      this.shopMagnetLv = document.getElementById("shop-magnet-lv");
      this.shopWealthCost = document.getElementById("shop-wealth-cost");
      this.shopReachCost = document.getElementById("shop-reach-cost");
      this.shopDrillCost = document.getElementById("shop-drill-cost");
      this.shopMagnetCost = document.getElementById("shop-magnet-cost");

      this.selected = 0;
      this.locked = false;
      this.shopOpen = true;
      this.swapMouse = false;
      try {
        this.swapMouse = localStorage.getItem("vein_mouse") === "swap";
      } catch (_) {}
      this.score = 0;
      this.pickLevel = 0;
      this.fortuneLevel = 0;
      this.lampLevel = 0;
      this.jumpLevel = 0;
      this.bootLevel = 0;
      this.wealthLevel = 0;
      this.reachLevel = 0;
      this.drillLevel = 0;
      this.magnetLevel = 0;
      this.netId = null;
      this.netWs = null;
      this.netRemotes = new Map();
      this.netSendAcc = 0;
      this.netStatus = "offline";
      this.playersEl = document.getElementById("players");
      this.nameInput = document.getElementById("player-name");
      this.playerName = (this.nameInput && this.nameInput.value.trim()) || "Miner";
      this.portalDestIndex = 1; // default Abyss
      this.counts = Object.fromEntries(ALL_ORES.map((t) => [ORE_INFO[t].id, 0]));
      this.dimAnchors = Object.create(null);
      this.atlas = atlas;
      this.pickupTimer = 0;
      this.mining = false;
      this.mineProgress = 0;
      this.mineTarget = null;
      this.mineTick = 0;

      this.skyOw = new THREE.Color(0x7ec8e3);
      this.caveOw = new THREE.Color(0x07080c);
      this.skyAbyss = new THREE.Color(0x1a0a28);
      this.caveAbyss = new THREE.Color(0x050208);
      this.skyNether = new THREE.Color(0x3a1008);
      this.caveNether = new THREE.Color(0x100408);
      this.skyFrost = new THREE.Color(0x8ec8e8);
      this.caveFrost = new THREE.Color(0x081018);
      this.skyCheese = new THREE.Color(0xf0c860);
      this.caveCheese = new THREE.Color(0x3a2810);
      this.skyBloom = new THREE.Color(0x60a050);
      this.caveBloom = new THREE.Color(0x102010);
      this.skyToxic = new THREE.Color(0x508020);
      this.caveToxic = new THREE.Color(0x182008);
      this.skyCandy = new THREE.Color(0xffb0d8);
      this.caveCandy = new THREE.Color(0x401828);
      this.skyStorm = new THREE.Color(0x405878);
      this.caveStorm = new THREE.Color(0x101828);
      this.skyCrystal = new THREE.Color(0xd0e8ff);
      this.caveCrystal = new THREE.Color(0x101828);
      this.skyShadow = new THREE.Color(0x140820);
      this.caveShadow = new THREE.Color(0x050208);
      this.skyOcean = new THREE.Color(0x1860a0);
      this.caveOcean = new THREE.Color(0x081828);
      this.skyNeon = new THREE.Color(0x100828);
      this.caveNeon = new THREE.Color(0x080410);
      this.skyAncient = new THREE.Color(0x8a7040);
      this.caveAncient = new THREE.Color(0x201808);
      this.skyDream = new THREE.Color(0xc090e8);
      this.caveDream = new THREE.Color(0x201030);
      this.skyMirage = new THREE.Color(0xf0c060);
      this.caveMirage = new THREE.Color(0x402010);
      this.skyHoney = new THREE.Color(0xf0b020);
      this.caveHoney = new THREE.Color(0x3a2808);
      this.skyVolcano = new THREE.Color(0x601808);
      this.caveVolcano = new THREE.Color(0x200808);
      this.skyFungi = new THREE.Color(0x685088);
      this.caveFungi = new THREE.Color(0x201828);
      this.skyAurora = new THREE.Color(0x206060);
      this.caveAurora = new THREE.Color(0x081828);
      this.skyGear = new THREE.Color(0x706040);
      this.caveGear = new THREE.Color(0x282018);
      this.skyGlitch = new THREE.Color(0x104020);
      this.caveGlitch = new THREE.Color(0x081008);
      this.skyRift = new THREE.Color(0x301060);
      this.caveRift = new THREE.Color(0x100820);
      this.skyShadowRealm = new THREE.Color(0x080018);
      this.caveShadowRealm = new THREE.Color(0x020008);
      this.fogColor = this.skyOw.clone();

      this.scene = new THREE.Scene();
      this.scene.background = this.skyOw.clone();
      this.scene.fog = new THREE.Fog(this.skyOw.clone(), 24, 64);

      this.camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.08, 140);
      this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
      this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      this.renderer.setSize(innerWidth, innerHeight);
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      document.body.prepend(this.renderer.domElement);

      this.hemi = new THREE.HemisphereLight(0xb8dfff, 0x6b4f32, 0.85);
      this.scene.add(this.hemi);
      this.sun = new THREE.DirectionalLight(0xfff3d0, 1.05);
      this.sun.position.set(40, 80, 20);
      this.scene.add(this.sun);
      this.lamp = new THREE.PointLight(0xffd8a0, 0.4, 14, 1.4);
      this.lamp.position.set(0, 0.05, 0.15);
      this.camera.add(this.lamp);
      this.scene.add(this.camera);

      this.world = new World(this.scene, atlas);
      this.world.syncAround(0.5, 55, 0.5, true);
      this.player = new Player(this.world, this.camera);

      this.highlight = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)),
        new THREE.LineBasicMaterial({ color: 0x000000 })
      );
      this.highlight.visible = false;
      this.scene.add(this.highlight);

      this.breakOverlays = atlas.crackTextures.map((tex) => {
        const group = new THREE.Group();
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
          depthTest: true,
          side: THREE.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        });
        const s = 1.002;
        const faces = [
          [0, s / 2, 0, 0, 0, 0],
          [0, -s / 2, 0, Math.PI, 0, 0],
          [s / 2, 0, 0, 0, 0, -Math.PI / 2],
          [-s / 2, 0, 0, 0, 0, Math.PI / 2],
          [0, 0, s / 2, Math.PI / 2, 0, 0],
          [0, 0, -s / 2, -Math.PI / 2, 0, 0],
        ];
        for (const [px, py, pz, rx, ry, rz] of faces) {
          const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.001, 1.001), mat.clone());
          plane.position.set(px, py, pz);
          plane.rotation.set(rx, ry, rz);
          group.add(plane);
        }
        group.visible = false;
        this.scene.add(group);
        return group;
      });

      this.look = new THREE.Vector3();
      this.clock = new THREE.Clock();
      this.audio = null;
      this.music = null;

      this.buildHotbar();
      this.buildOreHud();
      this.refreshShopHud();
      this.refreshPortalDest();
      if (this.shopEl) this.shopEl.classList.add("open");
      this.bind();
      this.applyMouseSetting();
      this.connectNet();
      this.loop();
    }

    applyMouseSetting() {
      const normal = document.getElementById("mouse-normal");
      const swap = document.getElementById("mouse-swap");
      if (normal && swap) {
        normal.checked = !this.swapMouse;
        swap.checked = !!this.swapMouse;
      }
      const mineEl = document.getElementById("ctrl-mine");
      const placeEl = document.getElementById("ctrl-place");
      if (this.swapMouse) {
        if (mineEl) mineEl.textContent = "Hold RMB";
        if (placeEl) placeEl.textContent = "Left click";
      } else {
        if (mineEl) mineEl.textContent = "Hold LMB";
        if (placeEl) placeEl.textContent = "Right click";
      }
    }

    setMouseMode(mode) {
      this.swapMouse = mode === "swap";
      try { localStorage.setItem("vein_mouse", this.swapMouse ? "swap" : "normal"); } catch (_) {}
      this.applyMouseSetting();
      this.toast(this.swapMouse ? "Mouse: LMB place · RMB mine" : "Mouse: LMB mine · RMB place", "#9cf");
    }

    mineButton() {
      return this.swapMouse ? 2 : 0;
    }

    placeButton() {
      return this.swapMouse ? 0 : 2;
    }

    mineSpeed() {
      return (1 + this.pickLevel * 0.45) * (1 + this.drillLevel * 0.18);
    }

    fortuneMult() {
      return (1 + this.fortuneLevel * 0.15) * (1 + this.wealthLevel * 0.2);
    }

    mineReach() {
      return 8 + this.reachLevel * 1.5;
    }

    pickCost() { return 40 * Math.pow(2, this.pickLevel); }
    fortCost() { return 60 * Math.pow(2, this.fortuneLevel); }
    lampCost() { return 30 * Math.pow(2, this.lampLevel); }
    jumpCost() { return 50 * Math.pow(2, this.jumpLevel); }
    bootCost() { return 45 * Math.pow(2, this.bootLevel); }
    wealthCost() { return 80 * Math.pow(2, this.wealthLevel); }
    reachCost() { return 55 * Math.pow(2, this.reachLevel); }
    drillCost() { return 70 * Math.pow(2, this.drillLevel); }
    magnetCost() { return 65 * Math.pow(2, this.magnetLevel); }

    applyMoveUpgrades() {
      this.player.jumpBoost = 1 + this.jumpLevel * 0.18;
      this.player.speedBoost = 1 + this.bootLevel * 0.12;
    }

    refreshShopHud() {
      if (!this.shopEl) return;
      this.shopPickLv.textContent = String(this.pickLevel);
      this.shopFortLv.textContent = String(this.fortuneLevel);
      this.shopLampLv.textContent = String(this.lampLevel);
      if (this.shopJumpLv) this.shopJumpLv.textContent = String(this.jumpLevel);
      if (this.shopBootLv) this.shopBootLv.textContent = String(this.bootLevel);
      this.shopPickCost.textContent = this.pickLevel >= PICK_MAX ? "MAX" : String(this.pickCost());
      this.shopFortCost.textContent = this.fortuneLevel >= FORT_MAX ? "MAX" : String(this.fortCost());
      this.shopLampCost.textContent = this.lampLevel >= LAMP_MAX ? "MAX" : String(this.lampCost());
      if (this.shopJumpCost) this.shopJumpCost.textContent = this.jumpLevel >= JUMP_MAX ? "MAX" : String(this.jumpCost());
      if (this.shopBootCost) this.shopBootCost.textContent = this.bootLevel >= BOOT_MAX ? "MAX" : String(this.bootCost());
      if (this.shopWealthLv) this.shopWealthLv.textContent = String(this.wealthLevel);
      if (this.shopReachLv) this.shopReachLv.textContent = String(this.reachLevel);
      if (this.shopDrillLv) this.shopDrillLv.textContent = String(this.drillLevel);
      if (this.shopMagnetLv) this.shopMagnetLv.textContent = String(this.magnetLevel);
      if (this.shopWealthCost) this.shopWealthCost.textContent = this.wealthLevel >= WEALTH_MAX ? "MAX" : String(this.wealthCost());
      if (this.shopReachCost) this.shopReachCost.textContent = this.reachLevel >= REACH_MAX ? "MAX" : String(this.reachCost());
      if (this.shopDrillCost) this.shopDrillCost.textContent = this.drillLevel >= DRILL_MAX ? "MAX" : String(this.drillCost());
      if (this.shopMagnetCost) this.shopMagnetCost.textContent = this.magnetLevel >= MAGNET_MAX ? "MAX" : String(this.magnetCost());
    }

    refreshPortalDest() {
      if (!this.portalDestEl) return;
      const unlocked = this.score >= SHADOW_REALM_SCORE;
      const parts = PORTAL_CYCLE.map((d, i) => {
        const mark = i === this.portalDestIndex ? "▶" : " ";
        const here = d === this.world.dim ? " (here)" : "";
        const lock = d === SHADOWREALM && !unlocked ? " 🔒1M" : "";
        return `${mark}${DIM_SHORT[d]}${lock}${here}`;
      });
      this.portalDestEl.innerHTML = "Portal dest <kbd>R</kbd><br>" + parts.join("<br>");
    }

    toggleShop() {
      this.shopOpen = !this.shopOpen;
      if (this.shopEl) this.shopEl.classList.toggle("open", this.shopOpen);
      this.refreshShopHud();
    }

    tryBuy(kind) {
      const levels = {
        pick: { key: "pickLevel", max: PICK_MAX, cost: () => this.pickCost(), label: "Pickaxe",
          msg: () => "Pickaxe Lv " + this.pickLevel + " · speed ×" + this.mineSpeed().toFixed(2), color: "#9cf" },
        fortune: { key: "fortuneLevel", max: FORT_MAX, cost: () => this.fortCost(), label: "Fortune",
          msg: () => "Fortune Lv " + this.fortuneLevel + " · ×" + this.fortuneMult().toFixed(2), color: "#fd8" },
        lamp: { key: "lampLevel", max: LAMP_MAX, cost: () => this.lampCost(), label: "Lamp",
          msg: () => "Lamp Lv " + this.lampLevel, color: "#ffc" },
        jump: { key: "jumpLevel", max: JUMP_MAX, cost: () => this.jumpCost(), label: "Jump",
          msg: () => "Jump Lv " + this.jumpLevel, color: "#8cf", move: true },
        boot: { key: "bootLevel", max: BOOT_MAX, cost: () => this.bootCost(), label: "Boots",
          msg: () => "Boots Lv " + this.bootLevel, color: "#8f8", move: true },
        wealth: { key: "wealthLevel", max: WEALTH_MAX, cost: () => this.wealthCost(), label: "Wealth",
          msg: () => "Wealth Lv " + this.wealthLevel + " · score ×" + this.fortuneMult().toFixed(2), color: "#fd0" },
        reach: { key: "reachLevel", max: REACH_MAX, cost: () => this.reachCost(), label: "Reach",
          msg: () => "Reach Lv " + this.reachLevel + " · " + this.mineReach().toFixed(1) + "m", color: "#8df" },
        drill: { key: "drillLevel", max: DRILL_MAX, cost: () => this.drillCost(), label: "Drill",
          msg: () => "Drill Lv " + this.drillLevel + " · mine ×" + this.mineSpeed().toFixed(2), color: "#fa6" },
        magnet: { key: "magnetLevel", max: MAGNET_MAX, cost: () => this.magnetCost(), label: "Magnet",
          msg: () => "Magnet Lv " + this.magnetLevel + " · bonus drops", color: "#f8f" },
      };
      const u = levels[kind];
      if (!u) return;
      if (this[u.key] >= u.max) {
        this.toast(u.label + " maxed", "#aaa");
        return;
      }
      const cost = u.cost();
      if (this.score < cost) {
        this.toast("Need " + cost + " score", "#f88");
        return;
      }
      this.score -= cost;
      this[u.key]++;
      if (u.move) this.applyMoveUpgrades();
      this.toast(u.msg(), u.color);
      this.refreshShopHud();
      this.refreshOreHud();
      if (kind === "pick" && this.wikiOpen) {
        this.refreshWikiMineTimes();
        this.filterWiki();
      }
      this.blip(360, 0.08, "square", 0.04);
    }

    buildHotbar() {
      HOTBAR.forEach((type, i) => {
        const slot = document.createElement("div");
        slot.className = "slot" + (i === 0 ? " selected" : "");
        const num = document.createElement("span");
        num.className = "num";
        num.textContent = String(i + 1);
        const cv = document.createElement("canvas");
        cv.width = TILE_PX;
        cv.height = TILE_PX;
        const ctx = cv.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        const tile = tilesFor(type, this.atlas.TILE).side;
        ctx.drawImage(this.atlas.canvas, tile * TILE_PX, 0, TILE_PX, TILE_PX, 0, 0, TILE_PX, TILE_PX);
        slot.append(cv, num);
        this.hotbarEl.append(slot);
      });
      this.nameEl.textContent = NAMES[HOTBAR[0]];
    }

    oreListForHud() {
      const dim = this.world.dim;
      const primary = oresForDim(dim);
      const hand = [];
      const foundProc = [];
      const unfoundProc = [];
      for (const t of primary) {
        const info = ORE_INFO[t];
        if (!info) continue;
        if (info.proc) {
          if ((this.counts[info.id] || 0) > 0) foundProc.push(t);
          else unfoundProc.push(t);
        } else hand.push(t);
      }
      unfoundProc.sort((a, b) => ORE_INFO[b].value - ORE_INFO[a].value);
      const sample = unfoundProc.slice(0, 28);
      const extras = ALL_ORES.filter((t) => {
        if (primary.includes(t)) return false;
        const info = ORE_INFO[t];
        return info && (this.counts[info.id] || 0) > 0;
      });
      return [...hand, ...foundProc, ...sample, ...extras];
    }

    scrollOreHud(dir) {
      if (!this.oresEl || this.wikiOpen) return;
      const step = 48;
      this.oresEl.scrollTop = Math.max(
        0,
        Math.min(this.oresEl.scrollHeight - this.oresEl.clientHeight, this.oresEl.scrollTop + dir * step)
      );
    }

    fillWikiDimSelect() {
      if (!this.wikiDim || this.wikiDim.options.length) return;
      const optAll = document.createElement("option");
      optAll.value = "";
      optAll.textContent = "All worlds";
      this.wikiDim.append(optAll);
      for (const dim of PORTAL_CYCLE) {
        const opt = document.createElement("option");
        opt.value = dim;
        opt.textContent = DIM_SHORT[dim] || dim;
        this.wikiDim.append(opt);
      }
    }

    buildWikiRows() {
      if (!this.wikiBody) return;
      this.wikiSorted = [...ALL_ORES].sort((a, b) => {
        const ia = ORE_INFO[a], ib = ORE_INFO[b];
        if (ia.dim !== ib.dim) return String(ia.dim).localeCompare(String(ib.dim));
        return ib.value - ia.value;
      });
      this.wikiBuilt = true;
      this.renderWikiRows();
    }

    renderWikiRows() {
      if (!this.wikiBody || !this.wikiSorted) return;
      const TILE = this.atlas.TILE;
      const atlas = this.atlas.canvas;
      const q = (this.wikiSearch?.value || "").trim().toLowerCase();
      const dim = this.wikiDim?.value || "";
      const matched = [];
      for (const type of this.wikiSorted) {
        const info = ORE_INFO[type];
        if (!info) continue;
        if (dim && info.dim !== dim) continue;
        const name = (info.name || "").toLowerCase();
        if (q && !name.includes(q) && !(info.id || "").includes(q)) continue;
        matched.push(type);
      }
      const MAX = 300;
      const slice = matched.slice(0, MAX);
      const frag = document.createDocumentFragment();
      const size = 40;
      for (const type of slice) {
        const info = ORE_INFO[type];
        const tr = document.createElement("tr");
        tr.dataset.name = info.name.toLowerCase();
        tr.dataset.dim = info.dim || "";
        tr.dataset.id = info.id;

        const tdLook = document.createElement("td");
        const cv = document.createElement("canvas");
        cv.width = size;
        cv.height = size;
        cv.className = "w-preview" + (info.shiny ? " shiny" : "");
        cv.title = info.name;
        const ctx = cv.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        try {
          const tile = tilesFor(type, TILE).side;
          ctx.drawImage(atlas, tile * TILE_PX, 0, TILE_PX, TILE_PX, 0, 0, size, size);
        } catch (_) {
          ctx.fillStyle = info.color || "#888";
          ctx.fillRect(0, 0, size, size);
        }
        tdLook.append(cv);

        const shiny = info.shiny ? " w-shiny" : "";
        const tdName = document.createElement("td");
        tdName.className = "w-name" + shiny;
        tdName.innerHTML =
          `<span class="w-swatch" style="background:${info.color}"></span>` +
          `${info.shiny ? "✦ " : ""}${info.name}`;

        const tdDim = document.createElement("td");
        tdDim.className = "w-dim";
        tdDim.textContent = DIM_SHORT[info.dim] || info.dim || "?";

        const tdRare = document.createElement("td");
        tdRare.className = "w-rare";
        const oneIn = oreSpawnOneIn(type);
        tdRare.textContent = formatRarityOdds(type);
        tdRare.title = `≈1 in ${oneIn.toLocaleString()} stone (vein + value gate) · tier ${info.rarity}`;

        const tdScore = document.createElement("td");
        tdScore.className = "w-num";
        tdScore.dataset.col = "score";
        tdScore.textContent = formatScore(info.value);

        const tdT0 = document.createElement("td");
        tdT0.className = "w-num";
        tdT0.dataset.col = "t0";
        tdT0.textContent = formatMineTime(info.hardness, 0);

        const tdTy = document.createElement("td");
        tdTy.className = "w-num";
        tdTy.dataset.col = "ty";
        tdTy.textContent = formatMineTime(info.hardness, this.pickLevel);

        tr.append(tdLook, tdName, tdDim, tdRare, tdScore, tdT0, tdTy);
        frag.append(tr);
      }
      this.wikiBody.replaceChildren(frag);
      if (this.wikiMeta) {
        const more = matched.length > MAX ? ` (showing first ${MAX})` : "";
        this.wikiMeta.textContent =
          `Showing ${slice.length} / ${matched.length}${more} of ${ALL_ORES.length} ores · Mine time = ∛(score) · Pick Lv ${this.pickLevel} · filter/search to browse`;
      }
    }

    refreshWikiMineTimes() {
      if (!this.wikiBuilt) return;
      this.renderWikiRows();
    }

    filterWiki() {
      if (!this.wikiBuilt) return;
      this.renderWikiRows();
    }

    openWiki() {
      this.fillWikiDimSelect();
      if (!this.wikiBuilt) this.buildWikiRows();
      else {
        this.refreshWikiMineTimes();
        this.filterWiki();
      }
      this.wikiOpen = true;
      this.wikiEl.classList.add("open");
      if (document.pointerLockElement) document.exitPointerLock();
      this.stopMining();
      queueMicrotask(() => this.wikiSearch?.focus());
    }

    closeWiki() {
      this.wikiOpen = false;
      this.wikiEl.classList.remove("open");
    }

    toggleWiki() {
      if (this.wikiOpen) this.closeWiki();
      else this.openWiki();
    }

    buildOreHud() {
      const list = this.oreListForHud();
      const rows = list.map((type) => {
        const info = ORE_INFO[type];
        const here = info.dim === this.world.dim;
        return `<div class="ore-row" data-ore="${info.id}" style="opacity:${here ? 1 : 0.55}">
          <span class="swatch" style="background:${info.color};${info.shiny ? "box-shadow:0 0 6px " + info.color : ""}"></span>
          <span class="label">${info.shiny ? "✦ " : ""}${info.name} <span style="opacity:.5;font-size:10px">${rarityStars(info.rarity)}</span></span>
          <b>${this.counts[info.id] || 0}</b>
        </div>`;
      }).join("");
      const titles = {
        [OVERWORLD]: "Ore sack",
        [ABYSS]: "Abyss sack",
        [NETHER]: "Nether sack",
        [FROST]: "Frost sack",
        [CHEESE]: "Cheese sack",
        [BLOOM]: "Bloom sack",
        [TOXIC]: "Toxic sack",
        [CANDY]: "Candy sack",
        [STORM]: "Storm sack",
        [CRYSTAL]: "Crystal sack",
        [SHADOW]: "Shadow sack",
        [OCEAN]: "Ocean sack",
        [NEON]: "Neon sack",
        [ANCIENT]: "Ancient sack",
        [DREAM]: "Dream sack",
        [MIRAGE]: "Mirage sack",
        [HONEY]: "Honey sack",
        [VOLCANO]: "Volcano sack",
        [FUNGI]: "Fungi sack",
        [AURORA]: "Aurora sack",
        [GEAR]: "Gear sack",
        [GLITCH]: "Glitch sack",
        [RIFT]: "Rift sack",
        [SHADOWREALM]: "Shadow Realm sack",
      };
      this.oresEl.innerHTML = `<h2>${titles[this.world.dim] || "Ore sack"} <span class="scroll-hint">↑↓</span></h2>
        <div class="score">Score <b id="score">${formatScore(this.score)}</b></div>
        ${rows}`;
    }

    refreshOreHud() {
      for (const type of ALL_ORES) {
        const info = ORE_INFO[type];
        const row = this.oresEl.querySelector(`[data-ore="${info.id}"] b`);
        if (row) row.textContent = String(this.counts[info.id] || 0);
      }
      const score = document.getElementById("score");
      if (score) score.textContent = formatScore(this.score);
    }

    select(i) {
      this.selected = (i + HOTBAR.length) % HOTBAR.length;
      [...this.hotbarEl.children].forEach((el, n) => el.classList.toggle("selected", n === this.selected));
      this.nameEl.textContent = NAMES[HOTBAR[this.selected]];
    }

    setDimBadge(dim) {
      this.dimBadge.textContent = DIM_LABEL[dim] || dim.toUpperCase();
      this.dimBadge.className = "";
      this.dimBadge.id = "dim-badge";
      if (dim !== OVERWORLD) this.dimBadge.classList.add(dim);
    }

    bind() {
      addEventListener("resize", () => {
        this.camera.aspect = innerWidth / innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(innerWidth, innerHeight);
      });

      this.overlay.addEventListener("click", (e) => {
        if (e.target.closest("input, textarea, select, button, label, a")) return;
        this.renderer.domElement.requestPointerLock();
        this.unlockAudio();
      });

      document.addEventListener("pointerlockchange", () => {
        this.locked = document.pointerLockElement === this.renderer.domElement;
        this.overlay.classList.toggle("hidden", this.locked);
        if (!this.locked) this.stopMining();
      });

      document.addEventListener("mousemove", (e) => {
        if (!this.locked) return;
        this.player.yaw -= e.movementX * 0.0022;
        this.player.pitch -= e.movementY * 0.0022;
        const lim = Math.PI / 2 - 0.05;
        this.player.pitch = Math.max(-lim, Math.min(lim, this.player.pitch));
      });

      const setKey = (e, down) => {
        const tag = (e.target && e.target.tagName) || "";
        const typing =
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          (this.wikiOpen && (e.target === this.wikiSearch || e.target === this.wikiDim));
        if (!typing && ["Space", "KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyU", "KeyR", "KeyB", "KeyN", "KeyM", "KeyJ", "KeyK", "KeyH", "KeyY", "KeyT", "KeyG", "KeyV", "ArrowUp", "ArrowDown"].includes(e.code)) {
          e.preventDefault();
        }
        if (!typing) this.player.keys[e.code] = down;
        if (!down) return;
        if (e.code === "Escape" && this.wikiOpen) {
          e.preventDefault();
          this.closeWiki();
          return;
        }
        if (typing) return;
        if (e.code === "KeyH") {
          this.toggleWiki();
          return;
        }
        if (this.wikiOpen) {
          if (e.code === "ArrowUp" || e.code === "ArrowDown") {
            const body = this.wikiEl.querySelector(".wiki-body");
            if (body) body.scrollTop += e.code === "ArrowDown" ? 48 : -48;
          }
          return;
        }
        if (e.code === "ArrowUp") this.scrollOreHud(-1);
        if (e.code === "ArrowDown") this.scrollOreHud(1);
        if (e.code.startsWith("Digit")) {
          const n = Number(e.code.slice(5));
          if (n >= 1 && n <= 8) this.select(n - 1);
        }
        if (e.code === "KeyU") this.toggleShop();
        if (e.code === "KeyB") this.tryBuy("pick");
        if (e.code === "KeyN") this.tryBuy("fortune");
        if (e.code === "KeyM") this.tryBuy("lamp");
        if (e.code === "KeyJ") this.tryBuy("jump");
        if (e.code === "KeyK") this.tryBuy("boot");
        if (e.code === "KeyY") this.tryBuy("wealth");
        if (e.code === "KeyT") this.tryBuy("reach");
        if (e.code === "KeyG") this.tryBuy("drill");
        if (e.code === "KeyV") this.tryBuy("magnet");
        if (e.code === "KeyR") this.cyclePortalDest();
        if (e.code === "KeyE") this.tryPortal();
      };
      addEventListener("keydown", (e) => setKey(e, true));
      addEventListener("keyup", (e) => setKey(e, false));

      this.wikiBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleWiki();
      });
      document.getElementById("overlay-wiki")?.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.openWiki();
      });
      this.wikiClose?.addEventListener("click", (e) => {
        e.stopPropagation();
        this.closeWiki();
      });
      this.wikiEl?.addEventListener("click", (e) => {
        if (e.target === this.wikiEl) this.closeWiki();
      });
      this.wikiSearch?.addEventListener("input", () => this.filterWiki());
      this.wikiDim?.addEventListener("change", () => this.filterWiki());
      this.wikiSearch?.addEventListener("keydown", (e) => e.stopPropagation());
      this.wikiDim?.addEventListener("keydown", (e) => e.stopPropagation());
      this.nameInput?.addEventListener("click", (e) => e.stopPropagation());
      this.nameInput?.addEventListener("mousedown", (e) => e.stopPropagation());
      this.nameInput?.addEventListener("keydown", (e) => e.stopPropagation());
      this.nameInput?.addEventListener("keyup", (e) => e.stopPropagation());
      this.nameInput?.addEventListener("input", () => {
        this.playerName = (this.nameInput.value.trim() || "Miner").slice(0, 16);
      });
      addEventListener("wheel", (e) => {
        if (!this.locked) return;
        this.select(this.selected + (e.deltaY > 0 ? 1 : -1));
      }, { passive: true });

      addEventListener("mousedown", (e) => {
        if (!this.locked) return;
        if (e.button === this.mineButton()) {
          this.mining = true;
          this.mineProgress = 0;
          this.mineTarget = null;
        }
        if (e.button === this.placeButton()) this.place();
      });
      addEventListener("mouseup", (e) => {
        if (e.button === this.mineButton()) this.stopMining();
      });
      addEventListener("contextmenu", (e) => e.preventDefault());

      const mouseNormal = document.getElementById("mouse-normal");
      const mouseSwap = document.getElementById("mouse-swap");
      mouseNormal?.addEventListener("change", () => {
        if (mouseNormal.checked) this.setMouseMode("normal");
      });
      mouseSwap?.addEventListener("change", () => {
        if (mouseSwap.checked) this.setMouseMode("swap");
      });
      mouseNormal?.addEventListener("click", (e) => e.stopPropagation());
      mouseSwap?.addEventListener("click", (e) => e.stopPropagation());
    }

    cyclePortalDest() {
      do {
        this.portalDestIndex = (this.portalDestIndex + 1) % PORTAL_CYCLE.length;
      } while (PORTAL_CYCLE[this.portalDestIndex] === this.world.dim);
      this.refreshPortalDest();
      const dest = PORTAL_CYCLE[this.portalDestIndex];
      if (dest === SHADOWREALM && this.score < SHADOW_REALM_SCORE) {
        this.toast("Shadow Realm locked — need " + formatScore(SHADOW_REALM_SCORE) + " score", "#f88");
      } else {
        this.toast("Portal → " + DIM_SHORT[dest], "#c8a0ff");
      }
      this.blip(280, 0.06, "sine", 0.03);
    }

    unlockAudio() {
      if (!this.audio) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.audio = new AC();
      }
      if (this.audio && this.audio.state === "suspended") {
        this.audio.resume().catch(() => {});
      }
      this.startMusic();
    }

    startMusic() {
      this.setDimMusic(this.world ? this.world.dim : OVERWORLD);
    }

    setDimMusic(dim) {
      const src = dim === SHADOWREALM ? "audio/shadowrealm.mp3" : "audio/uh.mp3";
      const vol = dim === SHADOWREALM ? 0.62 : 0.4;
      if (this.music && this.musicSrc === src) {
        this.music.volume = vol;
        if (this.music.paused) this.music.play().catch(() => {});
        return;
      }
      if (this.music) {
        try { this.music.pause(); } catch (_) {}
        this.music = null;
      }
      this.musicSrc = src;
      const music = new Audio(src);
      music.loop = true;
      music.preload = "auto";
      music.volume = vol;
      this.music = music;
      music.play().catch(() => {});
    }

    playFanfare(ore) {
      const src = ore && ore.mega ? "audio/decaquitin.mp3" : "audio/decaquitin-sting.mp3";
      if (!this.fanfare || this.fanfareSrc !== src) {
        this.fanfare = new Audio(src);
        this.fanfareSrc = src;
      }
      try {
        this.fanfare.pause();
        this.fanfare.currentTime = 0;
      } catch (_) {}
      this.fanfare.volume = 1;
      this.fanfare.play().catch(() => {});
      if (this.music) {
        const prev = this.music.volume;
        this.music.volume = Math.min(prev, 0.12);
        clearTimeout(this._fanfareDuck);
        this._fanfareDuck = setTimeout(() => {
          if (this.music) this.music.volume = this.world.dim === SHADOWREALM ? 0.62 : 0.4;
        }, ore && ore.mega ? 12000 : 4000);
      }
      // Layer a massive synth hit on top
      if (this.audio) {
        const t = this.audio.currentTime;
        for (const [f, d, v] of [[80, 0.6, 0.2], [220, 0.45, 0.16], [880, 0.35, 0.12], [1760, 0.25, 0.1]]) {
          const o = this.audio.createOscillator();
          const g = this.audio.createGain();
          o.type = "sawtooth";
          o.frequency.setValueAtTime(f, t);
          o.frequency.exponentialRampToValueAtTime(f * 0.4, t + d);
          g.gain.setValueAtTime(v, t);
          g.gain.exponentialRampToValueAtTime(0.0001, t + d);
          o.connect(g);
          g.connect(this.audio.destination);
          o.start(t);
          o.stop(t + d + 0.05);
        }
      }
    }

    blip(freq, dur, type = "square", vol = 0.04) {
      if (!this.audio) return;
      const t = this.audio.currentTime;
      const o = this.audio.createOscillator();
      const g = this.audio.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.55), t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(this.audio.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    }

    target() {
      this.camera.getWorldDirection(this.look);
      return this.world.raycast(this.camera.position, this.look, this.mineReach());
    }

    toast(text, color) {
      this.pickupEl.textContent = text;
      this.pickupEl.style.color = color || "#fff";
      this.pickupEl.classList.remove("show");
      void this.pickupEl.offsetWidth;
      this.pickupEl.classList.add("show");
      this.pickupTimer = 0.9;
    }

    stopMining() {
      this.mining = false;
      this.mineProgress = 0;
      this.mineTarget = null;
      this.hideBreakOverlays();
      if (this.crackHud) this.crackHud.style.opacity = "0";
    }

    hideBreakOverlays() {
      for (const g of this.breakOverlays) g.visible = false;
    }

    showBreakStage(x, y, z, stage) {
      this.hideBreakOverlays();
      if (stage < 0 || stage >= this.breakOverlays.length) return;
      const g = this.breakOverlays[stage];
      g.position.set(x + 0.5, y + 0.5, z + 0.5);
      g.visible = true;
      if (this.crackHud) {
        this.crackHud.style.opacity = String(0.35 + stage * 0.18);
        this.crackHud.dataset.stage = String(stage);
      }
    }

    sameBlock(a, b) {
      return a && b && a.x === b.x && a.y === b.y && a.z === b.z && a.type === b.type;
    }

    updateMining(dt) {
      if (!this.mining || !this.locked) return;
      const hit = this.target();
      if (!hit) {
        this.stopMining();
        return;
      }
      if (!this.sameBlock(hit, this.mineTarget)) {
        this.mineTarget = { x: hit.x, y: hit.y, z: hit.z, type: hit.type };
        this.mineProgress = 0;
      }
      const need = Math.max(0.08, hardnessOf(hit.type));
      const speed = this.mineSpeed();
      this.mineProgress += dt * speed;
      this.mineTick += dt;
      if (this.mineTick > 0.1) {
        this.mineTick = 0;
        this.blip(80 + this.mineProgress * 35, 0.035, "sawtooth", 0.018);
      }
      const ratio = Math.min(0.999, this.mineProgress / need);
      const stage = Math.min(3, Math.floor(ratio * 4));
      this.showBreakStage(hit.x, hit.y, hit.z, stage);
      if (this.mineProgress >= need) this.finishMine(hit);
    }

    finishMine(hit) {
      // Read from world before clearing — never trust a stale raycast type
      const type = this.world.get(hit.x, hit.y, hit.z);
      this.world.set(hit.x, hit.y, hit.z, AIR);
      this.world.rebuildDirty(8);
      this.netSendBlock(hit.x, hit.y, hit.z, AIR);

      const ore = ORE_INFO[type] || ORE_INFO[Number(type)];
      if (ore) {
        let drops = 1;
        if (this.magnetLevel > 0 && Math.random() < Math.min(0.55, this.magnetLevel * 0.07)) {
          drops += 1 + Math.floor(Math.random() * this.magnetLevel);
        }
        this.counts[ore.id] = (this.counts[ore.id] || 0) + drops;
        const gained = Math.max(1, Math.floor(Number(ore.value) * drops * this.fortuneMult()));
        this.score = (Number(this.score) || 0) + gained;
        this.buildOreHud();
        this.refreshPortalDest();
        const dropNote = drops > 1 ? ` ×${drops}` : "";
        this.toast(`+${ore.name}${dropNote}  ·  +${formatScore(gained)}`, ore.color);
        if (ore.fanfare) this.playFanfare(ore);
        else this.blip(Math.min(1400, ore.pitch), 0.12, ore.shiny ? "sine" : "square", ore.shiny ? 0.08 : 0.05);
      } else {
        // Dim rock still pays a little so mining always moves score
        const rubble = DIM_ROCK_MAP[this.world.dim] === type ||
          type === ABYSS_ROCK || type === NETHER_ROCK || type === FROST_ROCK || type === CHEESE_ROCK ||
          type === BLOOM_ROCK || type === TOXIC_ROCK || type === CANDY_ROCK || type === STORM_ROCK
            ? 1
            : 0;
        if (rubble) {
          this.score = (Number(this.score) || 0) + rubble;
          this.refreshOreHud();
          this.toast(`+${NAMES[type] || "Rock"}  ·  +${rubble} score`, "#aaa");
        }
        this.blip(140, 0.07, "sawtooth", 0.03);
      }
      this.mineProgress = 0;
      this.mineTarget = null;
      this.hideBreakOverlays();
      if (this.crackHud) this.crackHud.style.opacity = "0";
    }

    place() {
      const hit = this.target();
      if (!hit) return;
      const x = hit.x + hit.nx;
      const y = hit.y + hit.ny;
      const z = hit.z + hit.nz;
      if (this.world.get(x, y, z) !== AIR) return;
      const type = HOTBAR[this.selected];
      this.world.set(x, y, z, type);
      if (!this.player.wouldFit(this.player.pos.x, this.player.pos.y, this.player.pos.z)) {
        this.world.set(x, y, z, AIR);
        this.world.rebuildDirty(8);
        return;
      }
      this.world.rebuildDirty(8);
      this.netSendBlock(x, y, z, type);
      this.blip(type === PORTAL ? 500 : type === TORCH ? 420 : 300, 0.05, "square", 0.028);
      if (type === PORTAL) this.toast("Portal — R pick world, E travel", "#c8a0ff");
    }

    insidePortal() {
      const p = this.player.pos;
      return (
        this.world.get(Math.floor(p.x), Math.floor(p.y), Math.floor(p.z)) === PORTAL ||
        this.world.get(Math.floor(p.x), Math.floor(p.y + 0.5), Math.floor(p.z)) === PORTAL ||
        this.world.get(Math.floor(p.x), Math.floor(p.y + 1), Math.floor(p.z)) === PORTAL
      );
    }

    tryPortal() {
      if (!this.insidePortal()) {
        this.toast("Stand inside a portal block", "#aaa");
        return;
      }
      this.travelDimension();
    }

    travelDimension() {
      const dest = PORTAL_CYCLE[this.portalDestIndex];
      if (dest === this.world.dim) {
        this.toast("Already here — press R for another world", "#aaa");
        return;
      }
      if (dest === SHADOWREALM && this.score < SHADOW_REALM_SCORE) {
        this.toast("Shadow Realm needs " + formatScore(SHADOW_REALM_SCORE) + " score (have " + formatScore(this.score) + ")", "#f88");
        this.blip(120, 0.1, "sawtooth", 0.04);
        return;
      }

      this.dimAnchors[this.world.dim] = this.player.pos.clone();
      if (this.world.dim === OVERWORLD) this.player.owAnchor.copy(this.player.pos);

      this.world.setDimension(dest);

      const anchor = this.dimAnchors[dest];
      if (anchor) {
        this.player.pos.copy(anchor);
      } else if (dest === OVERWORLD) {
        this.player.pos.copy(this.player.owAnchor);
        this.player.pos.y = Math.max(this.player.pos.y, this.world.surfaceY(this.player.pos.x, this.player.pos.z));
      } else {
        const sy = surfaceAt(dest, 0, 0);
        this.player.pos.set(0.5, sy + 2, 0.5);
      }
      this.player.spawn.copy(this.player.pos);
      this.player.vel.set(0, 0, 0);

      // Skip current world when picking next dest
      if (PORTAL_CYCLE[this.portalDestIndex] === dest) {
        do {
          this.portalDestIndex = (this.portalDestIndex + 1) % PORTAL_CYCLE.length;
        } while (PORTAL_CYCLE[this.portalDestIndex] === dest);
      }

      this.world.syncAround(this.player.pos.x, this.player.pos.y, this.player.pos.z, true);
      this.setDimBadge(dest);
      this.buildOreHud();
      this.refreshPortalDest();
      this.setDimMusic(dest);
      this.toast("Entered " + DIM_SHORT[dest], dest === SHADOWREALM ? "#fff" : "#c8a0ff");
      if (dest === SHADOWREALM) this.playFanfare({ mega: false });
      else this.blip(220, 0.25, "sine", 0.06);
      this.netSendState(true);
    }

    connectNet() {
      const proto = location.protocol === "https:" ? "wss:" : "ws:";
      const url = proto + "//" + location.host + "/ws";
      this.netStatus = "connecting";
      this.refreshPlayersHud();
      let ws;
      try {
        ws = new WebSocket(url);
      } catch (_) {
        this.netStatus = "offline";
        this.refreshPlayersHud();
        return;
      }
      this.netWs = ws;
      ws.addEventListener("open", () => {
        this.netStatus = "online";
        const name = (this.nameInput && this.nameInput.value.trim()) || this.playerName || "Miner";
        this.playerName = name.slice(0, 16);
        ws.send(JSON.stringify({ t: "hello", name: this.playerName }));
        this.netSendState(true);
        this.refreshPlayersHud();
      });
      ws.addEventListener("close", () => {
        this.netStatus = "offline";
        this.netWs = null;
        for (const [, r] of this.netRemotes) this.removeRemote(r.id);
        this.netRemotes.clear();
        this.refreshPlayersHud();
        clearTimeout(this._netRetry);
        this._netRetry = setTimeout(() => this.connectNet(), 2500);
      });
      ws.addEventListener("error", () => {});
      ws.addEventListener("message", (ev) => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch (_) { return; }
        this.onNetMessage(msg);
      });
      if (this.nameInput) {
        this.nameInput.addEventListener("change", () => {
          this.playerName = (this.nameInput.value.trim() || "Miner").slice(0, 16);
          if (this.netWs && this.netWs.readyState === 1) {
            this.netWs.send(JSON.stringify({ t: "hello", name: this.playerName }));
          }
          this.refreshPlayersHud();
        });
      }
    }

    onNetMessage(msg) {
      if (!msg || !msg.t) return;
      if (msg.t === "welcome") {
        this.netId = msg.you && msg.you.id;
        if (Array.isArray(msg.edits)) {
          for (const e of msg.edits) {
            this.world.rememberEdit(e.dim, e.x, e.y, e.z, e.type);
            if (e.dim === this.world.dim) this.world.applyNetEdit(e.dim, e.x, e.y, e.z, e.type);
          }
        }
        if (Array.isArray(msg.players)) {
          for (const p of msg.players) this.upsertRemote(p);
        }
        this.refreshPlayersHud();
        return;
      }
      if (msg.t === "join" && msg.player) {
        if (msg.player.id === this.netId) return;
        this.upsertRemote(msg.player);
        this.toast(msg.player.name + " joined", "#9cf");
        this.refreshPlayersHud();
        return;
      }
      if (msg.t === "leave") {
        this.removeRemote(msg.id);
        this.refreshPlayersHud();
        return;
      }
      if (msg.t === "state" && msg.player) {
        if (msg.player.id === this.netId) return;
        this.upsertRemote(msg.player);
        return;
      }
      if (msg.t === "block") {
        this.world.applyNetEdit(msg.dim, msg.x, msg.y, msg.z, msg.type);
        return;
      }
      if (msg.t === "chat") {
        this.toast((msg.name || "?") + ": " + msg.text, "#cde");
      }
    }

    netSend(obj) {
      if (!this.netWs || this.netWs.readyState !== 1) return;
      try { this.netWs.send(JSON.stringify(obj)); } catch (_) {}
    }

    netSendState(force) {
      const p = this.player.pos;
      this.netSend({
        t: "state",
        x: p.x, y: p.y, z: p.z,
        yaw: this.player.yaw,
        pitch: this.player.pitch,
        dim: this.world.dim,
        score: this.score,
        force: !!force,
      });
    }

    netSendBlock(x, y, z, type) {
      this.world.rememberEdit(this.world.dim, x, y, z, type);
      this.netSend({ t: "block", dim: this.world.dim, x, y, z, type });
    }

    makeRemoteMesh(color) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshLambertMaterial({ color: color || 0x66ccff });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.1, 0.35), bodyMat);
      body.position.y = 0.7;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), bodyMat);
      head.position.y = 1.45;
      g.add(body, head);
      // nametag canvas
      const cv = document.createElement("canvas");
      cv.width = 128;
      cv.height = 32;
      const tex = new THREE.CanvasTexture(cv);
      tex.magFilter = THREE.NearestFilter;
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(1.2, 0.3),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
      );
      label.position.y = 1.85;
      g.add(label);
      g.userData.labelTex = tex;
      g.userData.labelCv = cv;
      g.userData.bodyMat = bodyMat;
      return g;
    }

    setRemoteLabel(mesh, name) {
      const cv = mesh.userData.labelCv;
      const ctx = cv.getContext("2d");
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 16px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(name || "?").slice(0, 16), cv.width / 2, cv.height / 2);
      mesh.userData.labelTex.needsUpdate = true;
    }

    upsertRemote(p) {
      if (!p || p.id == null || p.id === this.netId) return;
      let r = this.netRemotes.get(p.id);
      if (!r) {
        const mesh = this.makeRemoteMesh(p.color || 0x66ccff);
        this.scene.add(mesh);
        r = { id: p.id, mesh, target: new THREE.Vector3(), yaw: 0, dim: p.dim || OVERWORLD, name: p.name, score: 0 };
        this.netRemotes.set(p.id, r);
      }
      if (p.name) { r.name = p.name; this.setRemoteLabel(r.mesh, p.name); }
      if (p.color && r.mesh.userData.bodyMat) r.mesh.userData.bodyMat.color.setHex(p.color);
      if (Number.isFinite(p.x)) r.target.set(p.x, p.y, p.z);
      if (Number.isFinite(p.yaw)) r.yaw = p.yaw;
      if (p.dim) r.dim = p.dim;
      if (Number.isFinite(p.score)) r.score = p.score;
      r.mesh.visible = r.dim === this.world.dim;
      if (!r.mesh.position.lengthSq()) r.mesh.position.copy(r.target);
      this.refreshPlayersHud();
    }

    removeRemote(id) {
      const r = this.netRemotes.get(id);
      if (!r) return;
      this.scene.remove(r.mesh);
      this.netRemotes.delete(id);
    }

    updateRemotes(dt) {
      for (const [, r] of this.netRemotes) {
        r.mesh.visible = r.dim === this.world.dim;
        if (!r.mesh.visible) continue;
        r.mesh.position.lerp(r.target, Math.min(1, dt * 12));
        r.mesh.rotation.y = r.yaw;
        // billboard nametag
        const label = r.mesh.children[2];
        if (label) label.quaternion.copy(this.camera.quaternion);
      }
    }

    refreshPlayersHud() {
      if (!this.playersEl) return;
      const rows = [];
      const st =
        this.netStatus === "online" ? "● online" :
        this.netStatus === "connecting" ? "○ connecting…" : "○ offline";
      rows.push(`<div class="plist-head">Multiplayer <span>${st}</span></div>`);
      rows.push(`<div class="plist-row you"><b>${this.playerName || "You"}</b> · ${DIM_SHORT[this.world.dim] || this.world.dim} · ${formatScore(this.score)}</div>`);
      for (const [, r] of this.netRemotes) {
        rows.push(
          `<div class="plist-row"><b>${r.name || "Miner"}</b> · ${DIM_SHORT[r.dim] || r.dim} · ${formatScore(r.score || 0)}</div>`
        );
      }
      this.playersEl.innerHTML = rows.join("");
    }

    updateHighlight() {
      const hit = this.target();
      if (!hit) {
        this.highlight.visible = false;
        return;
      }
      this.highlight.visible = true;
      this.highlight.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
    }

    updateAtmosphere() {
      const dim = this.world.dim;
      let sky, cave, sunBase, hemiBase, lampExtra;
      if (dim === ABYSS) {
        sky = this.skyAbyss; cave = this.caveAbyss;
        sunBase = 0.25; hemiBase = 0.35; lampExtra = 0.8;
      } else if (dim === NETHER) {
        sky = this.skyNether; cave = this.caveNether;
        sunBase = 0.45; hemiBase = 0.5; lampExtra = 0.6;
      } else if (dim === FROST) {
        sky = this.skyFrost; cave = this.caveFrost;
        sunBase = 0.7; hemiBase = 0.7; lampExtra = 0.5;
      } else if (dim === CHEESE) {
        sky = this.skyCheese; cave = this.caveCheese;
        sunBase = 0.85; hemiBase = 0.75; lampExtra = 0.4;
      } else if (dim === BLOOM) {
        sky = this.skyBloom; cave = this.caveBloom;
        sunBase = 0.7; hemiBase = 0.75; lampExtra = 0.35;
      } else if (dim === TOXIC) {
        sky = this.skyToxic; cave = this.caveToxic;
        sunBase = 0.45; hemiBase = 0.5; lampExtra = 0.55;
      } else if (dim === CANDY) {
        sky = this.skyCandy; cave = this.caveCandy;
        sunBase = 0.95; hemiBase = 0.8; lampExtra = 0.2;
      } else if (dim === STORM) {
        sky = this.skyStorm; cave = this.caveStorm;
        sunBase = 0.4; hemiBase = 0.55; lampExtra = 0.7;
      } else if (dim === CRYSTAL) {
        sky = this.skyCrystal; cave = this.caveCrystal;
        sunBase = 0.9; hemiBase = 0.8; lampExtra = 0.5;
      } else if (dim === SHADOW) {
        sky = this.skyShadow; cave = this.caveShadow;
        sunBase = 0.15; hemiBase = 0.25; lampExtra = 1.0;
      } else if (dim === OCEAN) {
        sky = this.skyOcean; cave = this.caveOcean;
        sunBase = 0.5; hemiBase = 0.6; lampExtra = 0.6;
      } else if (dim === NEON) {
        sky = this.skyNeon; cave = this.caveNeon;
        sunBase = 0.3; hemiBase = 0.4; lampExtra = 1.2;
      } else if (dim === ANCIENT) {
        sky = this.skyAncient; cave = this.caveAncient;
        sunBase = 0.7; hemiBase = 0.65; lampExtra = 0.4;
      } else if (dim === DREAM) {
        sky = this.skyDream; cave = this.caveDream;
        sunBase = 0.6; hemiBase = 0.7; lampExtra = 0.7;
      } else if (dim === MIRAGE) {
        sky = this.skyMirage; cave = this.caveMirage;
        sunBase = 1.0; hemiBase = 0.75; lampExtra = 0.25;
      } else if (dim === HONEY) {
        sky = this.skyHoney; cave = this.caveHoney;
        sunBase = 0.9; hemiBase = 0.75; lampExtra = 0.3;
      } else if (dim === VOLCANO) {
        sky = this.skyVolcano; cave = this.caveVolcano;
        sunBase = 0.35; hemiBase = 0.45; lampExtra = 0.9;
      } else if (dim === FUNGI) {
        sky = this.skyFungi; cave = this.caveFungi;
        sunBase = 0.45; hemiBase = 0.55; lampExtra = 0.6;
      } else if (dim === AURORA) {
        sky = this.skyAurora; cave = this.caveAurora;
        sunBase = 0.55; hemiBase = 0.7; lampExtra = 0.8;
      } else if (dim === GEAR) {
        sky = this.skyGear; cave = this.caveGear;
        sunBase = 0.65; hemiBase = 0.6; lampExtra = 0.45;
      } else if (dim === GLITCH) {
        sky = this.skyGlitch; cave = this.caveGlitch;
        sunBase = 0.4; hemiBase = 0.5; lampExtra = 1.1;
      } else if (dim === RIFT) {
        sky = this.skyRift; cave = this.caveRift;
        sunBase = 0.25; hemiBase = 0.35; lampExtra = 1.0;
      } else if (dim === SHADOWREALM) {
        sky = this.skyShadowRealm; cave = this.caveShadowRealm;
        sunBase = 0.08; hemiBase = 0.18; lampExtra = 1.6;
      } else {
        sky = this.skyOw; cave = this.caveOw;
        sunBase = 1.05; hemiBase = 0.85; lampExtra = 0;
      }
      const surface = surfaceAt(dim, this.player.pos.x, this.player.pos.z);
      const depth = Math.max(0, surface - this.player.pos.y);
      const t = Math.max(0, Math.min(1, depth / 40));
      const caveBlend = dim === ABYSS ? 0.55 + t * 0.4 : t;
      this.fogColor.copy(sky).lerp(cave, caveBlend);
      this.scene.background.copy(this.fogColor);
      this.scene.fog.color.copy(this.fogColor);
      this.scene.fog.near = 10 + (1 - t) * 10;
      this.scene.fog.far = 36 + (1 - t) * 20;
      this.sun.intensity = dim === OVERWORLD ? sunBase * (1 - t * 0.92) : sunBase;
      this.hemi.intensity = dim === OVERWORLD ? hemiBase * (1 - t * 0.75) : hemiBase;
      const lampBoost = this.lampLevel * 0.55;
      this.lamp.intensity = 0.4 + t * 2.2 + lampExtra + lampBoost;
      this.lamp.distance = 12 + t * 14 + this.lampLevel * 4;
      this.lamp.color.setHex(
        dim === NETHER ? 0xffa060 :
        dim === FROST ? 0xc8e8ff :
        dim === CHEESE ? 0xffe090 :
        dim === ABYSS ? 0xd0a0ff :
        dim === BLOOM ? 0xa0e080 :
        dim === TOXIC ? 0xc0ff40 :
        dim === CANDY ? 0xff90d0 :
        dim === STORM ? 0xa0c0ff :
        dim === CRYSTAL ? 0xe0f0ff :
        dim === SHADOW ? 0xa060ff :
        dim === OCEAN ? 0x40c0ff :
        dim === NEON ? 0xff40ff :
        dim === ANCIENT ? 0xe0c060 :
        dim === DREAM ? 0xe0a0ff :
        dim === MIRAGE ? 0xffd060 :
        dim === HONEY ? 0xffc040 :
        dim === VOLCANO ? 0xff6020 :
        dim === FUNGI ? 0xc080e0 :
        dim === AURORA ? 0x60ffe0 :
        dim === GEAR ? 0xe0c060 :
        dim === GLITCH ? 0x40ff80 :
        dim === RIFT ? 0xa060ff :
        dim === SHADOWREALM ? 0xff80ff :
        0xffd8a0
      );
    }

    loop() {
      const dt = Math.min(0.05, this.clock.getDelta());
      if (this.locked) this.player.update(dt);
      else {
        this.camera.position.set(this.player.pos.x, this.player.pos.y + EYE, this.player.pos.z);
        this.camera.rotation.order = "YXZ";
        this.camera.rotation.y = this.player.yaw;
        this.camera.rotation.x = this.player.pitch;
      }
      this.world.syncAround(this.player.pos.x, this.player.pos.y, this.player.pos.z, false);
      this.updateAtmosphere();
      this.updateHighlight();
      this.updateMining(dt);
      this.updateRemotes(dt);
      this.netSendAcc += dt;
      if (this.netSendAcc > 0.05) {
        this.netSendAcc = 0;
        if (this.locked) this.netSendState(false);
      }
      if (this.pickupTimer > 0) {
        this.pickupTimer -= dt;
        if (this.pickupTimer <= 0) this.pickupEl.classList.remove("show");
      }

      const p = this.player.pos;
      const surface = surfaceAt(this.world.dim, p.x, p.z);
      const depth = Math.max(0, Math.floor(surface - p.y));
      const looking = this.target();
      const speed = this.mineSpeed();
      let tip = `Score <b style="color:#ffe08a">${formatScore(this.score)}</b>`;
      tip += `<br>Depth ${depth} · ${layerName(this.world.dim, depth)}`;
      tip += `<br>Pick ${this.pickLevel} · Fort ${this.fortuneLevel} · Lamp ${this.lampLevel} · Jump ${this.jumpLevel} · Boots ${this.bootLevel}`;
      tip += `<br>Wealth ${this.wealthLevel} · Reach ${this.reachLevel} · Drill ${this.drillLevel} · Magnet ${this.magnetLevel}`;
      if (looking) {
        const hard = hardnessOf(looking.type);
        const secs = (hard / speed).toFixed(1);
        const ore = ORE_INFO[looking.type];
        const worth = ore ? ` · +${formatScore(Math.floor(ore.value * this.fortuneMult()))}` : "";
        tip += `<br>${NAMES[looking.type] || "?"} · ${secs}s${worth}`;
        if (this.mining && this.mineTarget) {
          tip += ` · ${Math.min(100, Math.floor((this.mineProgress / hard) * 100))}%`;
        }
      }
      this.statsEl.innerHTML = `${Math.floor(p.x)} ${Math.floor(p.y)} ${Math.floor(p.z)}<br>${tip}`;
      this.renderer.render(this.scene, this.camera);
      requestAnimationFrame(() => this.loop());
    }
  }

  makeAtlas()
    .then((atlas) => new Game(atlas))
    .catch((err) => {
      document.body.innerHTML = `<pre style="color:#fff;padding:2rem">Failed to load:\n${err.message}</pre>`;
      console.error(err);
    });
})();
