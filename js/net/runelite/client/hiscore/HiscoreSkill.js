import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { HiscoreSkillType } from './HiscoreSkillType.js';

export class HiscoreSkill {
  static OVERALL = Object.assign(new HiscoreSkill(), { __enumName: "OVERALL" });
  static ATTACK = Object.assign(new HiscoreSkill(), { __enumName: "ATTACK" });
  static DEFENCE = Object.assign(new HiscoreSkill(), { __enumName: "DEFENCE" });
  static STRENGTH = Object.assign(new HiscoreSkill(), { __enumName: "STRENGTH" });
  static HITPOINTS = Object.assign(new HiscoreSkill(), { __enumName: "HITPOINTS" });
  static RANGED = Object.assign(new HiscoreSkill(), { __enumName: "RANGED" });
  static PRAYER = Object.assign(new HiscoreSkill(), { __enumName: "PRAYER" });
  static MAGIC = Object.assign(new HiscoreSkill(), { __enumName: "MAGIC" });
  static COOKING = Object.assign(new HiscoreSkill(), { __enumName: "COOKING" });
  static WOODCUTTING = Object.assign(new HiscoreSkill(), { __enumName: "WOODCUTTING" });
  static FLETCHING = Object.assign(new HiscoreSkill(), { __enumName: "FLETCHING" });
  static FISHING = Object.assign(new HiscoreSkill(), { __enumName: "FISHING" });
  static FIREMAKING = Object.assign(new HiscoreSkill(), { __enumName: "FIREMAKING" });
  static CRAFTING = Object.assign(new HiscoreSkill(), { __enumName: "CRAFTING" });
  static SMITHING = Object.assign(new HiscoreSkill(), { __enumName: "SMITHING" });
  static MINING = Object.assign(new HiscoreSkill(), { __enumName: "MINING" });
  static HERBLORE = Object.assign(new HiscoreSkill(), { __enumName: "HERBLORE" });
  static AGILITY = Object.assign(new HiscoreSkill(), { __enumName: "AGILITY" });
  static THIEVING = Object.assign(new HiscoreSkill(), { __enumName: "THIEVING" });
  static SLAYER = Object.assign(new HiscoreSkill(), { __enumName: "SLAYER" });
  static FARMING = Object.assign(new HiscoreSkill(), { __enumName: "FARMING" });
  static RUNECRAFT = Object.assign(new HiscoreSkill(), { __enumName: "RUNECRAFT" });
  static HUNTER = Object.assign(new HiscoreSkill(), { __enumName: "HUNTER" });
  static CONSTRUCTION = Object.assign(new HiscoreSkill(), { __enumName: "CONSTRUCTION" });
  static SAILING = Object.assign(new HiscoreSkill(), { __enumName: "SAILING" });
  static LEAGUE_POINTS = Object.assign(new HiscoreSkill(), { __enumName: "LEAGUE_POINTS" });
  static BOUNTY_HUNTER_HUNTER = Object.assign(new HiscoreSkill(), { __enumName: "BOUNTY_HUNTER_HUNTER" });
  static BOUNTY_HUNTER_ROGUE = Object.assign(new HiscoreSkill(), { __enumName: "BOUNTY_HUNTER_ROGUE" });
  static CLUE_SCROLL_ALL = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_ALL" });
  static CLUE_SCROLL_BEGINNER = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_BEGINNER" });
  static CLUE_SCROLL_EASY = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_EASY" });
  static CLUE_SCROLL_MEDIUM = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_MEDIUM" });
  static CLUE_SCROLL_HARD = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_HARD" });
  static CLUE_SCROLL_ELITE = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_ELITE" });
  static CLUE_SCROLL_MASTER = Object.assign(new HiscoreSkill(), { __enumName: "CLUE_SCROLL_MASTER" });
  static LAST_MAN_STANDING = Object.assign(new HiscoreSkill(), { __enumName: "LAST_MAN_STANDING" });
  static PVP_ARENA_RANK = Object.assign(new HiscoreSkill(), { __enumName: "PVP_ARENA_RANK" });
  static SOUL_WARS_ZEAL = Object.assign(new HiscoreSkill(), { __enumName: "SOUL_WARS_ZEAL" });
  static RIFTS_CLOSED = Object.assign(new HiscoreSkill(), { __enumName: "RIFTS_CLOSED" });
  static COLOSSEUM_GLORY = Object.assign(new HiscoreSkill(), { __enumName: "COLOSSEUM_GLORY" });
  static COLLECTIONS_LOGGED = Object.assign(new HiscoreSkill(), { __enumName: "COLLECTIONS_LOGGED" });
  static ABYSSAL_SIRE = Object.assign(new HiscoreSkill(), { __enumName: "ABYSSAL_SIRE" });
  static ALCHEMICAL_HYDRA = Object.assign(new HiscoreSkill(), { __enumName: "ALCHEMICAL_HYDRA" });
  static AMOXLIATL = Object.assign(new HiscoreSkill(), { __enumName: "AMOXLIATL" });
  static ARAXXOR = Object.assign(new HiscoreSkill(), { __enumName: "ARAXXOR" });
  static ARTIO = Object.assign(new HiscoreSkill(), { __enumName: "ARTIO" });
  static BARROWS_CHESTS = Object.assign(new HiscoreSkill(), { __enumName: "BARROWS_CHESTS" });
  static BRUTUS = Object.assign(new HiscoreSkill(), { __enumName: "BRUTUS" });
  static BRYOPHYTA = Object.assign(new HiscoreSkill(), { __enumName: "BRYOPHYTA" });
  static CALLISTO = Object.assign(new HiscoreSkill(), { __enumName: "CALLISTO" });
  static CALVARION = Object.assign(new HiscoreSkill(), { __enumName: "CALVARION" });
  static CERBERUS = Object.assign(new HiscoreSkill(), { __enumName: "CERBERUS" });
  static CHAMBERS_OF_XERIC = Object.assign(new HiscoreSkill(), { __enumName: "CHAMBERS_OF_XERIC" });
  static CHAMBERS_OF_XERIC_CHALLENGE_MODE = Object.assign(new HiscoreSkill(), { __enumName: "CHAMBERS_OF_XERIC_CHALLENGE_MODE" });
  static CHAOS_ELEMENTAL = Object.assign(new HiscoreSkill(), { __enumName: "CHAOS_ELEMENTAL" });
  static CHAOS_FANATIC = Object.assign(new HiscoreSkill(), { __enumName: "CHAOS_FANATIC" });
  static COMMANDER_ZILYANA = Object.assign(new HiscoreSkill(), { __enumName: "COMMANDER_ZILYANA" });
  static CORPOREAL_BEAST = Object.assign(new HiscoreSkill(), { __enumName: "CORPOREAL_BEAST" });
  static CRAZY_ARCHAEOLOGIST = Object.assign(new HiscoreSkill(), { __enumName: "CRAZY_ARCHAEOLOGIST" });
  static DAGANNOTH_PRIME = Object.assign(new HiscoreSkill(), { __enumName: "DAGANNOTH_PRIME" });
  static DAGANNOTH_REX = Object.assign(new HiscoreSkill(), { __enumName: "DAGANNOTH_REX" });
  static DAGANNOTH_SUPREME = Object.assign(new HiscoreSkill(), { __enumName: "DAGANNOTH_SUPREME" });
  static DERANGED_ARCHAEOLOGIST = Object.assign(new HiscoreSkill(), { __enumName: "DERANGED_ARCHAEOLOGIST" });
  static DOOM_OF_MOKHAIOTL = Object.assign(new HiscoreSkill(), { __enumName: "DOOM_OF_MOKHAIOTL" });
  static DUKE_SUCELLUS = Object.assign(new HiscoreSkill(), { __enumName: "DUKE_SUCELLUS" });
  static GENERAL_GRAARDOR = Object.assign(new HiscoreSkill(), { __enumName: "GENERAL_GRAARDOR" });
  static GIANT_MOLE = Object.assign(new HiscoreSkill(), { __enumName: "GIANT_MOLE" });
  static GROTESQUE_GUARDIANS = Object.assign(new HiscoreSkill(), { __enumName: "GROTESQUE_GUARDIANS" });
  static HESPORI = Object.assign(new HiscoreSkill(), { __enumName: "HESPORI" });
  static KALPHITE_QUEEN = Object.assign(new HiscoreSkill(), { __enumName: "KALPHITE_QUEEN" });
  static KING_BLACK_DRAGON = Object.assign(new HiscoreSkill(), { __enumName: "KING_BLACK_DRAGON" });
  static KRAKEN = Object.assign(new HiscoreSkill(), { __enumName: "KRAKEN" });
  static KREEARRA = Object.assign(new HiscoreSkill(), { __enumName: "KREEARRA" });
  static KRIL_TSUTSAROTH = Object.assign(new HiscoreSkill(), { __enumName: "KRIL_TSUTSAROTH" });
  static LUNAR_CHESTS = Object.assign(new HiscoreSkill(), { __enumName: "LUNAR_CHESTS" });
  static MAD_ANGEL = Object.assign(new HiscoreSkill(), { __enumName: "MAD_ANGEL" });
  static MAGGOT_KING = Object.assign(new HiscoreSkill(), { __enumName: "MAGGOT_KING" });
  static MIMIC = Object.assign(new HiscoreSkill(), { __enumName: "MIMIC" });
  static NEX = Object.assign(new HiscoreSkill(), { __enumName: "NEX" });
  static NIGHTMARE = Object.assign(new HiscoreSkill(), { __enumName: "NIGHTMARE" });
  static PHOSANIS_NIGHTMARE = Object.assign(new HiscoreSkill(), { __enumName: "PHOSANIS_NIGHTMARE" });
  static OBOR = Object.assign(new HiscoreSkill(), { __enumName: "OBOR" });
  static PHANTOM_MUSPAH = Object.assign(new HiscoreSkill(), { __enumName: "PHANTOM_MUSPAH" });
  static SARACHNIS = Object.assign(new HiscoreSkill(), { __enumName: "SARACHNIS" });
  static SCORPIA = Object.assign(new HiscoreSkill(), { __enumName: "SCORPIA" });
  static SCURRIUS = Object.assign(new HiscoreSkill(), { __enumName: "SCURRIUS" });
  static SHELLBANE_GRYPHON = Object.assign(new HiscoreSkill(), { __enumName: "SHELLBANE_GRYPHON" });
  static SKOTIZO = Object.assign(new HiscoreSkill(), { __enumName: "SKOTIZO" });
  static SOL_HEREDIT = Object.assign(new HiscoreSkill(), { __enumName: "SOL_HEREDIT" });
  static SPINDEL = Object.assign(new HiscoreSkill(), { __enumName: "SPINDEL" });
  static TEMPOROSS = Object.assign(new HiscoreSkill(), { __enumName: "TEMPOROSS" });
  static THE_GAUNTLET = Object.assign(new HiscoreSkill(), { __enumName: "THE_GAUNTLET" });
  static THE_CORRUPTED_GAUNTLET = Object.assign(new HiscoreSkill(), { __enumName: "THE_CORRUPTED_GAUNTLET" });
  static THE_HUEYCOATL = Object.assign(new HiscoreSkill(), { __enumName: "THE_HUEYCOATL" });
  static THE_LEVIATHAN = Object.assign(new HiscoreSkill(), { __enumName: "THE_LEVIATHAN" });
  static THE_ROYAL_TITANS = Object.assign(new HiscoreSkill(), { __enumName: "THE_ROYAL_TITANS" });
  static THE_WHISPERER = Object.assign(new HiscoreSkill(), { __enumName: "THE_WHISPERER" });
  static THEATRE_OF_BLOOD = Object.assign(new HiscoreSkill(), { __enumName: "THEATRE_OF_BLOOD" });
  static THEATRE_OF_BLOOD_HARD_MODE = Object.assign(new HiscoreSkill(), { __enumName: "THEATRE_OF_BLOOD_HARD_MODE" });
  static THE_FRACTURED_ARCHIVE = Object.assign(new HiscoreSkill(), { __enumName: "THE_FRACTURED_ARCHIVE" });
  static THERMONUCLEAR_SMOKE_DEVIL = Object.assign(new HiscoreSkill(), { __enumName: "THERMONUCLEAR_SMOKE_DEVIL" });
  static TOMBS_OF_AMASCUT = Object.assign(new HiscoreSkill(), { __enumName: "TOMBS_OF_AMASCUT" });
  static TOMBS_OF_AMASCUT_EXPERT = Object.assign(new HiscoreSkill(), { __enumName: "TOMBS_OF_AMASCUT_EXPERT" });
  static TZKAL_ZUK = Object.assign(new HiscoreSkill(), { __enumName: "TZKAL_ZUK" });
  static TZTOK_JAD = Object.assign(new HiscoreSkill(), { __enumName: "TZTOK_JAD" });
  static VARDORVIS = Object.assign(new HiscoreSkill(), { __enumName: "VARDORVIS" });
  static VENENATIS = Object.assign(new HiscoreSkill(), { __enumName: "VENENATIS" });
  static VETION = Object.assign(new HiscoreSkill(), { __enumName: "VETION" });
  static VORKATH = Object.assign(new HiscoreSkill(), { __enumName: "VORKATH" });
  static WINTERTODT = Object.assign(new HiscoreSkill(), { __enumName: "WINTERTODT" });
  static YAMA = Object.assign(new HiscoreSkill(), { __enumName: "YAMA" });
  static ZALCANO = Object.assign(new HiscoreSkill(), { __enumName: "ZALCANO" });
  static ZULRAH = Object.assign(new HiscoreSkill(), { __enumName: "ZULRAH" });
  name() { return this.__enumName; }
  static values() { return [HiscoreSkill.OVERALL, HiscoreSkill.ATTACK, HiscoreSkill.DEFENCE, HiscoreSkill.STRENGTH, HiscoreSkill.HITPOINTS, HiscoreSkill.RANGED, HiscoreSkill.PRAYER, HiscoreSkill.MAGIC, HiscoreSkill.COOKING, HiscoreSkill.WOODCUTTING, HiscoreSkill.FLETCHING, HiscoreSkill.FISHING, HiscoreSkill.FIREMAKING, HiscoreSkill.CRAFTING, HiscoreSkill.SMITHING, HiscoreSkill.MINING, HiscoreSkill.HERBLORE, HiscoreSkill.AGILITY, HiscoreSkill.THIEVING, HiscoreSkill.SLAYER, HiscoreSkill.FARMING, HiscoreSkill.RUNECRAFT, HiscoreSkill.HUNTER, HiscoreSkill.CONSTRUCTION, HiscoreSkill.SAILING, HiscoreSkill.LEAGUE_POINTS, HiscoreSkill.BOUNTY_HUNTER_HUNTER, HiscoreSkill.BOUNTY_HUNTER_ROGUE, HiscoreSkill.CLUE_SCROLL_ALL, HiscoreSkill.CLUE_SCROLL_BEGINNER, HiscoreSkill.CLUE_SCROLL_EASY, HiscoreSkill.CLUE_SCROLL_MEDIUM, HiscoreSkill.CLUE_SCROLL_HARD, HiscoreSkill.CLUE_SCROLL_ELITE, HiscoreSkill.CLUE_SCROLL_MASTER, HiscoreSkill.LAST_MAN_STANDING, HiscoreSkill.PVP_ARENA_RANK, HiscoreSkill.SOUL_WARS_ZEAL, HiscoreSkill.RIFTS_CLOSED, HiscoreSkill.COLOSSEUM_GLORY, HiscoreSkill.COLLECTIONS_LOGGED, HiscoreSkill.ABYSSAL_SIRE, HiscoreSkill.ALCHEMICAL_HYDRA, HiscoreSkill.AMOXLIATL, HiscoreSkill.ARAXXOR, HiscoreSkill.ARTIO, HiscoreSkill.BARROWS_CHESTS, HiscoreSkill.BRUTUS, HiscoreSkill.BRYOPHYTA, HiscoreSkill.CALLISTO, HiscoreSkill.CALVARION, HiscoreSkill.CERBERUS, HiscoreSkill.CHAMBERS_OF_XERIC, HiscoreSkill.CHAMBERS_OF_XERIC_CHALLENGE_MODE, HiscoreSkill.CHAOS_ELEMENTAL, HiscoreSkill.CHAOS_FANATIC, HiscoreSkill.COMMANDER_ZILYANA, HiscoreSkill.CORPOREAL_BEAST, HiscoreSkill.CRAZY_ARCHAEOLOGIST, HiscoreSkill.DAGANNOTH_PRIME, HiscoreSkill.DAGANNOTH_REX, HiscoreSkill.DAGANNOTH_SUPREME, HiscoreSkill.DERANGED_ARCHAEOLOGIST, HiscoreSkill.DOOM_OF_MOKHAIOTL, HiscoreSkill.DUKE_SUCELLUS, HiscoreSkill.GENERAL_GRAARDOR, HiscoreSkill.GIANT_MOLE, HiscoreSkill.GROTESQUE_GUARDIANS, HiscoreSkill.HESPORI, HiscoreSkill.KALPHITE_QUEEN, HiscoreSkill.KING_BLACK_DRAGON, HiscoreSkill.KRAKEN, HiscoreSkill.KREEARRA, HiscoreSkill.KRIL_TSUTSAROTH, HiscoreSkill.LUNAR_CHESTS, HiscoreSkill.MAD_ANGEL, HiscoreSkill.MAGGOT_KING, HiscoreSkill.MIMIC, HiscoreSkill.NEX, HiscoreSkill.NIGHTMARE, HiscoreSkill.PHOSANIS_NIGHTMARE, HiscoreSkill.OBOR, HiscoreSkill.PHANTOM_MUSPAH, HiscoreSkill.SARACHNIS, HiscoreSkill.SCORPIA, HiscoreSkill.SCURRIUS, HiscoreSkill.SHELLBANE_GRYPHON, HiscoreSkill.SKOTIZO, HiscoreSkill.SOL_HEREDIT, HiscoreSkill.SPINDEL, HiscoreSkill.TEMPOROSS, HiscoreSkill.THE_GAUNTLET, HiscoreSkill.THE_CORRUPTED_GAUNTLET, HiscoreSkill.THE_HUEYCOATL, HiscoreSkill.THE_LEVIATHAN, HiscoreSkill.THE_ROYAL_TITANS, HiscoreSkill.THE_WHISPERER, HiscoreSkill.THEATRE_OF_BLOOD, HiscoreSkill.THEATRE_OF_BLOOD_HARD_MODE, HiscoreSkill.THE_FRACTURED_ARCHIVE, HiscoreSkill.THERMONUCLEAR_SMOKE_DEVIL, HiscoreSkill.TOMBS_OF_AMASCUT, HiscoreSkill.TOMBS_OF_AMASCUT_EXPERT, HiscoreSkill.TZKAL_ZUK, HiscoreSkill.TZTOK_JAD, HiscoreSkill.VARDORVIS, HiscoreSkill.VENENATIS, HiscoreSkill.VETION, HiscoreSkill.VORKATH, HiscoreSkill.WINTERTODT, HiscoreSkill.YAMA, HiscoreSkill.ZALCANO, HiscoreSkill.ZULRAH]; }

