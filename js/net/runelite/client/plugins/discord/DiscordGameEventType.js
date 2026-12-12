import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skill } from '../../../api/Skill.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DiscordAreaType } from './DiscordAreaType.js';

export class DiscordGameEventType {
  static IN_MENU = Object.assign(new DiscordGameEventType(), { __enumName: "IN_MENU" });
  static IN_GAME = Object.assign(new DiscordGameEventType(), { __enumName: "IN_GAME" });
  static PLAYING_DEADMAN = Object.assign(new DiscordGameEventType(), { __enumName: "PLAYING_DEADMAN" });
  static PLAYING_PVP = Object.assign(new DiscordGameEventType(), { __enumName: "PLAYING_PVP" });
  static TRAINING_ATTACK = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_ATTACK" });
  static TRAINING_DEFENCE = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_DEFENCE" });
  static TRAINING_STRENGTH = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_STRENGTH" });
  static TRAINING_HITPOINTS = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_HITPOINTS" });
  static TRAINING_SLAYER = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_SLAYER" });
  static TRAINING_RANGED = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_RANGED" });
  static TRAINING_MAGIC = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_MAGIC" });
  static TRAINING_PRAYER = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_PRAYER" });
  static TRAINING_COOKING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_COOKING" });
  static TRAINING_WOODCUTTING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_WOODCUTTING" });
  static TRAINING_FLETCHING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_FLETCHING" });
  static TRAINING_FISHING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_FISHING" });
  static TRAINING_FIREMAKING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_FIREMAKING" });
  static TRAINING_CRAFTING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_CRAFTING" });
  static TRAINING_SMITHING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_SMITHING" });
  static TRAINING_MINING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_MINING" });
  static TRAINING_HERBLORE = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_HERBLORE" });
  static TRAINING_AGILITY = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_AGILITY" });
  static TRAINING_THIEVING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_THIEVING" });
  static TRAINING_FARMING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_FARMING" });
  static TRAINING_RUNECRAFT = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_RUNECRAFT" });
  static TRAINING_HUNTER = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_HUNTER" });
  static TRAINING_CONSTRUCTION = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_CONSTRUCTION" });
  static TRAINING_SAILING = Object.assign(new DiscordGameEventType(), { __enumName: "TRAINING_SAILING" });
  static BOSS_ABYSSAL_SIRE = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_ABYSSAL_SIRE" });
  static BOSS_ARAXXOR = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_ARAXXOR" });
  static BOSS_CERBERUS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_CERBERUS" });
  static BOSS_COMMANDER_ZILYANA = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_COMMANDER_ZILYANA" });
  static BOSS_CORP = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_CORP" });
  static BOSS_DKS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_DKS" });
  static BOSS_DUKE_SUCELLUS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_DUKE_SUCELLUS" });
  static BOSS_GENERAL_GRAARDOR = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_GENERAL_GRAARDOR" });
  static BOSS_GIANT_MOLE = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_GIANT_MOLE" });
  static BOSS_GROTESQUE_GUARDIANS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_GROTESQUE_GUARDIANS" });
  static BOSS_HESPORI = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_HESPORI" });
  static BOSS_HYDRA = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_HYDRA" });
  static BOSS_KQ = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_KQ" });
  static BOSS_KRAKEN = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_KRAKEN" });
  static BOSS_KREEARRA = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_KREEARRA" });
  static BOSS_KRIL_TSUTSAROTH = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_KRIL_TSUTSAROTH" });
  static BOSS_NEX = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_NEX" });
  static BOSS_NIGHTMARE = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_NIGHTMARE" });
  static BOSS_PHANTOM_MUSPAH = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_PHANTOM_MUSPAH" });
  static BOSS_SARACHNIS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_SARACHNIS" });
  static BOSS_SKOTIZO = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_SKOTIZO" });
  static BOSS_SMOKE_DEVIL = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_SMOKE_DEVIL" });
  static BOSS_TEMPOROSS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_TEMPOROSS" });
  static BOSS_THE_LEVIATHAN = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_THE_LEVIATHAN" });
  static BOSS_THE_ROYAL_TITANS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_THE_ROYAL_TITANS" });
  static BOSS_THE_WHISPERER = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_THE_WHISPERER" });
  static BOSS_VARDORVIS = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_VARDORVIS" });
  static BOSS_VORKATH = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_VORKATH" });
  static BOSS_WINTERTODT = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_WINTERTODT" });
  static BOSS_YAMA = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_YAMA" });
  static BOSS_ZALCANO = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_ZALCANO" });
  static BOSS_ZULRAH = Object.assign(new DiscordGameEventType(), { __enumName: "BOSS_ZULRAH" });
  static CITY_AL_KHARID = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_AL_KHARID" });
  static CITY_ARCEUUS_HOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ARCEUUS_HOUSE" });
  static CITY_ARDOUGNE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ARDOUGNE" });
  static CITY_BANDIT_CAMP = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BANDIT_CAMP" });
  static CITY_BARBARIAN_OUTPOST = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BARBARIAN_OUTPOST" });
  static CITY_BARBARIAN_VILLAGE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BARBARIAN_VILLAGE" });
  static CITY_BEDABIN_CAMP = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BEDABIN_CAMP" });
  static CITY_BRIMHAVEN = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BRIMHAVEN" });
  static CITY_BURGH_DE_ROTT = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BURGH_DE_ROTT" });
  static CITY_BURTHORPE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_BURTHORPE" });
  static CITY_CAM_TORUM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_CAM_TORUM" });
  static CITY_CANIFIS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_CANIFIS" });
  static CITY_CATHERBY = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_CATHERBY" });
  static CITY_CIVITAS_ILLA_FORTIS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_CIVITAS_ILLA_FORTIS" });
  static CITY_CORSAIR_COVE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_CORSAIR_COVE" });
  static CITY_DARKMEYER = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_DARKMEYER" });
  static CITY_DORGESH_KAAN = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_DORGESH_KAAN" });
  static CITY_DRAYNOR = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_DRAYNOR" });
  static CITY_EDGEVILLE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_EDGEVILLE" });
  static CITY_ENTRANA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ENTRANA" });
  static CITY_ETCETERIA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ETCETERIA" });
  static CITY_FALADOR = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_FALADOR" });
  static CITY_GUTANOTH = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_GUTANOTH" });
  static CITY_GWENITH = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_GWENITH" });
  static CITY_HOSIDIUS_HOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_HOSIDIUS_HOUSE" });
  static CITY_JATIZSO = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_JATIZSO" });
  static CITY_KELDAGRIM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_KELDAGRIM" });
  static CITY_LANDS_END = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LANDS_END" });
  static CITY_LASSAR_UNDERCITY = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LASSAR_UNDERCITY" });
  static CITY_LLETYA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LLETYA" });
  static CITY_LOVAKENGJ_HOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LOVAKENGJ_HOUSE" });
  static CITY_LUMBRIDGE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LUMBRIDGE" });
  static CITY_LUNAR_ISLE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_LUNAR_ISLE" });
  static CITY_MARIM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MARIM" });
  static CITY_MEIYERDITCH = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MEIYERDITCH" });
  static CITY_MENAPHOS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MENAPHOS" });
  static CITY_MISCELLANIA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MISCELLANIA" });
  static CITY_MOR_UL_REK = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MOR_UL_REK" });
  static CITY_MORTTON = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MORTTON" });
  static CITY_MOS_LE_HARMLESS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MOS_LE_HARMLESS" });
  static CITY_MOUNT_KARUULM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MOUNT_KARUULM" });
  static CITY_MOUNTAIN_CAMP = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MOUNTAIN_CAMP" });
  static CITY_MYNYDD = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_MYNYDD" });
  static CITY_NARDAH = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_NARDAH" });
  static CITY_NEITIZNOT = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_NEITIZNOT" });
  static CITY_PISCARILIUS_HOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PISCARILIUS_HOUSE" });
  static CITY_PISCATORIS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PISCATORIS" });
  static CITY_POLLNIVNEACH = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_POLLNIVNEACH" });
  static CITY_PORT_KHAZARD = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PORT_KHAZARD" });
  static CITY_PORT_PHASMATYS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PORT_PHASMATYS" });
  static CITY_PORT_SARIM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PORT_SARIM" });
  static CITY_PRIFDDINAS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_PRIFDDINAS" });
  static CITY_RELLEKKA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_RELLEKKA" });
  static CITY_RIMMINGTON = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_RIMMINGTON" });
  static CITY_SEERS_VILLAGE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_SEERS_VILLAGE" });
  static CITY_SHAYZIEN_HOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_SHAYZIEN_HOUSE" });
  static CITY_SHILO_VILLAGE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_SHILO_VILLAGE" });
  static CITY_SLEPE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_SLEPE" });
  static CITY_SOPHANEM = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_SOPHANEM" });
  static CITY_TAI_BWO_WANNAI = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_TAI_BWO_WANNAI" });
  static CITY_TAVERLEY = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_TAVERLEY" });
  static CITY_TREE_GNOME_STRONGHOLD = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_TREE_GNOME_STRONGHOLD" });
  static CITY_TREE_GNOME_VILLAGE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_TREE_GNOME_VILLAGE" });
  static CITY_TROLL_STRONGHOLD = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_TROLL_STRONGHOLD" });
  static CITY_UZER = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_UZER" });
  static CITY_UZER_OASIS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_UZER_OASIS" });
  static CITY_VARROCK = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_VARROCK" });
  static CITY_VER_SINHAZA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_VER_SINHAZA" });
  static CITY_VOID_OUTPOST = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_VOID_OUTPOST" });
  static CITY_WEISS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_WEISS" });
  static CITY_WITCHHAVEN = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_WITCHHAVEN" });
  static CITY_YANILLE = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_YANILLE" });
  static CITY_ZANARIS = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ZANARIS" });
  static CITY_ZULANDRA = Object.assign(new DiscordGameEventType(), { __enumName: "CITY_ZULANDRA" });
  static DUNGEON_ABANDONED_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ABANDONED_MINE" });
  static DUNGEON_AH_ZA_RHOON = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_AH_ZA_RHOON" });
  static DUNGEON_ANCIENT_CAVERN = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ANCIENT_CAVERN" });
  static DUNGEON_APE_ATOLL = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_APE_ATOLL" });
  static DUNGEON_APE_ATOLL_BANANA_PLANTATION = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_APE_ATOLL_BANANA_PLANTATION" });
  static DUNGEON_ARDY_BASEMENT = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ARDY_BASEMENT" });
  static DUNGEON_ARDY_SEWERS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ARDY_SEWERS" });
  static DUNGEON_ASGARNIAN_ICE_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ASGARNIAN_ICE_CAVES" });
  static DUNGEON_BERVIRIUS_TOMB = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_BERVIRIUS_TOMB" });
  static DUNGEON_BRIMHAVEN = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_BRIMHAVEN" });
  static DUNGEON_BRINE_RAT_CAVERN = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_BRINE_RAT_CAVERN" });
  static DUNGEON_CATACOMBS_OF_KOUREND = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CATACOMBS_OF_KOUREND" });
  static DUNGEON_CHAMPIONS_CHALLENGE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CHAMPIONS_CHALLENGE" });
  static DUNGEON_CHAOS_DRUID_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CHAOS_DRUID_TOWER" });
  static DUNGEON_CHASM_OF_FIRE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CHASM_OF_FIRE" });
  static DUNGEON_CHASM_OF_TEARS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CHASM_OF_TEARS" });
  static DUNGEON_CHINCHOMPA = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CHINCHOMPA" });
  static DUNGEON_CIVITAS_ILLA_FORTIS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CIVITAS_ILLA_FORTIS" });
  static DUNGEON_CLOCK_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CLOCK_TOWER" });
  static DUNGEON_CORSAIR_COVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CORSAIR_COVE" });
  static DUNGEON_CRABCLAW_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CRABCLAW_CAVES" });
  static DUNGEON_CRANDOR = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CRANDOR" });
  static DUNGEON_CRASH_SITE_CAVERN = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CRASH_SITE_CAVERN" });
  static DUNGEON_CRUMBLING_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_CRUMBLING_TOWER" });
  static DUNGEON_DAEYALT_ESSENCE_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DAEYALT_ESSENCE_MINE" });
  static DUNGEON_DIGSITE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DIGSITE" });
  static DUNGEON_DORGESHKAAN = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DORGESHKAAN" });
  static DUNGEON_DORGESHUUN_MINES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DORGESHUUN_MINES" });
  static DUNGEON_DRAYNOR_SEWERS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DRAYNOR_SEWERS" });
  static DUNGEON_DWARVEN_MINES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_DWARVEN_MINES" });
  static DUNGEON_EAGLES_PEAK = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_EAGLES_PEAK" });
  static DUNGEON_ECTOFUNTUS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ECTOFUNTUS" });
  static DUNGEON_EDGEVILLE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_EDGEVILLE" });
  static DUNGEON_ELEMENTAL_WORKSHOP = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ELEMENTAL_WORKSHOP" });
  static DUNGEON_ELVEN_RABBIT_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ELVEN_RABBIT_CAVE" });
  static DUNGEON_ENAKHRAS_TEMPLE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ENAKHRAS_TEMPLE" });
  static DUNGEON_EVIL_CHICKENS_LAIR = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_EVIL_CHICKENS_LAIR" });
  static DUNGEON_EXPERIMENT_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_EXPERIMENT_CAVE" });
  static DUNGEON_FEROX_ENCLAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_FEROX_ENCLAVE" });
  static DUNGEON_FORTHOS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_FORTHOS" });
  static DUNGEON_FREMENNIK_SLAYER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_FREMENNIK_SLAYER" });
  static DUNGEON_GLARIALS_TOMB = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_GLARIALS_TOMB" });
  static DUNGEON_GOBLIN_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_GOBLIN_CAVE" });
  static DUNGEON_GRAND_TREE_TUNNELS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_GRAND_TREE_TUNNELS" });
  static DUNGEON_HAM_HIDEOUT = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_HAM_HIDEOUT" });
  static DUNGEON_HAM_STORE_ROOM = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_HAM_STORE_ROOM" });
  static DUNGEON_HEROES_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_HEROES_GUILD" });
  static DUNGEON_IORWERTH = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_IORWERTH" });
  static DUNGEON_ISLE_OF_SOULS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_ISLE_OF_SOULS" });
  static DUNGEON_JATIZSO_MINES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_JATIZSO_MINES" });
  static DUNGEON_JIGGIG_BURIAL_TOMB = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_JIGGIG_BURIAL_TOMB" });
  static DUNGEON_JOGRE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_JOGRE" });
  static DUNGEON_KARAMJA = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_KARAMJA" });
  static DUNGEON_KARUULM = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_KARUULM" });
  static DUNGEON_KGP_HEADQUARTERS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_KGP_HEADQUARTERS" });
  static DUNGEON_KRUK = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_KRUK" });
  static DUNGEON_LEGENDS_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LEGENDS_GUILD" });
  static DUNGEON_LIGHTHOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LIGHTHOUSE" });
  static DUNGEON_LIZARDMAN_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LIZARDMAN_CAVES" });
  static DUNGEON_LIZARDMAN_TEMPLE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LIZARDMAN_TEMPLE" });
  static DUNGEON_LUMBRIDGE_SWAMP_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LUMBRIDGE_SWAMP_CAVES" });
  static DUNGEON_LUNAR_ISLE_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_LUNAR_ISLE_MINE" });
  static DUNGEON_MANIACAL_HUNTER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MANIACAL_HUNTER" });
  static DUNGEON_MEIYERDITCH_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MEIYERDITCH_MINE" });
  static DUNGEON_MISCELLANIA = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MISCELLANIA" });
  static DUNGEON_MOGRE_CAMP = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MOGRE_CAMP" });
  static DUNGEON_MOS_LE_HARMLESS_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MOS_LE_HARMLESS_CAVES" });
  static DUNGEON_MOTHERLODE_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MOTHERLODE_MINE" });
  static DUNGEON_MOURNER_TUNNELS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MOURNER_TUNNELS" });
  static DUNGEON_MOUSE_HOLE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MOUSE_HOLE" });
  static DUNGEON_MEIYERDITCH_LABORATORIES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MEIYERDITCH_LABORATORIES" });
  static DUNGEON_MYREQUE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MYREQUE" });
  static DUNGEON_MYTHS_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_MYTHS_GUILD" });
  static DUNGEON_OBSERVATORY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_OBSERVATORY" });
  static DUNGEON_OGRE_ENCLAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_OGRE_ENCLAVE" });
  static DUNGEON_OURANIA = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_OURANIA" });
  static DUNGEON_QUIDAMORTEM_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_QUIDAMORTEM_CAVE" });
  static DUNGEON_RASHILIYIAS_TOMB = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_RASHILIYIAS_TOMB" });
  static DUNGEON_RUINS_OF_CAMDOZAAL = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_RUINS_OF_CAMDOZAAL" });
  static DUNGEON_SALT_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SALT_MINE" });
  static DUNGEON_SARADOMINSHRINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SARADOMINSHRINE" });
  static DUNGEON_SHADE_CATACOMBS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SHADE_CATACOMBS" });
  static DUNGEON_SHADOW = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SHADOW" });
  static DUNGEON_SHAYZIEN_CRYPTS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SHAYZIEN_CRYPTS" });
  static DUNGEON_SISTERHOOD_SANCTUARY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SISTERHOOD_SANCTUARY" });
  static DUNGEON_SMOKE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SMOKE" });
  static DUNGEON_SOPHANEM = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SOPHANEM" });
  static DUNGEON_SOURHOG_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_SOURHOG_CAVE" });
  static DUNGEON_STRONGHOLD_SECURITY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_STRONGHOLD_SECURITY" });
  static DUNGEON_STRONGHOLD_SLAYER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_STRONGHOLD_SLAYER" });
  static DUNGEON_TARNS_LAIR = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TARNS_LAIR" });
  static DUNGEON_TAVERLEY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TAVERLEY" });
  static DUNGEON_TEMPLE_OF_IKOV = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TEMPLE_OF_IKOV" });
  static DUNGEON_TEMPLE_OF_LIGHT = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TEMPLE_OF_LIGHT" });
  static DUNGEON_TEMPLE_OF_MARIMBO = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TEMPLE_OF_MARIMBO" });
  static DUNGEON_THE_BURROW = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_THE_BURROW" });
  static DUNGEON_THE_WARRENS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_THE_WARRENS" });
  static DUNGEON_TOLNA = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TOLNA" });
  static DUNGEON_TOWER_OF_LIFE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TOWER_OF_LIFE" });
  static DUNGEON_TRAHAEARN_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TRAHAEARN_MINE" });
  static DUNGEON_TUNNEL_OF_CHAOS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_TUNNEL_OF_CHAOS" });
  static DUNGEON_UNDERGROUND_PASS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_UNDERGROUND_PASS" });
  static DUNGEON_VARROCKSEWERS = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_VARROCKSEWERS" });
  static DUNGEON_VIYELDI_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_VIYELDI_CAVES" });
  static DUNGEON_WARRIORS_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WARRIORS_GUILD" });
  static DUNGEON_WATER_RAVINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WATER_RAVINE" });
  static DUNGEON_WATERBIRTH = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WATERBIRTH" });
  static DUNGEON_WATERFALL = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WATERFALL" });
  static DUNGEON_WEREWOLF_AGILITY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WEREWOLF_AGILITY" });
  static DUNGEON_WHITE_WOLF_MOUNTAIN_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WHITE_WOLF_MOUNTAIN_CAVES" });
  static DUNGEON_WITCHAVEN_SHRINE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WITCHAVEN_SHRINE" });
  static DUNGEON_WIZARDS_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WIZARDS_TOWER" });
  static DUNGEON_WOODCUTTING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WOODCUTTING_GUILD" });
  static DUNGEON_WYVERN_CAVE = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_WYVERN_CAVE" });
  static DUNGEON_YANILLE_AGILITY = Object.assign(new DiscordGameEventType(), { __enumName: "DUNGEON_YANILLE_AGILITY" });
  static MG_ARDOUGNE_RAT_PITS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_ARDOUGNE_RAT_PITS" });
  static MG_BARBARIAN_ASSAULT = Object.assign(new DiscordGameEventType(), { __enumName: "MG_BARBARIAN_ASSAULT" });
  static MG_BARROWS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_BARROWS" });
  static MG_BLAST_FURNACE = Object.assign(new DiscordGameEventType(), { __enumName: "MG_BLAST_FURNACE" });
  static MG_BRIMHAVEN_AGILITY_ARENA = Object.assign(new DiscordGameEventType(), { __enumName: "MG_BRIMHAVEN_AGILITY_ARENA" });
  static MG_BURTHORPE_GAMES_ROOM = Object.assign(new DiscordGameEventType(), { __enumName: "MG_BURTHORPE_GAMES_ROOM" });
  static MG_CASTLE_WARS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_CASTLE_WARS" });
  static MG_CLAN_WARS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_CLAN_WARS" });
  static MG_EMIRS_ARENA = Object.assign(new DiscordGameEventType(), { __enumName: "MG_EMIRS_ARENA" });
  static MG_FISHING_TRAWLER = Object.assign(new DiscordGameEventType(), { __enumName: "MG_FISHING_TRAWLER" });
  static MG_FORTIS_COLOSSEUM = Object.assign(new DiscordGameEventType(), { __enumName: "MG_FORTIS_COLOSSEUM" });
  static MG_FORTIS_COLOSSEUM_LOBBY = Object.assign(new DiscordGameEventType(), { __enumName: "MG_FORTIS_COLOSSEUM_LOBBY" });
  static MG_GAUNTLET = Object.assign(new DiscordGameEventType(), { __enumName: "MG_GAUNTLET" });
  static MG_CORRUPTED_GAUNTLET = Object.assign(new DiscordGameEventType(), { __enumName: "MG_CORRUPTED_GAUNTLET" });
  static MG_GIANTS_FOUNDRY = Object.assign(new DiscordGameEventType(), { __enumName: "MG_GIANTS_FOUNDRY" });
  static MG_GUARDIANS_OF_THE_RIFT = Object.assign(new DiscordGameEventType(), { __enumName: "MG_GUARDIANS_OF_THE_RIFT" });
  static MG_HALLOWED_SEPULCHRE = Object.assign(new DiscordGameEventType(), { __enumName: "MG_HALLOWED_SEPULCHRE" });
  static MG_INFERNO = Object.assign(new DiscordGameEventType(), { __enumName: "MG_INFERNO" });
  static MG_KELDAGRIM_RAT_PITS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_KELDAGRIM_RAT_PITS" });
  static MG_LAST_MAN_STANDING_DESERTED_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "MG_LAST_MAN_STANDING_DESERTED_ISLAND" });
  static MG_LAST_MAN_STANDING_WILD_VARROCK = Object.assign(new DiscordGameEventType(), { __enumName: "MG_LAST_MAN_STANDING_WILD_VARROCK" });
  static MG_MAGE_TRAINING_ARENA = Object.assign(new DiscordGameEventType(), { __enumName: "MG_MAGE_TRAINING_ARENA" });
  static MG_NIGHTMARE_ZONE = Object.assign(new DiscordGameEventType(), { __enumName: "MG_NIGHTMARE_ZONE" });
  static MG_PEST_CONTROL = Object.assign(new DiscordGameEventType(), { __enumName: "MG_PEST_CONTROL" });
  static MG_PORT_SARIM_RAT_PITS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_PORT_SARIM_RAT_PITS" });
  static MG_PYRAMID_PLUNDER = Object.assign(new DiscordGameEventType(), { __enumName: "MG_PYRAMID_PLUNDER" });
  static MG_ROGUES_DEN = Object.assign(new DiscordGameEventType(), { __enumName: "MG_ROGUES_DEN" });
  static MG_SORCERESS_GARDEN = Object.assign(new DiscordGameEventType(), { __enumName: "MG_SORCERESS_GARDEN" });
  static MG_SOUL_WARS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_SOUL_WARS" });
  static MG_TEMPLE_TREKKING = Object.assign(new DiscordGameEventType(), { __enumName: "MG_TEMPLE_TREKKING" });
  static MG_TITHE_FARM = Object.assign(new DiscordGameEventType(), { __enumName: "MG_TITHE_FARM" });
  static MG_TROUBLE_BREWING = Object.assign(new DiscordGameEventType(), { __enumName: "MG_TROUBLE_BREWING" });
  static MG_TZHAAR_FIGHT_CAVES = Object.assign(new DiscordGameEventType(), { __enumName: "MG_TZHAAR_FIGHT_CAVES" });
  static MG_TZHAAR_FIGHT_PITS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_TZHAAR_FIGHT_PITS" });
  static MG_VARROCK_RAT_PITS = Object.assign(new DiscordGameEventType(), { __enumName: "MG_VARROCK_RAT_PITS" });
  static MG_VOLCANIC_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "MG_VOLCANIC_MINE" });
  static RAIDS_CHAMBERS_OF_XERIC = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_CHAMBERS_OF_XERIC" });
  static RAIDS_THEATRE_OF_BLOOD = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_THEATRE_OF_BLOOD" });
  static RAIDS_TOMBS_OF_AMASCUT = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_TOMBS_OF_AMASCUT" });
  static RAIDS_THE_FRACTURED_ARCHIVE = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_THE_FRACTURED_ARCHIVE" });
  static RAIDS_JALTEVAS_PYRAMID = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_JALTEVAS_PYRAMID" });
  static RAIDS_OSMUMTENS_BURIAL_CHAMBER = Object.assign(new DiscordGameEventType(), { __enumName: "RAIDS_OSMUMTENS_BURIAL_CHAMBER" });
  static REGION_ABYSSAL_AREA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ABYSSAL_AREA" });
  static REGION_ABYSSAL_NEXUS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ABYSSAL_NEXUS" });
  static REGION_AGILITY_PYRAMID = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_AGILITY_PYRAMID" });
  static REGION_AIR_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_AIR_ALTAR" });
  static REGION_AL_KHARID_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_AL_KHARID_MINE" });
  static REGION_ANCIENT_VAULT = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ANCIENT_VAULT" });
  static REGION_APE_ATOLL = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_APE_ATOLL" });
  static REGION_ARANDAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ARANDAR" });
  static REGION_ASGARNIA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ASGARNIA" });
  static REGION_AVIUM_SAVANNAH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_AVIUM_SAVANNAH" });
  static REGION_BATTLEFIELD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_BATTLEFIELD" });
  static REGION_BATTLEFRONT = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_BATTLEFRONT" });
  static REGION_BLAST_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_BLAST_MINE" });
  static REGION_BODY_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_BODY_ALTAR" });
  static REGION_CHAOS_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_CHAOS_ALTAR" });
  static REGION_COSMIC_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_COSMIC_ALTAR" });
  static REGION_COSMIC_ENTITYS_PLANE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_COSMIC_ENTITYS_PLANE" });
  static REGION_CRABCLAW_ISLE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_CRABCLAW_ISLE" });
  static REGION_CRAFTING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_CRAFTING_GUILD" });
  static REGION_CRANDOR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_CRANDOR" });
  static REGION_CRASH_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_CRASH_ISLAND" });
  static REGION_DARK_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DARK_ALTAR" });
  static REGION_DEATH_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DEATH_ALTAR" });
  static REGION_DEATH_PLATEAU = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DEATH_PLATEAU" });
  static REGION_DENSE_ESSENCE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DENSE_ESSENCE" });
  static REGION_DESERT_PLATEAU = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DESERT_PLATEAU" });
  static REGION_DIGSITE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DIGSITE" });
  static REGION_DRAGONTOOTH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DRAGONTOOTH" });
  static REGION_DRAYNOR_MANOR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DRAYNOR_MANOR" });
  static REGION_DRILL_SERGEANT = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_DRILL_SERGEANT" });
  static REGION_EAGLES_PEAK = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_EAGLES_PEAK" });
  static REGION_EARTH_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_EARTH_ALTAR" });
  static REGION_ENCHANTED_VALLEY = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ENCHANTED_VALLEY" });
  static REGION_EVIL_TWIN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_EVIL_TWIN" });
  static REGION_EXAM_CENTRE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_EXAM_CENTRE" });
  static REGION_FALADOR_FARM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FALADOR_FARM" });
  static REGION_FARMING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FARMING_GUILD" });
  static REGION_FELDIP_HILLS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FELDIP_HILLS" });
  static REGION_FENKENSTRAIN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FENKENSTRAIN" });
  static REGION_FIGHT_ARENA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FIGHT_ARENA" });
  static REGION_FIRE_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FIRE_ALTAR" });
  static REGION_FISHER_REALM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FISHER_REALM" });
  static REGION_FISHING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FISHING_GUILD" });
  static REGION_FISHING_PLATFORM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FISHING_PLATFORM" });
  static REGION_FORSAKEN_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FORSAKEN_TOWER" });
  static REGION_FOSSIL_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FOSSIL_ISLAND" });
  static REGION_FREAKY_FORESTER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FREAKY_FORESTER" });
  static REGION_FREMENNIK = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FREMENNIK" });
  static REGION_FREMENNIK_ISLES = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FREMENNIK_ISLES" });
  static REGION_FROGLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_FROGLAND" });
  static REGION_GALVEK_SHIPWRECKS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_GALVEK_SHIPWRECKS" });
  static REGION_GHORROCK_DUNGEON = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_GHORROCK_DUNGEON" });
  static REGION_GORAKS_PLANE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_GORAKS_PLANE" });
  static REGION_GRAND_EXCHANGE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_GRAND_EXCHANGE" });
  static REGION_GWD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_GWD" });
  static REGION_HARMONY = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_HARMONY" });
  static REGION_HAZELMERE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_HAZELMERE" });
  static REGION_HUNTER_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_HUNTER_GUILD" });
  static REGION_ICE_PATH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ICE_PATH" });
  static REGION_ICEBERG = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ICEBERG" });
  static REGION_ICYENE_GRAVEYARD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ICYENE_GRAVEYARD" });
  static REGION_ISAFDAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ISAFDAR" });
  static REGION_ISLAND_OF_STONE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ISLAND_OF_STONE" });
  static REGION_ISLE_OF_SOULS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ISLE_OF_SOULS" });
  static REGION_JIGGIG = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_JIGGIG" });
  static REGION_KANDARIN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KANDARIN" });
  static REGION_KARAMJA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KARAMJA" });
  static REGION_KEBOS_LOWLANDS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KEBOS_LOWLANDS" });
  static REGION_KEBOS_SWAMP = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KEBOS_SWAMP" });
  static REGION_KHARAZI_JUNGLE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KHARAZI_JUNGLE" });
  static REGION_KHARIDIAN_DESERT = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KHARIDIAN_DESERT" });
  static REGION_KILLERWATT_PLANE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KILLERWATT_PLANE" });
  static REGION_KOUREND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KOUREND" });
  static REGION_KOUREND_WOODLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_KOUREND_WOODLAND" });
  static REGION_LAW_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_LAW_ALTAR" });
  static REGION_LEGENDS_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_LEGENDS_GUILD" });
  static REGION_LIGHTHOUSE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_LIGHTHOUSE" });
  static REGION_LITHKREN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_LITHKREN" });
  static REGION_LUMBRIDGE_SWAMP = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_LUMBRIDGE_SWAMP" });
  static REGION_MAX_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MAX_ISLAND" });
  static REGION_MCGRUBORS_WOOD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MCGRUBORS_WOOD" });
  static REGION_MIME_STAGE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MIME_STAGE" });
  static REGION_MIND_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MIND_ALTAR" });
  static REGION_MISTHALIN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MISTHALIN" });
  static REGION_MOLCH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MOLCH" });
  static REGION_MOLCH_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MOLCH_ISLAND" });
  static REGION_MORYTANIA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MORYTANIA" });
  static REGION_MOUNT_QUIDAMORTEM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MOUNT_QUIDAMORTEM" });
  static REGION_MR_MORDAUTS_CLASSROOM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MR_MORDAUTS_CLASSROOM" });
  static REGION_MUDSKIPPER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MUDSKIPPER" });
  static REGION_MYSTERIOUS_OLD_MAN_MAZE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MYSTERIOUS_OLD_MAN_MAZE" });
  static REGION_MYTHS_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_MYTHS_GUILD" });
  static REGION_NATURE_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_NATURE_ALTAR" });
  static REGION_NECROPOLIS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_NECROPOLIS" });
  static REGION_NORTHERN_TUNDRAS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_NORTHERN_TUNDRAS" });
  static REGION_OBSERVATORY = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_OBSERVATORY" });
  static REGION_ODD_ONE_OUT = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ODD_ONE_OUT" });
  static REGION_ORTUS_FARM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_ORTUS_FARM" });
  static REGION_OTTOS_GROTTO = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_OTTOS_GROTTO" });
  static REGION_OURANIA_HUNTER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_OURANIA_HUNTER" });
  static REGION_PIRATES_COVE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_PIRATES_COVE" });
  static REGION_PISCATORIS_HUNTER_AREA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_PISCATORIS_HUNTER_AREA" });
  static REGION_POH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_POH" });
  static REGION_POISON_WASTE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_POISON_WASTE" });
  static REGION_PORT_TYRAS = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_PORT_TYRAS" });
  static REGION_PURO_PURO = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_PURO_PURO" });
  static REGION_QUARRY = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_QUARRY" });
  static REGION_RALOS_RISE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RALOS_RISE" });
  static REGION_RANGING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RANGING_GUILD" });
  static REGION_RATCATCHERS_MANSION = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RATCATCHERS_MANSION" });
  static REGION_RUINS_OF_UNKAH = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RUINS_OF_UNKAH" });
  static REGION_RUINS_OF_ULLEK = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RUINS_OF_ULLEK" });
  static REGION_RUNE_ESSENCE_MINE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_RUNE_ESSENCE_MINE" });
  static REGION_SCAPERUNE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SCAPERUNE" });
  static REGION_SEA_SPIRIT_DOCK = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SEA_SPIRIT_DOCK" });
  static REGION_SHIP_YARD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SHIP_YARD" });
  static REGION_SILVAREA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SILVAREA" });
  static REGION_SINCLAR_MANSION = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SINCLAR_MANSION" });
  static REGION_SLAYER_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SLAYER_TOWER" });
  static REGION_SOUL_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SOUL_ALTAR" });
  static REGION_STRANGLEWOOD_TEMPLE = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_STRANGLEWOOD_TEMPLE" });
  static REGION_SUNSET_COAST = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_SUNSET_COAST" });
  static REGION_THE_SCAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_THE_SCAR" });
  static REGION_THE_STRANGLEWOOD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_THE_STRANGLEWOOD" });
  static REGION_TROLL_ARENA = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_TROLL_ARENA" });
  static REGION_TROLLHEIM = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_TROLLHEIM" });
  static REGION_TROLLWEISS_MTN = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_TROLLWEISS_MTN" });
  static REGION_TUTORIAL_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_TUTORIAL_ISLAND" });
  static REGION_UNDERWATER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_UNDERWATER" });
  static REGION_WATER_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WATER_ALTAR" });
  static REGION_WATERBIRTH_ISLAND = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WATERBIRTH_ISLAND" });
  static REGION_WINTERTODT_CAMP = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WINTERTODT_CAMP" });
  static REGION_WIZARDS_TOWER = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WIZARDS_TOWER" });
  static REGION_WOODCUTTING_GUILD = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WOODCUTTING_GUILD" });
  static REGION_WRATH_ALTAR = Object.assign(new DiscordGameEventType(), { __enumName: "REGION_WRATH_ALTAR" });
  name() { return this.__enumName; }
  static values() { return [DiscordGameEventType.IN_MENU, DiscordGameEventType.IN_GAME, DiscordGameEventType.PLAYING_DEADMAN, DiscordGameEventType.PLAYING_PVP, DiscordGameEventType.TRAINING_ATTACK, DiscordGameEventType.TRAINING_DEFENCE, DiscordGameEventType.TRAINING_STRENGTH, DiscordGameEventType.TRAINING_HITPOINTS, DiscordGameEventType.TRAINING_SLAYER, DiscordGameEventType.TRAINING_RANGED, DiscordGameEventType.TRAINING_MAGIC, DiscordGameEventType.TRAINING_PRAYER, DiscordGameEventType.TRAINING_COOKING, DiscordGameEventType.TRAINING_WOODCUTTING, DiscordGameEventType.TRAINING_FLETCHING, DiscordGameEventType.TRAINING_FISHING, DiscordGameEventType.TRAINING_FIREMAKING, DiscordGameEventType.TRAINING_CRAFTING, DiscordGameEventType.TRAINING_SMITHING, DiscordGameEventType.TRAINING_MINING, DiscordGameEventType.TRAINING_HERBLORE, DiscordGameEventType.TRAINING_AGILITY, DiscordGameEventType.TRAINING_THIEVING, DiscordGameEventType.TRAINING_FARMING, DiscordGameEventType.TRAINING_RUNECRAFT, DiscordGameEventType.TRAINING_HUNTER, DiscordGameEventType.TRAINING_CONSTRUCTION, DiscordGameEventType.TRAINING_SAILING, DiscordGameEventType.BOSS_ABYSSAL_SIRE, DiscordGameEventType.BOSS_ARAXXOR, DiscordGameEventType.BOSS_CERBERUS, DiscordGameEventType.BOSS_COMMANDER_ZILYANA, DiscordGameEventType.BOSS_CORP, DiscordGameEventType.BOSS_DKS, DiscordGameEventType.BOSS_DUKE_SUCELLUS, DiscordGameEventType.BOSS_GENERAL_GRAARDOR, DiscordGameEventType.BOSS_GIANT_MOLE, DiscordGameEventType.BOSS_GROTESQUE_GUARDIANS, DiscordGameEventType.BOSS_HESPORI, DiscordGameEventType.BOSS_HYDRA, DiscordGameEventType.BOSS_KQ, DiscordGameEventType.BOSS_KRAKEN, DiscordGameEventType.BOSS_KREEARRA, DiscordGameEventType.BOSS_KRIL_TSUTSAROTH, DiscordGameEventType.BOSS_NEX, DiscordGameEventType.BOSS_NIGHTMARE, DiscordGameEventType.BOSS_PHANTOM_MUSPAH, DiscordGameEventType.BOSS_SARACHNIS, DiscordGameEventType.BOSS_SKOTIZO, DiscordGameEventType.BOSS_SMOKE_DEVIL, DiscordGameEventType.BOSS_TEMPOROSS, DiscordGameEventType.BOSS_THE_LEVIATHAN, DiscordGameEventType.BOSS_THE_ROYAL_TITANS, DiscordGameEventType.BOSS_THE_WHISPERER, DiscordGameEventType.BOSS_VARDORVIS, DiscordGameEventType.BOSS_VORKATH, DiscordGameEventType.BOSS_WINTERTODT, DiscordGameEventType.BOSS_YAMA, DiscordGameEventType.BOSS_ZALCANO, DiscordGameEventType.BOSS_ZULRAH, DiscordGameEventType.CITY_AL_KHARID, DiscordGameEventType.CITY_ARCEUUS_HOUSE, DiscordGameEventType.CITY_ARDOUGNE, DiscordGameEventType.CITY_BANDIT_CAMP, DiscordGameEventType.CITY_BARBARIAN_OUTPOST, DiscordGameEventType.CITY_BARBARIAN_VILLAGE, DiscordGameEventType.CITY_BEDABIN_CAMP, DiscordGameEventType.CITY_BRIMHAVEN, DiscordGameEventType.CITY_BURGH_DE_ROTT, DiscordGameEventType.CITY_BURTHORPE, DiscordGameEventType.CITY_CAM_TORUM, DiscordGameEventType.CITY_CANIFIS, DiscordGameEventType.CITY_CATHERBY, DiscordGameEventType.CITY_CIVITAS_ILLA_FORTIS, DiscordGameEventType.CITY_CORSAIR_COVE, DiscordGameEventType.CITY_DARKMEYER, DiscordGameEventType.CITY_DORGESH_KAAN, DiscordGameEventType.CITY_DRAYNOR, DiscordGameEventType.CITY_EDGEVILLE, DiscordGameEventType.CITY_ENTRANA, DiscordGameEventType.CITY_ETCETERIA, DiscordGameEventType.CITY_FALADOR, DiscordGameEventType.CITY_GUTANOTH, DiscordGameEventType.CITY_GWENITH, DiscordGameEventType.CITY_HOSIDIUS_HOUSE, DiscordGameEventType.CITY_JATIZSO, DiscordGameEventType.CITY_KELDAGRIM, DiscordGameEventType.CITY_LANDS_END, DiscordGameEventType.CITY_LASSAR_UNDERCITY, DiscordGameEventType.CITY_LLETYA, DiscordGameEventType.CITY_LOVAKENGJ_HOUSE, DiscordGameEventType.CITY_LUMBRIDGE, DiscordGameEventType.CITY_LUNAR_ISLE, DiscordGameEventType.CITY_MARIM, DiscordGameEventType.CITY_MEIYERDITCH, DiscordGameEventType.CITY_MENAPHOS, DiscordGameEventType.CITY_MISCELLANIA, DiscordGameEventType.CITY_MOR_UL_REK, DiscordGameEventType.CITY_MORTTON, DiscordGameEventType.CITY_MOS_LE_HARMLESS, DiscordGameEventType.CITY_MOUNT_KARUULM, DiscordGameEventType.CITY_MOUNTAIN_CAMP, DiscordGameEventType.CITY_MYNYDD, DiscordGameEventType.CITY_NARDAH, DiscordGameEventType.CITY_NEITIZNOT, DiscordGameEventType.CITY_PISCARILIUS_HOUSE, DiscordGameEventType.CITY_PISCATORIS, DiscordGameEventType.CITY_POLLNIVNEACH, DiscordGameEventType.CITY_PORT_KHAZARD, DiscordGameEventType.CITY_PORT_PHASMATYS, DiscordGameEventType.CITY_PORT_SARIM, DiscordGameEventType.CITY_PRIFDDINAS, DiscordGameEventType.CITY_RELLEKKA, DiscordGameEventType.CITY_RIMMINGTON, DiscordGameEventType.CITY_SEERS_VILLAGE, DiscordGameEventType.CITY_SHAYZIEN_HOUSE, DiscordGameEventType.CITY_SHILO_VILLAGE, DiscordGameEventType.CITY_SLEPE, DiscordGameEventType.CITY_SOPHANEM, DiscordGameEventType.CITY_TAI_BWO_WANNAI, DiscordGameEventType.CITY_TAVERLEY, DiscordGameEventType.CITY_TREE_GNOME_STRONGHOLD, DiscordGameEventType.CITY_TREE_GNOME_VILLAGE, DiscordGameEventType.CITY_TROLL_STRONGHOLD, DiscordGameEventType.CITY_UZER, DiscordGameEventType.CITY_UZER_OASIS, DiscordGameEventType.CITY_VARROCK, DiscordGameEventType.CITY_VER_SINHAZA, DiscordGameEventType.CITY_VOID_OUTPOST, DiscordGameEventType.CITY_WEISS, DiscordGameEventType.CITY_WITCHHAVEN, DiscordGameEventType.CITY_YANILLE, DiscordGameEventType.CITY_ZANARIS, DiscordGameEventType.CITY_ZULANDRA, DiscordGameEventType.DUNGEON_ABANDONED_MINE, DiscordGameEventType.DUNGEON_AH_ZA_RHOON, DiscordGameEventType.DUNGEON_ANCIENT_CAVERN, DiscordGameEventType.DUNGEON_APE_ATOLL, DiscordGameEventType.DUNGEON_APE_ATOLL_BANANA_PLANTATION, DiscordGameEventType.DUNGEON_ARDY_BASEMENT, DiscordGameEventType.DUNGEON_ARDY_SEWERS, DiscordGameEventType.DUNGEON_ASGARNIAN_ICE_CAVES, DiscordGameEventType.DUNGEON_BERVIRIUS_TOMB, DiscordGameEventType.DUNGEON_BRIMHAVEN, DiscordGameEventType.DUNGEON_BRINE_RAT_CAVERN, DiscordGameEventType.DUNGEON_CATACOMBS_OF_KOUREND, DiscordGameEventType.DUNGEON_CHAMPIONS_CHALLENGE, DiscordGameEventType.DUNGEON_CHAOS_DRUID_TOWER, DiscordGameEventType.DUNGEON_CHASM_OF_FIRE, DiscordGameEventType.DUNGEON_CHASM_OF_TEARS, DiscordGameEventType.DUNGEON_CHINCHOMPA, DiscordGameEventType.DUNGEON_CIVITAS_ILLA_FORTIS, DiscordGameEventType.DUNGEON_CLOCK_TOWER, DiscordGameEventType.DUNGEON_CORSAIR_COVE, DiscordGameEventType.DUNGEON_CRABCLAW_CAVES, DiscordGameEventType.DUNGEON_CRANDOR, DiscordGameEventType.DUNGEON_CRASH_SITE_CAVERN, DiscordGameEventType.DUNGEON_CRUMBLING_TOWER, DiscordGameEventType.DUNGEON_DAEYALT_ESSENCE_MINE, DiscordGameEventType.DUNGEON_DIGSITE, DiscordGameEventType.DUNGEON_DORGESHKAAN, DiscordGameEventType.DUNGEON_DORGESHUUN_MINES, DiscordGameEventType.DUNGEON_DRAYNOR_SEWERS, DiscordGameEventType.DUNGEON_DWARVEN_MINES, DiscordGameEventType.DUNGEON_EAGLES_PEAK, DiscordGameEventType.DUNGEON_ECTOFUNTUS, DiscordGameEventType.DUNGEON_EDGEVILLE, DiscordGameEventType.DUNGEON_ELEMENTAL_WORKSHOP, DiscordGameEventType.DUNGEON_ELVEN_RABBIT_CAVE, DiscordGameEventType.DUNGEON_ENAKHRAS_TEMPLE, DiscordGameEventType.DUNGEON_EVIL_CHICKENS_LAIR, DiscordGameEventType.DUNGEON_EXPERIMENT_CAVE, DiscordGameEventType.DUNGEON_FEROX_ENCLAVE, DiscordGameEventType.DUNGEON_FORTHOS, DiscordGameEventType.DUNGEON_FREMENNIK_SLAYER, DiscordGameEventType.DUNGEON_GLARIALS_TOMB, DiscordGameEventType.DUNGEON_GOBLIN_CAVE, DiscordGameEventType.DUNGEON_GRAND_TREE_TUNNELS, DiscordGameEventType.DUNGEON_HAM_HIDEOUT, DiscordGameEventType.DUNGEON_HAM_STORE_ROOM, DiscordGameEventType.DUNGEON_HEROES_GUILD, DiscordGameEventType.DUNGEON_IORWERTH, DiscordGameEventType.DUNGEON_ISLE_OF_SOULS, DiscordGameEventType.DUNGEON_JATIZSO_MINES, DiscordGameEventType.DUNGEON_JIGGIG_BURIAL_TOMB, DiscordGameEventType.DUNGEON_JOGRE, DiscordGameEventType.DUNGEON_KARAMJA, DiscordGameEventType.DUNGEON_KARUULM, DiscordGameEventType.DUNGEON_KGP_HEADQUARTERS, DiscordGameEventType.DUNGEON_KRUK, DiscordGameEventType.DUNGEON_LEGENDS_GUILD, DiscordGameEventType.DUNGEON_LIGHTHOUSE, DiscordGameEventType.DUNGEON_LIZARDMAN_CAVES, DiscordGameEventType.DUNGEON_LIZARDMAN_TEMPLE, DiscordGameEventType.DUNGEON_LUMBRIDGE_SWAMP_CAVES, DiscordGameEventType.DUNGEON_LUNAR_ISLE_MINE, DiscordGameEventType.DUNGEON_MANIACAL_HUNTER, DiscordGameEventType.DUNGEON_MEIYERDITCH_MINE, DiscordGameEventType.DUNGEON_MISCELLANIA, DiscordGameEventType.DUNGEON_MOGRE_CAMP, DiscordGameEventType.DUNGEON_MOS_LE_HARMLESS_CAVES, DiscordGameEventType.DUNGEON_MOTHERLODE_MINE, DiscordGameEventType.DUNGEON_MOURNER_TUNNELS, DiscordGameEventType.DUNGEON_MOUSE_HOLE, DiscordGameEventType.DUNGEON_MEIYERDITCH_LABORATORIES, DiscordGameEventType.DUNGEON_MYREQUE, DiscordGameEventType.DUNGEON_MYTHS_GUILD, DiscordGameEventType.DUNGEON_OBSERVATORY, DiscordGameEventType.DUNGEON_OGRE_ENCLAVE, DiscordGameEventType.DUNGEON_OURANIA, DiscordGameEventType.DUNGEON_QUIDAMORTEM_CAVE, DiscordGameEventType.DUNGEON_RASHILIYIAS_TOMB, DiscordGameEventType.DUNGEON_RUINS_OF_CAMDOZAAL, DiscordGameEventType.DUNGEON_SALT_MINE, DiscordGameEventType.DUNGEON_SARADOMINSHRINE, DiscordGameEventType.DUNGEON_SHADE_CATACOMBS, DiscordGameEventType.DUNGEON_SHADOW, DiscordGameEventType.DUNGEON_SHAYZIEN_CRYPTS, DiscordGameEventType.DUNGEON_SISTERHOOD_SANCTUARY, DiscordGameEventType.DUNGEON_SMOKE, DiscordGameEventType.DUNGEON_SOPHANEM, DiscordGameEventType.DUNGEON_SOURHOG_CAVE, DiscordGameEventType.DUNGEON_STRONGHOLD_SECURITY, DiscordGameEventType.DUNGEON_STRONGHOLD_SLAYER, DiscordGameEventType.DUNGEON_TARNS_LAIR, DiscordGameEventType.DUNGEON_TAVERLEY, DiscordGameEventType.DUNGEON_TEMPLE_OF_IKOV, DiscordGameEventType.DUNGEON_TEMPLE_OF_LIGHT, DiscordGameEventType.DUNGEON_TEMPLE_OF_MARIMBO, DiscordGameEventType.DUNGEON_THE_BURROW, DiscordGameEventType.DUNGEON_THE_WARRENS, DiscordGameEventType.DUNGEON_TOLNA, DiscordGameEventType.DUNGEON_TOWER_OF_LIFE, DiscordGameEventType.DUNGEON_TRAHAEARN_MINE, DiscordGameEventType.DUNGEON_TUNNEL_OF_CHAOS, DiscordGameEventType.DUNGEON_UNDERGROUND_PASS, DiscordGameEventType.DUNGEON_VARROCKSEWERS, DiscordGameEventType.DUNGEON_VIYELDI_CAVES, DiscordGameEventType.DUNGEON_WARRIORS_GUILD, DiscordGameEventType.DUNGEON_WATER_RAVINE, DiscordGameEventType.DUNGEON_WATERBIRTH, DiscordGameEventType.DUNGEON_WATERFALL, DiscordGameEventType.DUNGEON_WEREWOLF_AGILITY, DiscordGameEventType.DUNGEON_WHITE_WOLF_MOUNTAIN_CAVES, DiscordGameEventType.DUNGEON_WITCHAVEN_SHRINE, DiscordGameEventType.DUNGEON_WIZARDS_TOWER, DiscordGameEventType.DUNGEON_WOODCUTTING_GUILD, DiscordGameEventType.DUNGEON_WYVERN_CAVE, DiscordGameEventType.DUNGEON_YANILLE_AGILITY, DiscordGameEventType.MG_ARDOUGNE_RAT_PITS, DiscordGameEventType.MG_BARBARIAN_ASSAULT, DiscordGameEventType.MG_BARROWS, DiscordGameEventType.MG_BLAST_FURNACE, DiscordGameEventType.MG_BRIMHAVEN_AGILITY_ARENA, DiscordGameEventType.MG_BURTHORPE_GAMES_ROOM, DiscordGameEventType.MG_CASTLE_WARS, DiscordGameEventType.MG_CLAN_WARS, DiscordGameEventType.MG_EMIRS_ARENA, DiscordGameEventType.MG_FISHING_TRAWLER, DiscordGameEventType.MG_FORTIS_COLOSSEUM, DiscordGameEventType.MG_FORTIS_COLOSSEUM_LOBBY, DiscordGameEventType.MG_GAUNTLET, DiscordGameEventType.MG_CORRUPTED_GAUNTLET, DiscordGameEventType.MG_GIANTS_FOUNDRY, DiscordGameEventType.MG_GUARDIANS_OF_THE_RIFT, DiscordGameEventType.MG_HALLOWED_SEPULCHRE, DiscordGameEventType.MG_INFERNO, DiscordGameEventType.MG_KELDAGRIM_RAT_PITS, DiscordGameEventType.MG_LAST_MAN_STANDING_DESERTED_ISLAND, DiscordGameEventType.MG_LAST_MAN_STANDING_WILD_VARROCK, DiscordGameEventType.MG_MAGE_TRAINING_ARENA, DiscordGameEventType.MG_NIGHTMARE_ZONE, DiscordGameEventType.MG_PEST_CONTROL, DiscordGameEventType.MG_PORT_SARIM_RAT_PITS, DiscordGameEventType.MG_PYRAMID_PLUNDER, DiscordGameEventType.MG_ROGUES_DEN, DiscordGameEventType.MG_SORCERESS_GARDEN, DiscordGameEventType.MG_SOUL_WARS, DiscordGameEventType.MG_TEMPLE_TREKKING, DiscordGameEventType.MG_TITHE_FARM, DiscordGameEventType.MG_TROUBLE_BREWING, DiscordGameEventType.MG_TZHAAR_FIGHT_CAVES, DiscordGameEventType.MG_TZHAAR_FIGHT_PITS, DiscordGameEventType.MG_VARROCK_RAT_PITS, DiscordGameEventType.MG_VOLCANIC_MINE, DiscordGameEventType.RAIDS_CHAMBERS_OF_XERIC, DiscordGameEventType.RAIDS_THEATRE_OF_BLOOD, DiscordGameEventType.RAIDS_TOMBS_OF_AMASCUT, DiscordGameEventType.RAIDS_THE_FRACTURED_ARCHIVE, DiscordGameEventType.RAIDS_JALTEVAS_PYRAMID, DiscordGameEventType.RAIDS_OSMUMTENS_BURIAL_CHAMBER, DiscordGameEventType.REGION_ABYSSAL_AREA, DiscordGameEventType.REGION_ABYSSAL_NEXUS, DiscordGameEventType.REGION_AGILITY_PYRAMID, DiscordGameEventType.REGION_AIR_ALTAR, DiscordGameEventType.REGION_AL_KHARID_MINE, DiscordGameEventType.REGION_ANCIENT_VAULT, DiscordGameEventType.REGION_APE_ATOLL, DiscordGameEventType.REGION_ARANDAR, DiscordGameEventType.REGION_ASGARNIA, DiscordGameEventType.REGION_AVIUM_SAVANNAH, DiscordGameEventType.REGION_BATTLEFIELD, DiscordGameEventType.REGION_BATTLEFRONT, DiscordGameEventType.REGION_BLAST_MINE, DiscordGameEventType.REGION_BODY_ALTAR, DiscordGameEventType.REGION_CHAOS_ALTAR, DiscordGameEventType.REGION_COSMIC_ALTAR, DiscordGameEventType.REGION_COSMIC_ENTITYS_PLANE, DiscordGameEventType.REGION_CRABCLAW_ISLE, DiscordGameEventType.REGION_CRAFTING_GUILD, DiscordGameEventType.REGION_CRANDOR, DiscordGameEventType.REGION_CRASH_ISLAND, DiscordGameEventType.REGION_DARK_ALTAR, DiscordGameEventType.REGION_DEATH_ALTAR, DiscordGameEventType.REGION_DEATH_PLATEAU, DiscordGameEventType.REGION_DENSE_ESSENCE, DiscordGameEventType.REGION_DESERT_PLATEAU, DiscordGameEventType.REGION_DIGSITE, DiscordGameEventType.REGION_DRAGONTOOTH, DiscordGameEventType.REGION_DRAYNOR_MANOR, DiscordGameEventType.REGION_DRILL_SERGEANT, DiscordGameEventType.REGION_EAGLES_PEAK, DiscordGameEventType.REGION_EARTH_ALTAR, DiscordGameEventType.REGION_ENCHANTED_VALLEY, DiscordGameEventType.REGION_EVIL_TWIN, DiscordGameEventType.REGION_EXAM_CENTRE, DiscordGameEventType.REGION_FALADOR_FARM, DiscordGameEventType.REGION_FARMING_GUILD, DiscordGameEventType.REGION_FELDIP_HILLS, DiscordGameEventType.REGION_FENKENSTRAIN, DiscordGameEventType.REGION_FIGHT_ARENA, DiscordGameEventType.REGION_FIRE_ALTAR, DiscordGameEventType.REGION_FISHER_REALM, DiscordGameEventType.REGION_FISHING_GUILD, DiscordGameEventType.REGION_FISHING_PLATFORM, DiscordGameEventType.REGION_FORSAKEN_TOWER, DiscordGameEventType.REGION_FOSSIL_ISLAND, DiscordGameEventType.REGION_FREAKY_FORESTER, DiscordGameEventType.REGION_FREMENNIK, DiscordGameEventType.REGION_FREMENNIK_ISLES, DiscordGameEventType.REGION_FROGLAND, DiscordGameEventType.REGION_GALVEK_SHIPWRECKS, DiscordGameEventType.REGION_GHORROCK_DUNGEON, DiscordGameEventType.REGION_GORAKS_PLANE, DiscordGameEventType.REGION_GRAND_EXCHANGE, DiscordGameEventType.REGION_GWD, DiscordGameEventType.REGION_HARMONY, DiscordGameEventType.REGION_HAZELMERE, DiscordGameEventType.REGION_HUNTER_GUILD, DiscordGameEventType.REGION_ICE_PATH, DiscordGameEventType.REGION_ICEBERG, DiscordGameEventType.REGION_ICYENE_GRAVEYARD, DiscordGameEventType.REGION_ISAFDAR, DiscordGameEventType.REGION_ISLAND_OF_STONE, DiscordGameEventType.REGION_ISLE_OF_SOULS, DiscordGameEventType.REGION_JIGGIG, DiscordGameEventType.REGION_KANDARIN, DiscordGameEventType.REGION_KARAMJA, DiscordGameEventType.REGION_KEBOS_LOWLANDS, DiscordGameEventType.REGION_KEBOS_SWAMP, DiscordGameEventType.REGION_KHARAZI_JUNGLE, DiscordGameEventType.REGION_KHARIDIAN_DESERT, DiscordGameEventType.REGION_KILLERWATT_PLANE, DiscordGameEventType.REGION_KOUREND, DiscordGameEventType.REGION_KOUREND_WOODLAND, DiscordGameEventType.REGION_LAW_ALTAR, DiscordGameEventType.REGION_LEGENDS_GUILD, DiscordGameEventType.REGION_LIGHTHOUSE, DiscordGameEventType.REGION_LITHKREN, DiscordGameEventType.REGION_LUMBRIDGE_SWAMP, DiscordGameEventType.REGION_MAX_ISLAND, DiscordGameEventType.REGION_MCGRUBORS_WOOD, DiscordGameEventType.REGION_MIME_STAGE, DiscordGameEventType.REGION_MIND_ALTAR, DiscordGameEventType.REGION_MISTHALIN, DiscordGameEventType.REGION_MOLCH, DiscordGameEventType.REGION_MOLCH_ISLAND, DiscordGameEventType.REGION_MORYTANIA, DiscordGameEventType.REGION_MOUNT_QUIDAMORTEM, DiscordGameEventType.REGION_MR_MORDAUTS_CLASSROOM, DiscordGameEventType.REGION_MUDSKIPPER, DiscordGameEventType.REGION_MYSTERIOUS_OLD_MAN_MAZE, DiscordGameEventType.REGION_MYTHS_GUILD, DiscordGameEventType.REGION_NATURE_ALTAR, DiscordGameEventType.REGION_NECROPOLIS, DiscordGameEventType.REGION_NORTHERN_TUNDRAS, DiscordGameEventType.REGION_OBSERVATORY, DiscordGameEventType.REGION_ODD_ONE_OUT, DiscordGameEventType.REGION_ORTUS_FARM, DiscordGameEventType.REGION_OTTOS_GROTTO, DiscordGameEventType.REGION_OURANIA_HUNTER, DiscordGameEventType.REGION_PIRATES_COVE, DiscordGameEventType.REGION_PISCATORIS_HUNTER_AREA, DiscordGameEventType.REGION_POH, DiscordGameEventType.REGION_POISON_WASTE, DiscordGameEventType.REGION_PORT_TYRAS, DiscordGameEventType.REGION_PURO_PURO, DiscordGameEventType.REGION_QUARRY, DiscordGameEventType.REGION_RALOS_RISE, DiscordGameEventType.REGION_RANGING_GUILD, DiscordGameEventType.REGION_RATCATCHERS_MANSION, DiscordGameEventType.REGION_RUINS_OF_UNKAH, DiscordGameEventType.REGION_RUINS_OF_ULLEK, DiscordGameEventType.REGION_RUNE_ESSENCE_MINE, DiscordGameEventType.REGION_SCAPERUNE, DiscordGameEventType.REGION_SEA_SPIRIT_DOCK, DiscordGameEventType.REGION_SHIP_YARD, DiscordGameEventType.REGION_SILVAREA, DiscordGameEventType.REGION_SINCLAR_MANSION, DiscordGameEventType.REGION_SLAYER_TOWER, DiscordGameEventType.REGION_SOUL_ALTAR, DiscordGameEventType.REGION_STRANGLEWOOD_TEMPLE, DiscordGameEventType.REGION_SUNSET_COAST, DiscordGameEventType.REGION_THE_SCAR, DiscordGameEventType.REGION_THE_STRANGLEWOOD, DiscordGameEventType.REGION_TROLL_ARENA, DiscordGameEventType.REGION_TROLLHEIM, DiscordGameEventType.REGION_TROLLWEISS_MTN, DiscordGameEventType.REGION_TUTORIAL_ISLAND, DiscordGameEventType.REGION_UNDERWATER, DiscordGameEventType.REGION_WATER_ALTAR, DiscordGameEventType.REGION_WATERBIRTH_ISLAND, DiscordGameEventType.REGION_WINTERTODT_CAMP, DiscordGameEventType.REGION_WIZARDS_TOWER, DiscordGameEventType.REGION_WOODCUTTING_GUILD, DiscordGameEventType.REGION_WRATH_ALTAR]; }

  static FROM_REGION;
  imageKey;
  state;
  details;
  priority = 0;
  shouldClear;
  shouldTimeout;
  shouldRestart;
  shouldBeCleared = true;
  discordAreaType;
  regionIds = 0;

  getImageKey() {
    return this.imageKey;
  }

  setImageKey(v) {
    this.imageKey = v;
  }

  getState() {
    return this.state;
  }

  setState(v) {
    this.state = v;
  }

  getDetails() {
    return this.details;
  }

  setDetails(v) {
    this.details = v;
  }

  getPriority() {
    return this.priority;
  }

  setPriority(v) {
    this.priority = v;
  }

  isShouldClear() {
    return this.shouldClear;
  }

  setShouldClear(v) {
    this.shouldClear = v;
  }

  isShouldTimeout() {
    return this.shouldTimeout;
  }

  setShouldTimeout(v) {
    this.shouldTimeout = v;
  }

  isShouldRestart() {
    return this.shouldRestart;
  }

  setShouldRestart(v) {
    this.shouldRestart = v;
  }

  isShouldBeCleared() {
    return this.shouldBeCleared;
  }

  setShouldBeCleared(v) {
    this.shouldBeCleared = v;
  }

  getDiscordAreaType() {
    return this.discordAreaType;
  }

  setDiscordAreaType(v) {
    this.discordAreaType = v;
  }

  getRegionIds() {
    return this.regionIds;
  }

  setRegionIds(v) {
    this.regionIds = v;
  }

  static __fieldAnns = {
    imageKey: { type: "String", anns: ["Nullable"], ctor: () => String },
    state: { type: "String", anns: ["Nullable"], ctor: () => String },
    details: { type: "String", anns: ["Nullable"], ctor: () => String },
    discordAreaType: { type: "DiscordAreaType", anns: ["Nullable"], ctor: () => DiscordAreaType },
    regionIds: { type: "int", anns: ["Nullable"] },
  };

  static __ctorParams = {
    1: [{ type: "Skill", ctor: () => Skill }],
    2: [{ type: "Skill", ctor: () => Skill }, { type: "int" }],
    3: [{ type: "String", ctor: () => String }, { type: "DiscordAreaType", ctor: () => DiscordAreaType }, { type: "int" }],
    6: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "boolean" }, { type: "boolean" }, { type: "boolean" }, { type: "boolean" }],
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Skill) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Skill && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof DiscordAreaType && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && typeof __args[2] === 'boolean' && typeof __args[3] === 'boolean' && typeof __args[4] === 'boolean' && typeof __args[5] === 'boolean') {
      __done = true;
      this.__ctor3(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor4(...__args);
    }
  }

  __ctor0(skill) {
    this.__ctor1(skill, 0);
  }

  __ctor1(skill, priority) {
    (this.details = DiscordGameEventType.training(skill));
    (this.priority = priority);
    (this.imageKey = DiscordGameEventType.imageKeyOf(skill));
    (this.shouldTimeout = true);
  }

  __ctor2(areaName, areaType, regionIds) {
    (this.state = DiscordGameEventType.exploring(areaType, areaName));
    (this.priority = (-2));
    (this.discordAreaType = areaType);
    (this.regionIds = regionIds);
    (this.shouldClear = true);
  }

  __ctor3(state, priority, shouldClear, shouldTimeout, shouldRestart, shouldBeCleared) {
    (this.state = state);
    (this.priority = priority);
    (this.shouldClear = shouldClear);
    (this.shouldTimeout = shouldTimeout);
    (this.shouldRestart = shouldRestart);
    (this.shouldBeCleared = shouldBeCleared);
  }

  __ctor4(state, priority) {
    this.__ctor3(state, priority, true, false, false, true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordGameEventType.__clinitDone) return;
    DiscordGameEventType.__clinitDone = true;
    let regionMapBuilder = new ImmutableMap.Builder();
    for (const discordGameEventType of DiscordGameEventType.values())
    {
      if ((discordGameEventType.getRegionIds() == null))
      {
        continue;
      }
      for (const region of discordGameEventType.getRegionIds())
      {
        regionMapBuilder.put(region, discordGameEventType);
      }
    }
    (DiscordGameEventType.FROM_REGION = regionMapBuilder.build());
  }

  static training(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Skill) return DiscordGameEventType.training$1(...__args);
      if (typeof __args[0] === 'string') return DiscordGameEventType.training$1(...__args);
    }
  }

  static training$1(skill) {
    DiscordGameEventType.__clinit();
    return DiscordGameEventType.training(skill.getName());
  }

  static training$1(what) {
    DiscordGameEventType.__clinit();
    return ("Training: " + what);
  }

  static imageKeyOf(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Skill) return DiscordGameEventType.imageKeyOf$1(...__args);
      if (typeof __args[0] === 'string') return DiscordGameEventType.imageKeyOf$1(...__args);
    }
  }

  static imageKeyOf$1(skill) {
    DiscordGameEventType.__clinit();
    return DiscordGameEventType.imageKeyOf(skill.getName().toLowerCase());
  }

  static imageKeyOf$1(what) {
    DiscordGameEventType.__clinit();
    return ("icon_" + what);
  }

  static exploring(areaType, areaName) {
    DiscordGameEventType.__clinit();
    return areaName;
  }

  static fromSkill(skill) {
    DiscordGameEventType.__clinit();
    switch (skill) {
      case (typeof ATTACK === 'undefined' ? null : ATTACK):
      case (typeof DEFENCE === 'undefined' ? null : DEFENCE):
      case (typeof STRENGTH === 'undefined' ? null : STRENGTH):
      case (typeof RANGED === 'undefined' ? null : RANGED):
      case (typeof PRAYER === 'undefined' ? null : PRAYER):
      case (typeof MAGIC === 'undefined' ? null : MAGIC):
      case (typeof COOKING === 'undefined' ? null : COOKING):
      case (typeof WOODCUTTING === 'undefined' ? null : WOODCUTTING):
      case (typeof FLETCHING === 'undefined' ? null : FLETCHING):
      case (typeof FISHING === 'undefined' ? null : FISHING):
      case (typeof FIREMAKING === 'undefined' ? null : FIREMAKING):
      case (typeof CRAFTING === 'undefined' ? null : CRAFTING):
      case (typeof SMITHING === 'undefined' ? null : SMITHING):
      case (typeof MINING === 'undefined' ? null : MINING):
      case (typeof HERBLORE === 'undefined' ? null : HERBLORE):
      case (typeof AGILITY === 'undefined' ? null : AGILITY):
      case (typeof THIEVING === 'undefined' ? null : THIEVING):
      case (typeof SLAYER === 'undefined' ? null : SLAYER):
      case (typeof FARMING === 'undefined' ? null : FARMING):
      case (typeof RUNECRAFT === 'undefined' ? null : RUNECRAFT):
      case (typeof HUNTER === 'undefined' ? null : HUNTER):
      case (typeof CONSTRUCTION === 'undefined' ? null : CONSTRUCTION):
      case (typeof SAILING === 'undefined' ? null : SAILING):
      default:
    }
  }

  static fromRegion(regionId) {
    DiscordGameEventType.__clinit();
    return DiscordGameEventType.FROM_REGION.get_(regionId);
  }

}

