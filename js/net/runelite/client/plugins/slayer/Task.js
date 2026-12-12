import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Preconditions } from '../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Task {
  static ABERRANT_SPECTRES = Object.assign(new Task(), { __enumName: "ABERRANT_SPECTRES" });
  static ABYSSAL_DEMONS = Object.assign(new Task(), { __enumName: "ABYSSAL_DEMONS" });
  static ABYSSAL_SIRE = Object.assign(new Task(), { __enumName: "ABYSSAL_SIRE" });
  static ALCHEMICAL_HYDRA = Object.assign(new Task(), { __enumName: "ALCHEMICAL_HYDRA" });
  static ANKOU = Object.assign(new Task(), { __enumName: "ANKOU" });
  static AQUANITES = Object.assign(new Task(), { __enumName: "AQUANITES" });
  static ARAXXOR = Object.assign(new Task(), { __enumName: "ARAXXOR" });
  static ARAXYTES = Object.assign(new Task(), { __enumName: "ARAXYTES" });
  static AVIANSIES = Object.assign(new Task(), { __enumName: "AVIANSIES" });
  static BANDITS = Object.assign(new Task(), { __enumName: "BANDITS" });
  static BANSHEES = Object.assign(new Task(), { __enumName: "BANSHEES" });
  static BARROWS_BROTHERS = Object.assign(new Task(), { __enumName: "BARROWS_BROTHERS" });
  static BASILISKS = Object.assign(new Task(), { __enumName: "BASILISKS" });
  static BATS = Object.assign(new Task(), { __enumName: "BATS" });
  static BEARS = Object.assign(new Task(), { __enumName: "BEARS" });
  static BIRDS = Object.assign(new Task(), { __enumName: "BIRDS" });
  static BLACK_DEMONS = Object.assign(new Task(), { __enumName: "BLACK_DEMONS" });
  static BLACK_DRAGONS = Object.assign(new Task(), { __enumName: "BLACK_DRAGONS" });
  static BLACK_KNIGHTS = Object.assign(new Task(), { __enumName: "BLACK_KNIGHTS" });
  static BLOODVELD = Object.assign(new Task(), { __enumName: "BLOODVELD" });
  static BLUE_DRAGONS = Object.assign(new Task(), { __enumName: "BLUE_DRAGONS" });
  static BRINE_RATS = Object.assign(new Task(), { __enumName: "BRINE_RATS" });
  static CALLISTO = Object.assign(new Task(), { __enumName: "CALLISTO" });
  static CATABLEPON = Object.assign(new Task(), { __enumName: "CATABLEPON" });
  static CAVE_BUGS = Object.assign(new Task(), { __enumName: "CAVE_BUGS" });
  static CAVE_CRAWLERS = Object.assign(new Task(), { __enumName: "CAVE_CRAWLERS" });
  static CAVE_HORRORS = Object.assign(new Task(), { __enumName: "CAVE_HORRORS" });
  static CAVE_KRAKEN = Object.assign(new Task(), { __enumName: "CAVE_KRAKEN" });
  static CAVE_SLIMES = Object.assign(new Task(), { __enumName: "CAVE_SLIMES" });
  static CERBERUS = Object.assign(new Task(), { __enumName: "CERBERUS" });
  static CHAOS_DRUIDS = Object.assign(new Task(), { __enumName: "CHAOS_DRUIDS" });
  static CHAOS_ELEMENTAL = Object.assign(new Task(), { __enumName: "CHAOS_ELEMENTAL" });
  static CHAOS_FANATIC = Object.assign(new Task(), { __enumName: "CHAOS_FANATIC" });
  static COCKATRICE = Object.assign(new Task(), { __enumName: "COCKATRICE" });
  static COWS = Object.assign(new Task(), { __enumName: "COWS" });
  static CRABS = Object.assign(new Task(), { __enumName: "CRABS" });
  static CRAWLING_HANDS = Object.assign(new Task(), { __enumName: "CRAWLING_HANDS" });
  static CRAZY_ARCHAEOLOGIST = Object.assign(new Task(), { __enumName: "CRAZY_ARCHAEOLOGIST" });
  static CROCODILES = Object.assign(new Task(), { __enumName: "CROCODILES" });
  static CUSTODIAN_STALKERS = Object.assign(new Task(), { __enumName: "CUSTODIAN_STALKERS" });
  static DAGANNOTH = Object.assign(new Task(), { __enumName: "DAGANNOTH" });
  static DAGANNOTH_KINGS = Object.assign(new Task(), { __enumName: "DAGANNOTH_KINGS" });
  static DARK_BEASTS = Object.assign(new Task(), { __enumName: "DARK_BEASTS" });
  static DARK_WARRIORS = Object.assign(new Task(), { __enumName: "DARK_WARRIORS" });
  static DERANGED_ARCHAEOLOGIST = Object.assign(new Task(), { __enumName: "DERANGED_ARCHAEOLOGIST" });
  static DOGS = Object.assign(new Task(), { __enumName: "DOGS" });
  static DRAKES = Object.assign(new Task(), { __enumName: "DRAKES" });
  static DUKE_SUCELLUS = Object.assign(new Task(), { __enumName: "DUKE_SUCELLUS" });
  static DUST_DEVILS = Object.assign(new Task(), { __enumName: "DUST_DEVILS" });
  static DWARVES = Object.assign(new Task(), { __enumName: "DWARVES" });
  static EARTH_WARRIORS = Object.assign(new Task(), { __enumName: "EARTH_WARRIORS" });
  static ELVES = Object.assign(new Task(), { __enumName: "ELVES" });
  static ENTS = Object.assign(new Task(), { __enumName: "ENTS" });
  static FEVER_SPIDERS = Object.assign(new Task(), { __enumName: "FEVER_SPIDERS" });
  static FIRE_GIANTS = Object.assign(new Task(), { __enumName: "FIRE_GIANTS" });
  static FLESH_CRAWLERS = Object.assign(new Task(), { __enumName: "FLESH_CRAWLERS" });
  static FOSSIL_ISLAND_WYVERNS = Object.assign(new Task(), { __enumName: "FOSSIL_ISLAND_WYVERNS" });
  static FROST_DRAGONS = Object.assign(new Task(), { __enumName: "FROST_DRAGONS" });
  static GARGOYLES = Object.assign(new Task(), { __enumName: "GARGOYLES" });
  static GENERAL_GRAARDOR = Object.assign(new Task(), { __enumName: "GENERAL_GRAARDOR" });
  static GHOSTS = Object.assign(new Task(), { __enumName: "GHOSTS" });
  static GHOULS = Object.assign(new Task(), { __enumName: "GHOULS" });
  static GIANT_MOLE = Object.assign(new Task(), { __enumName: "GIANT_MOLE" });
  static GOBLINS = Object.assign(new Task(), { __enumName: "GOBLINS" });
  static GREATER_DEMONS = Object.assign(new Task(), { __enumName: "GREATER_DEMONS" });
  static GREEN_DRAGONS = Object.assign(new Task(), { __enumName: "GREEN_DRAGONS" });
  static GROTESQUE_GUARDIANS = Object.assign(new Task(), { __enumName: "GROTESQUE_GUARDIANS" });
  static GRYPHONS = Object.assign(new Task(), { __enumName: "GRYPHONS" });
  static HARPIE_BUG_SWARMS = Object.assign(new Task(), { __enumName: "HARPIE_BUG_SWARMS" });
  static HELLHOUNDS = Object.assign(new Task(), { __enumName: "HELLHOUNDS" });
  static HILL_GIANTS = Object.assign(new Task(), { __enumName: "HILL_GIANTS" });
  static HOBGOBLINS = Object.assign(new Task(), { __enumName: "HOBGOBLINS" });
  static HYDRAS = Object.assign(new Task(), { __enumName: "HYDRAS" });
  static ICEFIENDS = Object.assign(new Task(), { __enumName: "ICEFIENDS" });
  static ICE_GIANTS = Object.assign(new Task(), { __enumName: "ICE_GIANTS" });
  static ICE_WARRIORS = Object.assign(new Task(), { __enumName: "ICE_WARRIORS" });
  static INFERNAL_MAGES = Object.assign(new Task(), { __enumName: "INFERNAL_MAGES" });
  static JAD = Object.assign(new Task(), { __enumName: "JAD" });
  static JELLIES = Object.assign(new Task(), { __enumName: "JELLIES" });
  static JUNGLE_HORROR = Object.assign(new Task(), { __enumName: "JUNGLE_HORROR" });
  static KALPHITE = Object.assign(new Task(), { __enumName: "KALPHITE" });
  static KALPHITE_QUEEN = Object.assign(new Task(), { __enumName: "KALPHITE_QUEEN" });
  static KILLERWATTS = Object.assign(new Task(), { __enumName: "KILLERWATTS" });
  static KING_BLACK_DRAGON = Object.assign(new Task(), { __enumName: "KING_BLACK_DRAGON" });
  static KRAKEN = Object.assign(new Task(), { __enumName: "KRAKEN" });
  static KREEARRA = Object.assign(new Task(), { __enumName: "KREEARRA" });
  static KRIL_TSUTSAROTH = Object.assign(new Task(), { __enumName: "KRIL_TSUTSAROTH" });
  static KURASK = Object.assign(new Task(), { __enumName: "KURASK" });
  static LAVA_DRAGONS = Object.assign(new Task(), { __enumName: "LAVA_DRAGONS" });
  static LESSER_DEMONS = Object.assign(new Task(), { __enumName: "LESSER_DEMONS" });
  static LESSER_NAGUA = Object.assign(new Task(), { __enumName: "LESSER_NAGUA" });
  static LIZARDMEN = Object.assign(new Task(), { __enumName: "LIZARDMEN" });
  static LIZARDS = Object.assign(new Task(), { __enumName: "LIZARDS" });
  static MAGGOT_KING = Object.assign(new Task(), { __enumName: "MAGGOT_KING" });
  static MAGIC_AXES = Object.assign(new Task(), { __enumName: "MAGIC_AXES" });
  static MAMMOTHS = Object.assign(new Task(), { __enumName: "MAMMOTHS" });
  static METAL_DRAGONS = Object.assign(new Task(), { __enumName: "METAL_DRAGONS" });
  static MINOTAURS = Object.assign(new Task(), { __enumName: "MINOTAURS" });
  static MOGRES = Object.assign(new Task(), { __enumName: "MOGRES" });
  static MOLANISKS = Object.assign(new Task(), { __enumName: "MOLANISKS" });
  static MONKEYS = Object.assign(new Task(), { __enumName: "MONKEYS" });
  static MOSS_GIANTS = Object.assign(new Task(), { __enumName: "MOSS_GIANTS" });
  static MUTATED_ZYGOMITES = Object.assign(new Task(), { __enumName: "MUTATED_ZYGOMITES" });
  static NECHRYAEL = Object.assign(new Task(), { __enumName: "NECHRYAEL" });
  static OGRES = Object.assign(new Task(), { __enumName: "OGRES" });
  static OTHERWORLDLY_BEING = Object.assign(new Task(), { __enumName: "OTHERWORLDLY_BEING" });
  static PHANTOM_MUSPAH = Object.assign(new Task(), { __enumName: "PHANTOM_MUSPAH" });
  static PIRATES = Object.assign(new Task(), { __enumName: "PIRATES" });
  static PYREFIENDS = Object.assign(new Task(), { __enumName: "PYREFIENDS" });
  static RATS = Object.assign(new Task(), { __enumName: "RATS" });
  static RED_DRAGONS = Object.assign(new Task(), { __enumName: "RED_DRAGONS" });
  static REVENANTS = Object.assign(new Task(), { __enumName: "REVENANTS" });
  static ROCKSLUGS = Object.assign(new Task(), { __enumName: "ROCKSLUGS" });
  static ROGUES = Object.assign(new Task(), { __enumName: "ROGUES" });
  static SARACHNIS = Object.assign(new Task(), { __enumName: "SARACHNIS" });
  static SCABARITES = Object.assign(new Task(), { __enumName: "SCABARITES" });
  static SCORPIA = Object.assign(new Task(), { __enumName: "SCORPIA" });
  static SCORPIONS = Object.assign(new Task(), { __enumName: "SCORPIONS" });
  static SEA_SNAKES = Object.assign(new Task(), { __enumName: "SEA_SNAKES" });
  static SHADES = Object.assign(new Task(), { __enumName: "SHADES" });
  static SHADOW_WARRIORS = Object.assign(new Task(), { __enumName: "SHADOW_WARRIORS" });
  static SHELLBANE_GRYPHON = Object.assign(new Task(), { __enumName: "SHELLBANE_GRYPHON" });
  static SKELETAL_WYVERNS = Object.assign(new Task(), { __enumName: "SKELETAL_WYVERNS" });
  static SKELETONS = Object.assign(new Task(), { __enumName: "SKELETONS" });
  static SMOKE_DEVILS = Object.assign(new Task(), { __enumName: "SMOKE_DEVILS" });
  static SOURHOGS = Object.assign(new Task(), { __enumName: "SOURHOGS" });
  static SPIDERS = Object.assign(new Task(), { __enumName: "SPIDERS" });
  static SPIRITUAL_CREATURES = Object.assign(new Task(), { __enumName: "SPIRITUAL_CREATURES" });
  static SUQAHS = Object.assign(new Task(), { __enumName: "SUQAHS" });
  static TERROR_DOGS = Object.assign(new Task(), { __enumName: "TERROR_DOGS" });
  static THE_LEVIATHAN = Object.assign(new Task(), { __enumName: "THE_LEVIATHAN" });
  static THE_WHISPERER = Object.assign(new Task(), { __enumName: "THE_WHISPERER" });
  static THERMONUCLEAR_SMOKE_DEVIL = Object.assign(new Task(), { __enumName: "THERMONUCLEAR_SMOKE_DEVIL" });
  static TROLLS = Object.assign(new Task(), { __enumName: "TROLLS" });
  static TUROTH = Object.assign(new Task(), { __enumName: "TUROTH" });
  static TZHAAR = Object.assign(new Task(), { __enumName: "TZHAAR" });
  static VAMPYRES = Object.assign(new Task(), { __enumName: "VAMPYRES" });
  static VARDORVIS = Object.assign(new Task(), { __enumName: "VARDORVIS" });
  static VENATORS = Object.assign(new Task(), { __enumName: "VENATORS" });
  static VENENATIS = Object.assign(new Task(), { __enumName: "VENENATIS" });
  static VETION = Object.assign(new Task(), { __enumName: "VETION" });
  static VORKATH = Object.assign(new Task(), { __enumName: "VORKATH" });
  static WALL_BEASTS = Object.assign(new Task(), { __enumName: "WALL_BEASTS" });
  static WARPED_CREATURES = Object.assign(new Task(), { __enumName: "WARPED_CREATURES" });
  static WATERFIENDS = Object.assign(new Task(), { __enumName: "WATERFIENDS" });
  static WEREWOLVES = Object.assign(new Task(), { __enumName: "WEREWOLVES" });
  static WOLVES = Object.assign(new Task(), { __enumName: "WOLVES" });
  static WYRMS = Object.assign(new Task(), { __enumName: "WYRMS" });
  static ZILYANA = Object.assign(new Task(), { __enumName: "ZILYANA" });
  static ZOMBIES = Object.assign(new Task(), { __enumName: "ZOMBIES" });
  static ZUK = Object.assign(new Task(), { __enumName: "ZUK" });
  static ZULRAH = Object.assign(new Task(), { __enumName: "ZULRAH" });
  name() { return this.__enumName; }
  static values() { return [Task.ABERRANT_SPECTRES, Task.ABYSSAL_DEMONS, Task.ABYSSAL_SIRE, Task.ALCHEMICAL_HYDRA, Task.ANKOU, Task.AQUANITES, Task.ARAXXOR, Task.ARAXYTES, Task.AVIANSIES, Task.BANDITS, Task.BANSHEES, Task.BARROWS_BROTHERS, Task.BASILISKS, Task.BATS, Task.BEARS, Task.BIRDS, Task.BLACK_DEMONS, Task.BLACK_DRAGONS, Task.BLACK_KNIGHTS, Task.BLOODVELD, Task.BLUE_DRAGONS, Task.BRINE_RATS, Task.CALLISTO, Task.CATABLEPON, Task.CAVE_BUGS, Task.CAVE_CRAWLERS, Task.CAVE_HORRORS, Task.CAVE_KRAKEN, Task.CAVE_SLIMES, Task.CERBERUS, Task.CHAOS_DRUIDS, Task.CHAOS_ELEMENTAL, Task.CHAOS_FANATIC, Task.COCKATRICE, Task.COWS, Task.CRABS, Task.CRAWLING_HANDS, Task.CRAZY_ARCHAEOLOGIST, Task.CROCODILES, Task.CUSTODIAN_STALKERS, Task.DAGANNOTH, Task.DAGANNOTH_KINGS, Task.DARK_BEASTS, Task.DARK_WARRIORS, Task.DERANGED_ARCHAEOLOGIST, Task.DOGS, Task.DRAKES, Task.DUKE_SUCELLUS, Task.DUST_DEVILS, Task.DWARVES, Task.EARTH_WARRIORS, Task.ELVES, Task.ENTS, Task.FEVER_SPIDERS, Task.FIRE_GIANTS, Task.FLESH_CRAWLERS, Task.FOSSIL_ISLAND_WYVERNS, Task.FROST_DRAGONS, Task.GARGOYLES, Task.GENERAL_GRAARDOR, Task.GHOSTS, Task.GHOULS, Task.GIANT_MOLE, Task.GOBLINS, Task.GREATER_DEMONS, Task.GREEN_DRAGONS, Task.GROTESQUE_GUARDIANS, Task.GRYPHONS, Task.HARPIE_BUG_SWARMS, Task.HELLHOUNDS, Task.HILL_GIANTS, Task.HOBGOBLINS, Task.HYDRAS, Task.ICEFIENDS, Task.ICE_GIANTS, Task.ICE_WARRIORS, Task.INFERNAL_MAGES, Task.JAD, Task.JELLIES, Task.JUNGLE_HORROR, Task.KALPHITE, Task.KALPHITE_QUEEN, Task.KILLERWATTS, Task.KING_BLACK_DRAGON, Task.KRAKEN, Task.KREEARRA, Task.KRIL_TSUTSAROTH, Task.KURASK, Task.LAVA_DRAGONS, Task.LESSER_DEMONS, Task.LESSER_NAGUA, Task.LIZARDMEN, Task.LIZARDS, Task.MAGGOT_KING, Task.MAGIC_AXES, Task.MAMMOTHS, Task.METAL_DRAGONS, Task.MINOTAURS, Task.MOGRES, Task.MOLANISKS, Task.MONKEYS, Task.MOSS_GIANTS, Task.MUTATED_ZYGOMITES, Task.NECHRYAEL, Task.OGRES, Task.OTHERWORLDLY_BEING, Task.PHANTOM_MUSPAH, Task.PIRATES, Task.PYREFIENDS, Task.RATS, Task.RED_DRAGONS, Task.REVENANTS, Task.ROCKSLUGS, Task.ROGUES, Task.SARACHNIS, Task.SCABARITES, Task.SCORPIA, Task.SCORPIONS, Task.SEA_SNAKES, Task.SHADES, Task.SHADOW_WARRIORS, Task.SHELLBANE_GRYPHON, Task.SKELETAL_WYVERNS, Task.SKELETONS, Task.SMOKE_DEVILS, Task.SOURHOGS, Task.SPIDERS, Task.SPIRITUAL_CREATURES, Task.SUQAHS, Task.TERROR_DOGS, Task.THE_LEVIATHAN, Task.THE_WHISPERER, Task.THERMONUCLEAR_SMOKE_DEVIL, Task.TROLLS, Task.TUROTH, Task.TZHAAR, Task.VAMPYRES, Task.VARDORVIS, Task.VENATORS, Task.VENENATIS, Task.VETION, Task.VORKATH, Task.WALL_BEASTS, Task.WARPED_CREATURES, Task.WATERFIENDS, Task.WEREWOLVES, Task.WOLVES, Task.WYRMS, Task.ZILYANA, Task.ZOMBIES, Task.ZUK, Task.ZULRAH]; }

  static tasks;
  name;
  itemSpriteId = 0;
  targetNames;
  weaknessThreshold = 0;
  weaknessItem = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getItemSpriteId() {
    return this.itemSpriteId;
  }

  setItemSpriteId(v) {
    this.itemSpriteId = v;
  }

  getTargetNames() {
    return this.targetNames;
  }

  setTargetNames(v) {
    this.targetNames = v;
  }

  getWeaknessThreshold() {
    return this.weaknessThreshold;
  }

  setWeaknessThreshold(v) {
    this.weaknessThreshold = v;
  }

  getWeaknessItem() {
    return this.weaknessItem;
  }

  setWeaknessItem(v) {
    this.weaknessItem = v;
  }

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "String", ctor: () => String }],
    5: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(name, itemSpriteId, targetNames) {
    Preconditions.checkArgument((itemSpriteId >= 0));
    (this.name = name);
    (this.itemSpriteId = itemSpriteId);
    (this.weaknessThreshold = (-1));
    (this.weaknessItem = (-1));
    (this.targetNames = targetNames);
  }

  __ctor1(name, itemSpriteId, weaknessThreshold, weaknessItem, targetNames) {
    Preconditions.checkArgument((itemSpriteId >= 0));
    (this.name = name);
    (this.itemSpriteId = itemSpriteId);
    (this.weaknessThreshold = weaknessThreshold);
    (this.weaknessItem = weaknessItem);
    (this.targetNames = targetNames);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Task.__clinitDone) return;
    Task.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const task of values())
    {
      builder.put(task.getName().toLowerCase(), task);
    }
    (Task.tasks = builder.build());
  }

  static getTask(taskName) {
    Task.__clinit();
    return Task.tasks.get_(taskName.toLowerCase());
  }

}