  name;
  type;
  spriteId = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getSpriteId() {
    return this.spriteId;
  }

  setSpriteId(v) {
    this.spriteId = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "HiscoreSkillType", ctor: () => HiscoreSkillType }],
  };

  constructor(name, type) {
    (this.name = name);
    (this.type = type);
    (this.spriteId = (-1));
  }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreSkill.__clinitDone) return;
    HiscoreSkill.__clinitDone = true;
  }

}

export const OVERALL = HiscoreSkill.OVERALL;
export const ATTACK = HiscoreSkill.ATTACK;
export const DEFENCE = HiscoreSkill.DEFENCE;
export const STRENGTH = HiscoreSkill.STRENGTH;
export const HITPOINTS = HiscoreSkill.HITPOINTS;
export const RANGED = HiscoreSkill.RANGED;
export const PRAYER = HiscoreSkill.PRAYER;
export const MAGIC = HiscoreSkill.MAGIC;
export const COOKING = HiscoreSkill.COOKING;
export const WOODCUTTING = HiscoreSkill.WOODCUTTING;
export const FLETCHING = HiscoreSkill.FLETCHING;
export const FISHING = HiscoreSkill.FISHING;
export const FIREMAKING = HiscoreSkill.FIREMAKING;
export const CRAFTING = HiscoreSkill.CRAFTING;
export const SMITHING = HiscoreSkill.SMITHING;
export const MINING = HiscoreSkill.MINING;
export const HERBLORE = HiscoreSkill.HERBLORE;
export const AGILITY = HiscoreSkill.AGILITY;
export const THIEVING = HiscoreSkill.THIEVING;
export const SLAYER = HiscoreSkill.SLAYER;
export const FARMING = HiscoreSkill.FARMING;
export const RUNECRAFT = HiscoreSkill.RUNECRAFT;
export const HUNTER = HiscoreSkill.HUNTER;
export const CONSTRUCTION = HiscoreSkill.CONSTRUCTION;
export const SAILING = HiscoreSkill.SAILING;
export const LEAGUE_POINTS = HiscoreSkill.LEAGUE_POINTS;
export const BOUNTY_HUNTER_HUNTER = HiscoreSkill.BOUNTY_HUNTER_HUNTER;
export const BOUNTY_HUNTER_ROGUE = HiscoreSkill.BOUNTY_HUNTER_ROGUE;
export const CLUE_SCROLL_ALL = HiscoreSkill.CLUE_SCROLL_ALL;
export const CLUE_SCROLL_BEGINNER = HiscoreSkill.CLUE_SCROLL_BEGINNER;
export const CLUE_SCROLL_EASY = HiscoreSkill.CLUE_SCROLL_EASY;
export const CLUE_SCROLL_MEDIUM = HiscoreSkill.CLUE_SCROLL_MEDIUM;
export const CLUE_SCROLL_HARD = HiscoreSkill.CLUE_SCROLL_HARD;
export const CLUE_SCROLL_ELITE = HiscoreSkill.CLUE_SCROLL_ELITE;
export const CLUE_SCROLL_MASTER = HiscoreSkill.CLUE_SCROLL_MASTER;
export const LAST_MAN_STANDING = HiscoreSkill.LAST_MAN_STANDING;
export const PVP_ARENA_RANK = HiscoreSkill.PVP_ARENA_RANK;
export const SOUL_WARS_ZEAL = HiscoreSkill.SOUL_WARS_ZEAL;
export const RIFTS_CLOSED = HiscoreSkill.RIFTS_CLOSED;
export const COLOSSEUM_GLORY = HiscoreSkill.COLOSSEUM_GLORY;
export const COLLECTIONS_LOGGED = HiscoreSkill.COLLECTIONS_LOGGED;
export const ABYSSAL_SIRE = HiscoreSkill.ABYSSAL_SIRE;
export const ALCHEMICAL_HYDRA = HiscoreSkill.ALCHEMICAL_HYDRA;
export const AMOXLIATL = HiscoreSkill.AMOXLIATL;
export const ARAXXOR = HiscoreSkill.ARAXXOR;
export const ARTIO = HiscoreSkill.ARTIO;
export const BARROWS_CHESTS = HiscoreSkill.BARROWS_CHESTS;
export const BRUTUS = HiscoreSkill.BRUTUS;
export const BRYOPHYTA = HiscoreSkill.BRYOPHYTA;
export const CALLISTO = HiscoreSkill.CALLISTO;
export const CALVARION = HiscoreSkill.CALVARION;
export const CERBERUS = HiscoreSkill.CERBERUS;
export const CHAMBERS_OF_XERIC = HiscoreSkill.CHAMBERS_OF_XERIC;
export const CHAMBERS_OF_XERIC_CHALLENGE_MODE = HiscoreSkill.CHAMBERS_OF_XERIC_CHALLENGE_MODE;
export const CHAOS_ELEMENTAL = HiscoreSkill.CHAOS_ELEMENTAL;
export const CHAOS_FANATIC = HiscoreSkill.CHAOS_FANATIC;
export const COMMANDER_ZILYANA = HiscoreSkill.COMMANDER_ZILYANA;
export const CORPOREAL_BEAST = HiscoreSkill.CORPOREAL_BEAST;
export const CRAZY_ARCHAEOLOGIST = HiscoreSkill.CRAZY_ARCHAEOLOGIST;
export const DAGANNOTH_PRIME = HiscoreSkill.DAGANNOTH_PRIME;
export const DAGANNOTH_REX = HiscoreSkill.DAGANNOTH_REX;
export const DAGANNOTH_SUPREME = HiscoreSkill.DAGANNOTH_SUPREME;
export const DERANGED_ARCHAEOLOGIST = HiscoreSkill.DERANGED_ARCHAEOLOGIST;
export const DOOM_OF_MOKHAIOTL = HiscoreSkill.DOOM_OF_MOKHAIOTL;
export const DUKE_SUCELLUS = HiscoreSkill.DUKE_SUCELLUS;
export const GENERAL_GRAARDOR = HiscoreSkill.GENERAL_GRAARDOR;
export const GIANT_MOLE = HiscoreSkill.GIANT_MOLE;
export const GROTESQUE_GUARDIANS = HiscoreSkill.GROTESQUE_GUARDIANS;
export const HESPORI = HiscoreSkill.HESPORI;
export const KALPHITE_QUEEN = HiscoreSkill.KALPHITE_QUEEN;
export const KING_BLACK_DRAGON = HiscoreSkill.KING_BLACK_DRAGON;
export const KRAKEN = HiscoreSkill.KRAKEN;
export const KREEARRA = HiscoreSkill.KREEARRA;
export const KRIL_TSUTSAROTH = HiscoreSkill.KRIL_TSUTSAROTH;
export const LUNAR_CHESTS = HiscoreSkill.LUNAR_CHESTS;
export const MAD_ANGEL = HiscoreSkill.MAD_ANGEL;
export const MAGGOT_KING = HiscoreSkill.MAGGOT_KING;
export const MIMIC = HiscoreSkill.MIMIC;
export const NEX = HiscoreSkill.NEX;
export const NIGHTMARE = HiscoreSkill.NIGHTMARE;
export const PHOSANIS_NIGHTMARE = HiscoreSkill.PHOSANIS_NIGHTMARE;
export const OBOR = HiscoreSkill.OBOR;
export const PHANTOM_MUSPAH = HiscoreSkill.PHANTOM_MUSPAH;
export const SARACHNIS = HiscoreSkill.SARACHNIS;
export const SCORPIA = HiscoreSkill.SCORPIA;
export const SCURRIUS = HiscoreSkill.SCURRIUS;
export const SHELLBANE_GRYPHON = HiscoreSkill.SHELLBANE_GRYPHON;
export const SKOTIZO = HiscoreSkill.SKOTIZO;
export const SOL_HEREDIT = HiscoreSkill.SOL_HEREDIT;
export const SPINDEL = HiscoreSkill.SPINDEL;
export const TEMPOROSS = HiscoreSkill.TEMPOROSS;
export const THE_GAUNTLET = HiscoreSkill.THE_GAUNTLET;
export const THE_CORRUPTED_GAUNTLET = HiscoreSkill.THE_CORRUPTED_GAUNTLET;
export const THE_HUEYCOATL = HiscoreSkill.THE_HUEYCOATL;
export const THE_LEVIATHAN = HiscoreSkill.THE_LEVIATHAN;
export const THE_ROYAL_TITANS = HiscoreSkill.THE_ROYAL_TITANS;
export const THE_WHISPERER = HiscoreSkill.THE_WHISPERER;
export const THEATRE_OF_BLOOD = HiscoreSkill.THEATRE_OF_BLOOD;
export const THEATRE_OF_BLOOD_HARD_MODE = HiscoreSkill.THEATRE_OF_BLOOD_HARD_MODE;
export const THE_FRACTURED_ARCHIVE = HiscoreSkill.THE_FRACTURED_ARCHIVE;
export const THERMONUCLEAR_SMOKE_DEVIL = HiscoreSkill.THERMONUCLEAR_SMOKE_DEVIL;
export const TOMBS_OF_AMASCUT = HiscoreSkill.TOMBS_OF_AMASCUT;
export const TOMBS_OF_AMASCUT_EXPERT = HiscoreSkill.TOMBS_OF_AMASCUT_EXPERT;
export const TZKAL_ZUK = HiscoreSkill.TZKAL_ZUK;
export const TZTOK_JAD = HiscoreSkill.TZTOK_JAD;
export const VARDORVIS = HiscoreSkill.VARDORVIS;
export const VENENATIS = HiscoreSkill.VENENATIS;
export const VETION = HiscoreSkill.VETION;
export const VORKATH = HiscoreSkill.VORKATH;
export const WINTERTODT = HiscoreSkill.WINTERTODT;
export const YAMA = HiscoreSkill.YAMA;
export const ZALCANO = HiscoreSkill.ZALCANO;
export const ZULRAH = HiscoreSkill.ZULRAH;

