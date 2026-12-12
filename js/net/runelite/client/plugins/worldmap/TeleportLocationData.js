import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { TeleportType } from './TeleportType.js';

export class TeleportLocationData {
  static VARROCK = Object.assign(new TeleportLocationData(), { __enumName: "VARROCK" });
  static VARROCK_GE = Object.assign(new TeleportLocationData(), { __enumName: "VARROCK_GE" });
  static LUMBRIDGE = Object.assign(new TeleportLocationData(), { __enumName: "LUMBRIDGE" });
  static FALADOR = Object.assign(new TeleportLocationData(), { __enumName: "FALADOR" });
  static CAMELOT = Object.assign(new TeleportLocationData(), { __enumName: "CAMELOT" });
  static CAMELOT_BANK = Object.assign(new TeleportLocationData(), { __enumName: "CAMELOT_BANK" });
  static KOUREND = Object.assign(new TeleportLocationData(), { __enumName: "KOUREND" });
  static ARDOUGNE = Object.assign(new TeleportLocationData(), { __enumName: "ARDOUGNE" });
  static CIVITAS_ILLA_FORTIS = Object.assign(new TeleportLocationData(), { __enumName: "CIVITAS_ILLA_FORTIS" });
  static WATCHTOWER = Object.assign(new TeleportLocationData(), { __enumName: "WATCHTOWER" });
  static WATCHTOWER_YANILLE = Object.assign(new TeleportLocationData(), { __enumName: "WATCHTOWER_YANILLE" });
  static TROLLHEIM = Object.assign(new TeleportLocationData(), { __enumName: "TROLLHEIM" });
  static APE_ATOLL = Object.assign(new TeleportLocationData(), { __enumName: "APE_ATOLL" });
  static PADDEWWA = Object.assign(new TeleportLocationData(), { __enumName: "PADDEWWA" });
  static SENNTISTEN = Object.assign(new TeleportLocationData(), { __enumName: "SENNTISTEN" });
  static KHARYRLL = Object.assign(new TeleportLocationData(), { __enumName: "KHARYRLL" });
  static LASSAR = Object.assign(new TeleportLocationData(), { __enumName: "LASSAR" });
  static DAREEYAK = Object.assign(new TeleportLocationData(), { __enumName: "DAREEYAK" });
  static CARRALLANGER = Object.assign(new TeleportLocationData(), { __enumName: "CARRALLANGER" });
  static ANNAKARL = Object.assign(new TeleportLocationData(), { __enumName: "ANNAKARL" });
  static GHORROCK = Object.assign(new TeleportLocationData(), { __enumName: "GHORROCK" });
  static MOONCLAN = Object.assign(new TeleportLocationData(), { __enumName: "MOONCLAN" });
  static OURANIA = Object.assign(new TeleportLocationData(), { __enumName: "OURANIA" });
  static WATERBIRTH = Object.assign(new TeleportLocationData(), { __enumName: "WATERBIRTH" });
  static BARBARIAN = Object.assign(new TeleportLocationData(), { __enumName: "BARBARIAN" });
  static KHAZARD = Object.assign(new TeleportLocationData(), { __enumName: "KHAZARD" });
  static FISHING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "FISHING_GUILD" });
  static CATHERBY = Object.assign(new TeleportLocationData(), { __enumName: "CATHERBY" });
  static ICE_PLATEAU = Object.assign(new TeleportLocationData(), { __enumName: "ICE_PLATEAU" });
  static ARCEUUS_LIBRARY = Object.assign(new TeleportLocationData(), { __enumName: "ARCEUUS_LIBRARY" });
  static DRAYNOR_MANOR = Object.assign(new TeleportLocationData(), { __enumName: "DRAYNOR_MANOR" });
  static BATTLEFRONT = Object.assign(new TeleportLocationData(), { __enumName: "BATTLEFRONT" });
  static MIND_ALTAR = Object.assign(new TeleportLocationData(), { __enumName: "MIND_ALTAR" });
  static SALVE_GRAVEYARD = Object.assign(new TeleportLocationData(), { __enumName: "SALVE_GRAVEYARD" });
  static FENKENSTRAINS_CASTLE = Object.assign(new TeleportLocationData(), { __enumName: "FENKENSTRAINS_CASTLE" });
  static WEST_ARDOUGNE = Object.assign(new TeleportLocationData(), { __enumName: "WEST_ARDOUGNE" });
  static HARMONY_ISLAND = Object.assign(new TeleportLocationData(), { __enumName: "HARMONY_ISLAND" });
  static CEMETERY = Object.assign(new TeleportLocationData(), { __enumName: "CEMETERY" });
  static BARROWS = Object.assign(new TeleportLocationData(), { __enumName: "BARROWS" });
  static APE_ATOLL_ARCEUUS = Object.assign(new TeleportLocationData(), { __enumName: "APE_ATOLL_ARCEUUS" });
  static BARBARIAN_ASSAULT = Object.assign(new TeleportLocationData(), { __enumName: "BARBARIAN_ASSAULT" });
  static BURTHORPE_GAMES_ROOM = Object.assign(new TeleportLocationData(), { __enumName: "BURTHORPE_GAMES_ROOM" });
  static TEARS_OF_GUTHIX = Object.assign(new TeleportLocationData(), { __enumName: "TEARS_OF_GUTHIX" });
  static CORPOREAL_BEAST = Object.assign(new TeleportLocationData(), { __enumName: "CORPOREAL_BEAST" });
  static WINTERTODT_CAMP = Object.assign(new TeleportLocationData(), { __enumName: "WINTERTODT_CAMP" });
  static EMIRS_ARENA = Object.assign(new TeleportLocationData(), { __enumName: "EMIRS_ARENA" });
  static FEROX_ENCLAVE = Object.assign(new TeleportLocationData(), { __enumName: "FEROX_ENCLAVE" });
  static CASTLE_WARS = Object.assign(new TeleportLocationData(), { __enumName: "CASTLE_WARS" });
  static FORTIS_COLOSSEUM = Object.assign(new TeleportLocationData(), { __enumName: "FORTIS_COLOSSEUM" });
  static WARRIORS_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "WARRIORS_GUILD" });
  static CHAMPIONS_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "CHAMPIONS_GUILD" });
  static EDGEVILLE_MONASTERY = Object.assign(new TeleportLocationData(), { __enumName: "EDGEVILLE_MONASTERY" });
  static RANGING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "RANGING_GUILD" });
  static FISHING_GUILD_NECK = Object.assign(new TeleportLocationData(), { __enumName: "FISHING_GUILD_NECK" });
  static MINING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "MINING_GUILD" });
  static CRAFTING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "CRAFTING_GUILD" });
  static COOKING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "COOKING_GUILD" });
  static WOODCUTTING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "WOODCUTTING_GUILD" });
  static FARMING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "FARMING_GUILD" });
  static EDGEVILLE = Object.assign(new TeleportLocationData(), { __enumName: "EDGEVILLE" });
  static KARAMJA = Object.assign(new TeleportLocationData(), { __enumName: "KARAMJA" });
  static DRAYNOR_VILLAGE = Object.assign(new TeleportLocationData(), { __enumName: "DRAYNOR_VILLAGE" });
  static AL_KHARID = Object.assign(new TeleportLocationData(), { __enumName: "AL_KHARID" });
  static MISCELLANIA = Object.assign(new TeleportLocationData(), { __enumName: "MISCELLANIA" });
  static GRAND_EXCHANGE = Object.assign(new TeleportLocationData(), { __enumName: "GRAND_EXCHANGE" });
  static FALADOR_PARK = Object.assign(new TeleportLocationData(), { __enumName: "FALADOR_PARK" });
  static DONDAKAN = Object.assign(new TeleportLocationData(), { __enumName: "DONDAKAN" });
  static SLAYER_TOWER = Object.assign(new TeleportLocationData(), { __enumName: "SLAYER_TOWER" });
  static FREMENNIK_SLAYER_DUNGEON = Object.assign(new TeleportLocationData(), { __enumName: "FREMENNIK_SLAYER_DUNGEON" });
  static FREMENNIK_SLAYER_DUNGEON_OUTSIDE = Object.assign(new TeleportLocationData(), { __enumName: "FREMENNIK_SLAYER_DUNGEON_OUTSIDE" });
  static TARNS_LAIR = Object.assign(new TeleportLocationData(), { __enumName: "TARNS_LAIR" });
  static STRONGHOLD_SLAYER_CAVE = Object.assign(new TeleportLocationData(), { __enumName: "STRONGHOLD_SLAYER_CAVE" });
  static DARK_BEASTS = Object.assign(new TeleportLocationData(), { __enumName: "DARK_BEASTS" });
  static WYRMSCRAIG_CAVERN = Object.assign(new TeleportLocationData(), { __enumName: "WYRMSCRAIG_CAVERN" });
  static WYRMSCRAIG_CAVERN_OUTSIDE = Object.assign(new TeleportLocationData(), { __enumName: "WYRMSCRAIG_CAVERN_OUTSIDE" });
  static DIGSITE = Object.assign(new TeleportLocationData(), { __enumName: "DIGSITE" });
  static HOUSE_ON_THE_HILL = Object.assign(new TeleportLocationData(), { __enumName: "HOUSE_ON_THE_HILL" });
  static LITHKREN = Object.assign(new TeleportLocationData(), { __enumName: "LITHKREN" });
  static WIZARDS_TOWER = Object.assign(new TeleportLocationData(), { __enumName: "WIZARDS_TOWER" });
  static JORRALS_OUTPOST = Object.assign(new TeleportLocationData(), { __enumName: "JORRALS_OUTPOST" });
  static DESERT_EAGLE_STATION = Object.assign(new TeleportLocationData(), { __enumName: "DESERT_EAGLE_STATION" });
  static WYRMSCRAIG = Object.assign(new TeleportLocationData(), { __enumName: "WYRMSCRAIG" });
  static CHAOS_TEMPLE = Object.assign(new TeleportLocationData(), { __enumName: "CHAOS_TEMPLE" });
  static BANDIT_CAMP = Object.assign(new TeleportLocationData(), { __enumName: "BANDIT_CAMP" });
  static LAVA_MAZE = Object.assign(new TeleportLocationData(), { __enumName: "LAVA_MAZE" });
  static NORTH_ALDARIN = Object.assign(new TeleportLocationData(), { __enumName: "NORTH_ALDARIN" });
  static DARKFROST = Object.assign(new TeleportLocationData(), { __enumName: "DARKFROST" });
  static RALOS_RISE = Object.assign(new TeleportLocationData(), { __enumName: "RALOS_RISE" });
  static TWILIGHT_TEMPLE = Object.assign(new TeleportLocationData(), { __enumName: "TWILIGHT_TEMPLE" });
  static KASTORI = Object.assign(new TeleportLocationData(), { __enumName: "KASTORI" });
  static NEMUS_RETREAT = Object.assign(new TeleportLocationData(), { __enumName: "NEMUS_RETREAT" });
  static BRYOPHYTA_LAIR = Object.assign(new TeleportLocationData(), { __enumName: "BRYOPHYTA_LAIR" });
  static OBOR_LAIR = Object.assign(new TeleportLocationData(), { __enumName: "OBOR_LAIR" });
  static BRANDA_AND_ELDRIC_LAIR = Object.assign(new TeleportLocationData(), { __enumName: "BRANDA_AND_ELDRIC_LAIR" });
  static COWBELL_AMULET = Object.assign(new TeleportLocationData(), { __enumName: "COWBELL_AMULET" });
  static PANDEMONIUM = Object.assign(new TeleportLocationData(), { __enumName: "PANDEMONIUM" });
  static PORT_ROBERTS = Object.assign(new TeleportLocationData(), { __enumName: "PORT_ROBERTS" });
  static RED_ROCK = Object.assign(new TeleportLocationData(), { __enumName: "RED_ROCK" });
  static DEEPFIN_POINT = Object.assign(new TeleportLocationData(), { __enumName: "DEEPFIN_POINT" });
  static XERICS_LOOKOUT = Object.assign(new TeleportLocationData(), { __enumName: "XERICS_LOOKOUT" });
  static XERICS_GLADE = Object.assign(new TeleportLocationData(), { __enumName: "XERICS_GLADE" });
  static XERICS_INFERNO = Object.assign(new TeleportLocationData(), { __enumName: "XERICS_INFERNO" });
  static XERICS_HEART = Object.assign(new TeleportLocationData(), { __enumName: "XERICS_HEART" });
  static XERICS_HONOUR = Object.assign(new TeleportLocationData(), { __enumName: "XERICS_HONOUR" });
  static STRONGHOLD_OF_SECURITY = Object.assign(new TeleportLocationData(), { __enumName: "STRONGHOLD_OF_SECURITY" });
  static MYTHS_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "MYTHS_GUILD" });
  static ECTOFUNTUS = Object.assign(new TeleportLocationData(), { __enumName: "ECTOFUNTUS" });
  static CHAMPIONS_GUILD_CHRONICLE = Object.assign(new TeleportLocationData(), { __enumName: "CHAMPIONS_GUILD_CHRONICLE" });
  static GRAND_TREE = Object.assign(new TeleportLocationData(), { __enumName: "GRAND_TREE" });
  static RELLEKKKA_LYRE = Object.assign(new TeleportLocationData(), { __enumName: "RELLEKKKA_LYRE" });
  static WATERBIRTH_ISLAND_LYRE = Object.assign(new TeleportLocationData(), { __enumName: "WATERBIRTH_ISLAND_LYRE" });
  static NEITIZNOT_LYRE = Object.assign(new TeleportLocationData(), { __enumName: "NEITIZNOT_LYRE" });
  static JATIZSO_LYRE = Object.assign(new TeleportLocationData(), { __enumName: "JATIZSO_LYRE" });
  static WEISS_ICY_BASALT = Object.assign(new TeleportLocationData(), { __enumName: "WEISS_ICY_BASALT" });
  static TROLL_STRONGHOLD_STONY_BASALT = Object.assign(new TeleportLocationData(), { __enumName: "TROLL_STRONGHOLD_STONY_BASALT" });
  static TROLL_STRONGHOLD_STONY_BASALT_OUTSIDE = Object.assign(new TeleportLocationData(), { __enumName: "TROLL_STRONGHOLD_STONY_BASALT_OUTSIDE" });
  static KHAREDSTS_MEMOIRS_HOSIDIUS = Object.assign(new TeleportLocationData(), { __enumName: "KHAREDSTS_MEMOIRS_HOSIDIUS" });
  static KHAREDSTS_MEMOIRS_PISCARILIUS = Object.assign(new TeleportLocationData(), { __enumName: "KHAREDSTS_MEMOIRS_PISCARILIUS" });
  static KHAREDSTS_MEMOIRS_SHAYZIEN = Object.assign(new TeleportLocationData(), { __enumName: "KHAREDSTS_MEMOIRS_SHAYZIEN" });
  static KHAREDSTS_MEMOIRS_LOVAKENGJ = Object.assign(new TeleportLocationData(), { __enumName: "KHAREDSTS_MEMOIRS_LOVAKENGJ" });
  static KHAREDSTS_MEMOIRS_ARCEUUS = Object.assign(new TeleportLocationData(), { __enumName: "KHAREDSTS_MEMOIRS_ARCEUUS" });
  static PHARAOHS_SCEPTRE_JALSAVRAH = Object.assign(new TeleportLocationData(), { __enumName: "PHARAOHS_SCEPTRE_JALSAVRAH" });
  static PHARAOHS_SCEPTRE_JALEUSTROPHOS = Object.assign(new TeleportLocationData(), { __enumName: "PHARAOHS_SCEPTRE_JALEUSTROPHOS" });
  static PHARAOHS_SCEPTRE_JALDRAOCHT = Object.assign(new TeleportLocationData(), { __enumName: "PHARAOHS_SCEPTRE_JALDRAOCHT" });
  static PHARAOHS_SCEPTRE_JALTEVAS = Object.assign(new TeleportLocationData(), { __enumName: "PHARAOHS_SCEPTRE_JALTEVAS" });
  static CAMULET_TEMPLE = Object.assign(new TeleportLocationData(), { __enumName: "CAMULET_TEMPLE" });
  static TELEPORT_CRYSTAL_LLETYA = Object.assign(new TeleportLocationData(), { __enumName: "TELEPORT_CRYSTAL_LLETYA" });
  static TELEPORT_CRYSTAL_PRIFDDINAS = Object.assign(new TeleportLocationData(), { __enumName: "TELEPORT_CRYSTAL_PRIFDDINAS" });
  static DRAKANS_MEDALLION_VER_SINHAZA = Object.assign(new TeleportLocationData(), { __enumName: "DRAKANS_MEDALLION_VER_SINHAZA" });
  static DRAKANS_MEDALLION_DARKMEYER = Object.assign(new TeleportLocationData(), { __enumName: "DRAKANS_MEDALLION_DARKMEYER" });
  static DRAKANS_MEDALLION_SLEPE = Object.assign(new TeleportLocationData(), { __enumName: "DRAKANS_MEDALLION_SLEPE" });
  static DRAKANS_MEDALLION_CASTLE_DRAKAN = Object.assign(new TeleportLocationData(), { __enumName: "DRAKANS_MEDALLION_CASTLE_DRAKAN" });
  static RING_OF_THE_ELEMENTS_AIR = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_THE_ELEMENTS_AIR" });
  static RING_OF_THE_ELEMENTS_WATER = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_THE_ELEMENTS_WATER" });
  static RING_OF_THE_ELEMENTS_EARTH = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_THE_ELEMENTS_EARTH" });
  static RING_OF_THE_ELEMENTS_FIRE = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_THE_ELEMENTS_FIRE" });
  static RING_OF_SHADOWS_LASSAR_UNDERCITY = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_SHADOWS_LASSAR_UNDERCITY" });
  static RING_OF_SHADOWS_THE_STRANGLEWOOD = Object.assign(new TeleportLocationData(), { __enumName: "RING_OF_SHADOWS_THE_STRANGLEWOOD" });
  static OBELISK_13 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_13" });
  static OBELISK_19 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_19" });
  static OBELISK_27 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_27" });
  static OBELISK_35 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_35" });
  static OBELISK_44 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_44" });
  static OBELISK_50 = Object.assign(new TeleportLocationData(), { __enumName: "OBELISK_50" });
  static WILDERNESS_CRABS_TELEPORT = Object.assign(new TeleportLocationData(), { __enumName: "WILDERNESS_CRABS_TELEPORT" });
  static CANOE_WILDERNESS = Object.assign(new TeleportLocationData(), { __enumName: "CANOE_WILDERNESS" });
  static ARDOUGNE_CLOAK_MONASTERY = Object.assign(new TeleportLocationData(), { __enumName: "ARDOUGNE_CLOAK_MONASTERY" });
  static ARDOUGNE_CLOAK_FARM = Object.assign(new TeleportLocationData(), { __enumName: "ARDOUGNE_CLOAK_FARM" });
  static EXPLORERS_RING = Object.assign(new TeleportLocationData(), { __enumName: "EXPLORERS_RING" });
  static KARAMJA_GLOVES_GEM_MINE = Object.assign(new TeleportLocationData(), { __enumName: "KARAMJA_GLOVES_GEM_MINE" });
  static KARAMJA_GLOVES_DURADEL = Object.assign(new TeleportLocationData(), { __enumName: "KARAMJA_GLOVES_DURADEL" });
  static DESERT_AMULET_NARDAH = Object.assign(new TeleportLocationData(), { __enumName: "DESERT_AMULET_NARDAH" });
  static DESERT_AMULKT_KALPHITE_CAVE = Object.assign(new TeleportLocationData(), { __enumName: "DESERT_AMULKT_KALPHITE_CAVE" });
  static MORYTANIA_LEGS_SLIME_PIT = Object.assign(new TeleportLocationData(), { __enumName: "MORYTANIA_LEGS_SLIME_PIT" });
  static MORYTANIA_LEGS_BURGH_DE_ROTT = Object.assign(new TeleportLocationData(), { __enumName: "MORYTANIA_LEGS_BURGH_DE_ROTT" });
  static FREMENNIK_SEA_BOOTS = Object.assign(new TeleportLocationData(), { __enumName: "FREMENNIK_SEA_BOOTS" });
  static KANDARIN_HEADGEAR = Object.assign(new TeleportLocationData(), { __enumName: "KANDARIN_HEADGEAR" });
  static WILDERNESS_SWORD = Object.assign(new TeleportLocationData(), { __enumName: "WILDERNESS_SWORD" });
  static WESTERN_BANNER = Object.assign(new TeleportLocationData(), { __enumName: "WESTERN_BANNER" });
  static RADAS_BLESSING_MOUNT_KARUULM = Object.assign(new TeleportLocationData(), { __enumName: "RADAS_BLESSING_MOUNT_KARUULM" });
  static RADAS_BLESSING_WOODLANG = Object.assign(new TeleportLocationData(), { __enumName: "RADAS_BLESSING_WOODLANG" });
  static GHOMMALS_HILT_GWD = Object.assign(new TeleportLocationData(), { __enumName: "GHOMMALS_HILT_GWD" });
  static GHOMMALS_HILT_MORULREK = Object.assign(new TeleportLocationData(), { __enumName: "GHOMMALS_HILT_MORULREK" });
  static DIGSITE_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "DIGSITE_SCROLL" });
  static IORWERTH_CAMP_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "IORWERTH_CAMP_SCROLL" });
  static FELDIP_HILLS_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "FELDIP_HILLS_SCROLL" });
  static LUMBERYARD_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "LUMBERYARD_SCROLL" });
  static LUNAR_ISLE_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "LUNAR_ISLE_SCROLL" });
  static MORTTON_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "MORTTON_SCROLL" });
  static MOS_LEHARMLESS_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "MOS_LEHARMLESS_SCROLL" });
  static NARDAH_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "NARDAH_SCROLL" });
  static PEST_CONTROL_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "PEST_CONTROL_SCROLL" });
  static PISCATORIS_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "PISCATORIS_SCROLL" });
  static TAI_BWO_WANNAI_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "TAI_BWO_WANNAI_SCROLL" });
  static ZULANDRA_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "ZULANDRA_SCROLL" });
  static KEY_MASTER_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "KEY_MASTER_SCROLL" });
  static REVENANT_CAVE_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "REVENANT_CAVE_SCROLL" });
  static WATSON_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "WATSON_SCROLL" });
  static SPIDER_CAVE_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "SPIDER_CAVE_SCROLL" });
  static COLOSSAL_WYRM_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "COLOSSAL_WYRM_SCROLL" });
  static CHASM_TELEPORT_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "CHASM_TELEPORT_SCROLL" });
  static ARDEAGLAIS_SCROLL = Object.assign(new TeleportLocationData(), { __enumName: "ARDEAGLAIS_SCROLL" });
  static ACHIEVEMENT_CAPE_TWO_PINTS = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_TWO_PINTS" });
  static ACHIEVEMENT_CAPE_JARR = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_JARR" });
  static ACHIEVEMENT_CAPE_SIR_REBRAL = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_SIR_REBRAL" });
  static ACHIEVEMENT_CAPE_THORODIN = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_THORODIN" });
  static ACHIEVEMENT_CAPE_FLAX_KEEPER = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_FLAX_KEEPER" });
  static ACHIEVEMENT_CAPE_JACKIE_THE_FRUIT = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_JACKIE_THE_FRUIT" });
  static ACHIEVEMENT_CAPE_KALEB_PARAMAYA = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_KALEB_PARAMAYA" });
  static ACHIEVEMENT_CAPE_JUNGLE_FORESTER = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_JUNGLE_FORESTER" });
  static ACHIEVEMENT_CAPE_TZHAAR_MEJ = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_TZHAAR_MEJ" });
  static ACHIEVEMENT_CAPE_ELISE = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_ELISE" });
  static ACHIEVEMENT_CAPE_HATIUS_COSAINTUS = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_HATIUS_COSAINTUS" });
  static ACHIEVEMENT_CAPE_LE_SABRE = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_LE_SABRE" });
  static ACHIEVEMENT_CAPE_TOBY = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_TOBY" });
  static ACHIEVEMENT_CAPE_LESSER_FANATIC = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_LESSER_FANATIC" });
  static ACHIEVEMENT_CAPE_ELDER_GNOME_CHILD = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_ELDER_GNOME_CHILD" });
  static ACHIEVEMENT_CAPE_TWIGGY_OKORN = Object.assign(new TeleportLocationData(), { __enumName: "ACHIEVEMENT_CAPE_TWIGGY_OKORN" });
  static CONSTRUCTION_CAPE_RIMMINGTON = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_RIMMINGTON" });
  static CONSTRUCTION_CAPE_TAVERLEY = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_TAVERLEY" });
  static CONSTRUCTION_CAPE_POLLNIVNEACH = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_POLLNIVNEACH" });
  static CONSTRUCTION_CAPE_HOSIDIUS = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_HOSIDIUS" });
  static CONSTRUCTION_CAPE_RELLEKKA = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_RELLEKKA" });
  static CONSTRUCTION_CAPE_ALDARIN = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_ALDARIN" });
  static CONSTRUCTION_CAPE_BRIMHAVEN = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_BRIMHAVEN" });
  static CONSTRUCTION_CAPE_YANILLE = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_YANILLE" });
  static CONSTRUCTION_CAPE_PRIFDDINAS = Object.assign(new TeleportLocationData(), { __enumName: "CONSTRUCTION_CAPE_PRIFDDINAS" });
  static CRAFTING_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "CRAFTING_CAPE" });
  static FARMING_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "FARMING_CAPE" });
  static FISHING_CAPE_FISHING_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "FISHING_CAPE_FISHING_GUILD" });
  static FISHING_CAPE_OTTOS_GROTTO = Object.assign(new TeleportLocationData(), { __enumName: "FISHING_CAPE_OTTOS_GROTTO" });
  static HUNTER_CAPE_CARNIVOROUS = Object.assign(new TeleportLocationData(), { __enumName: "HUNTER_CAPE_CARNIVOROUS" });
  static HUNTER_CAPE_BLACK = Object.assign(new TeleportLocationData(), { __enumName: "HUNTER_CAPE_BLACK" });
  static HUNTER_CAPE_HUNTER_GUILD = Object.assign(new TeleportLocationData(), { __enumName: "HUNTER_CAPE_HUNTER_GUILD" });
  static SAILING_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "SAILING_CAPE" });
  static STRENGTH_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "STRENGTH_CAPE" });
  static QUEST_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "QUEST_CAPE" });
  static MUSIC_CAPE = Object.assign(new TeleportLocationData(), { __enumName: "MUSIC_CAPE" });
  name() { return this.__enumName; }
  static values() { return [TeleportLocationData.VARROCK, TeleportLocationData.VARROCK_GE, TeleportLocationData.LUMBRIDGE, TeleportLocationData.FALADOR, TeleportLocationData.CAMELOT, TeleportLocationData.CAMELOT_BANK, TeleportLocationData.KOUREND, TeleportLocationData.ARDOUGNE, TeleportLocationData.CIVITAS_ILLA_FORTIS, TeleportLocationData.WATCHTOWER, TeleportLocationData.WATCHTOWER_YANILLE, TeleportLocationData.TROLLHEIM, TeleportLocationData.APE_ATOLL, TeleportLocationData.PADDEWWA, TeleportLocationData.SENNTISTEN, TeleportLocationData.KHARYRLL, TeleportLocationData.LASSAR, TeleportLocationData.DAREEYAK, TeleportLocationData.CARRALLANGER, TeleportLocationData.ANNAKARL, TeleportLocationData.GHORROCK, TeleportLocationData.MOONCLAN, TeleportLocationData.OURANIA, TeleportLocationData.WATERBIRTH, TeleportLocationData.BARBARIAN, TeleportLocationData.KHAZARD, TeleportLocationData.FISHING_GUILD, TeleportLocationData.CATHERBY, TeleportLocationData.ICE_PLATEAU, TeleportLocationData.ARCEUUS_LIBRARY, TeleportLocationData.DRAYNOR_MANOR, TeleportLocationData.BATTLEFRONT, TeleportLocationData.MIND_ALTAR, TeleportLocationData.SALVE_GRAVEYARD, TeleportLocationData.FENKENSTRAINS_CASTLE, TeleportLocationData.WEST_ARDOUGNE, TeleportLocationData.HARMONY_ISLAND, TeleportLocationData.CEMETERY, TeleportLocationData.BARROWS, TeleportLocationData.APE_ATOLL_ARCEUUS, TeleportLocationData.BARBARIAN_ASSAULT, TeleportLocationData.BURTHORPE_GAMES_ROOM, TeleportLocationData.TEARS_OF_GUTHIX, TeleportLocationData.CORPOREAL_BEAST, TeleportLocationData.WINTERTODT_CAMP, TeleportLocationData.EMIRS_ARENA, TeleportLocationData.FEROX_ENCLAVE, TeleportLocationData.CASTLE_WARS, TeleportLocationData.FORTIS_COLOSSEUM, TeleportLocationData.WARRIORS_GUILD, TeleportLocationData.CHAMPIONS_GUILD, TeleportLocationData.EDGEVILLE_MONASTERY, TeleportLocationData.RANGING_GUILD, TeleportLocationData.FISHING_GUILD_NECK, TeleportLocationData.MINING_GUILD, TeleportLocationData.CRAFTING_GUILD, TeleportLocationData.COOKING_GUILD, TeleportLocationData.WOODCUTTING_GUILD, TeleportLocationData.FARMING_GUILD, TeleportLocationData.EDGEVILLE, TeleportLocationData.KARAMJA, TeleportLocationData.DRAYNOR_VILLAGE, TeleportLocationData.AL_KHARID, TeleportLocationData.MISCELLANIA, TeleportLocationData.GRAND_EXCHANGE, TeleportLocationData.FALADOR_PARK, TeleportLocationData.DONDAKAN, TeleportLocationData.SLAYER_TOWER, TeleportLocationData.FREMENNIK_SLAYER_DUNGEON, TeleportLocationData.FREMENNIK_SLAYER_DUNGEON_OUTSIDE, TeleportLocationData.TARNS_LAIR, TeleportLocationData.STRONGHOLD_SLAYER_CAVE, TeleportLocationData.DARK_BEASTS, TeleportLocationData.WYRMSCRAIG_CAVERN, TeleportLocationData.WYRMSCRAIG_CAVERN_OUTSIDE, TeleportLocationData.DIGSITE, TeleportLocationData.HOUSE_ON_THE_HILL, TeleportLocationData.LITHKREN, TeleportLocationData.WIZARDS_TOWER, TeleportLocationData.JORRALS_OUTPOST, TeleportLocationData.DESERT_EAGLE_STATION, TeleportLocationData.WYRMSCRAIG, TeleportLocationData.CHAOS_TEMPLE, TeleportLocationData.BANDIT_CAMP, TeleportLocationData.LAVA_MAZE, TeleportLocationData.NORTH_ALDARIN, TeleportLocationData.DARKFROST, TeleportLocationData.RALOS_RISE, TeleportLocationData.TWILIGHT_TEMPLE, TeleportLocationData.KASTORI, TeleportLocationData.NEMUS_RETREAT, TeleportLocationData.BRYOPHYTA_LAIR, TeleportLocationData.OBOR_LAIR, TeleportLocationData.BRANDA_AND_ELDRIC_LAIR, TeleportLocationData.COWBELL_AMULET, TeleportLocationData.PANDEMONIUM, TeleportLocationData.PORT_ROBERTS, TeleportLocationData.RED_ROCK, TeleportLocationData.DEEPFIN_POINT, TeleportLocationData.XERICS_LOOKOUT, TeleportLocationData.XERICS_GLADE, TeleportLocationData.XERICS_INFERNO, TeleportLocationData.XERICS_HEART, TeleportLocationData.XERICS_HONOUR, TeleportLocationData.STRONGHOLD_OF_SECURITY, TeleportLocationData.MYTHS_GUILD, TeleportLocationData.ECTOFUNTUS, TeleportLocationData.CHAMPIONS_GUILD_CHRONICLE, TeleportLocationData.GRAND_TREE, TeleportLocationData.RELLEKKKA_LYRE, TeleportLocationData.WATERBIRTH_ISLAND_LYRE, TeleportLocationData.NEITIZNOT_LYRE, TeleportLocationData.JATIZSO_LYRE, TeleportLocationData.WEISS_ICY_BASALT, TeleportLocationData.TROLL_STRONGHOLD_STONY_BASALT, TeleportLocationData.TROLL_STRONGHOLD_STONY_BASALT_OUTSIDE, TeleportLocationData.KHAREDSTS_MEMOIRS_HOSIDIUS, TeleportLocationData.KHAREDSTS_MEMOIRS_PISCARILIUS, TeleportLocationData.KHAREDSTS_MEMOIRS_SHAYZIEN, TeleportLocationData.KHAREDSTS_MEMOIRS_LOVAKENGJ, TeleportLocationData.KHAREDSTS_MEMOIRS_ARCEUUS, TeleportLocationData.PHARAOHS_SCEPTRE_JALSAVRAH, TeleportLocationData.PHARAOHS_SCEPTRE_JALEUSTROPHOS, TeleportLocationData.PHARAOHS_SCEPTRE_JALDRAOCHT, TeleportLocationData.PHARAOHS_SCEPTRE_JALTEVAS, TeleportLocationData.CAMULET_TEMPLE, TeleportLocationData.TELEPORT_CRYSTAL_LLETYA, TeleportLocationData.TELEPORT_CRYSTAL_PRIFDDINAS, TeleportLocationData.DRAKANS_MEDALLION_VER_SINHAZA, TeleportLocationData.DRAKANS_MEDALLION_DARKMEYER, TeleportLocationData.DRAKANS_MEDALLION_SLEPE, TeleportLocationData.DRAKANS_MEDALLION_CASTLE_DRAKAN, TeleportLocationData.RING_OF_THE_ELEMENTS_AIR, TeleportLocationData.RING_OF_THE_ELEMENTS_WATER, TeleportLocationData.RING_OF_THE_ELEMENTS_EARTH, TeleportLocationData.RING_OF_THE_ELEMENTS_FIRE, TeleportLocationData.RING_OF_SHADOWS_LASSAR_UNDERCITY, TeleportLocationData.RING_OF_SHADOWS_THE_STRANGLEWOOD, TeleportLocationData.OBELISK_13, TeleportLocationData.OBELISK_19, TeleportLocationData.OBELISK_27, TeleportLocationData.OBELISK_35, TeleportLocationData.OBELISK_44, TeleportLocationData.OBELISK_50, TeleportLocationData.WILDERNESS_CRABS_TELEPORT, TeleportLocationData.CANOE_WILDERNESS, TeleportLocationData.ARDOUGNE_CLOAK_MONASTERY, TeleportLocationData.ARDOUGNE_CLOAK_FARM, TeleportLocationData.EXPLORERS_RING, TeleportLocationData.KARAMJA_GLOVES_GEM_MINE, TeleportLocationData.KARAMJA_GLOVES_DURADEL, TeleportLocationData.DESERT_AMULET_NARDAH, TeleportLocationData.DESERT_AMULKT_KALPHITE_CAVE, TeleportLocationData.MORYTANIA_LEGS_SLIME_PIT, TeleportLocationData.MORYTANIA_LEGS_BURGH_DE_ROTT, TeleportLocationData.FREMENNIK_SEA_BOOTS, TeleportLocationData.KANDARIN_HEADGEAR, TeleportLocationData.WILDERNESS_SWORD, TeleportLocationData.WESTERN_BANNER, TeleportLocationData.RADAS_BLESSING_MOUNT_KARUULM, TeleportLocationData.RADAS_BLESSING_WOODLANG, TeleportLocationData.GHOMMALS_HILT_GWD, TeleportLocationData.GHOMMALS_HILT_MORULREK, TeleportLocationData.DIGSITE_SCROLL, TeleportLocationData.IORWERTH_CAMP_SCROLL, TeleportLocationData.FELDIP_HILLS_SCROLL, TeleportLocationData.LUMBERYARD_SCROLL, TeleportLocationData.LUNAR_ISLE_SCROLL, TeleportLocationData.MORTTON_SCROLL, TeleportLocationData.MOS_LEHARMLESS_SCROLL, TeleportLocationData.NARDAH_SCROLL, TeleportLocationData.PEST_CONTROL_SCROLL, TeleportLocationData.PISCATORIS_SCROLL, TeleportLocationData.TAI_BWO_WANNAI_SCROLL, TeleportLocationData.ZULANDRA_SCROLL, TeleportLocationData.KEY_MASTER_SCROLL, TeleportLocationData.REVENANT_CAVE_SCROLL, TeleportLocationData.WATSON_SCROLL, TeleportLocationData.SPIDER_CAVE_SCROLL, TeleportLocationData.COLOSSAL_WYRM_SCROLL, TeleportLocationData.CHASM_TELEPORT_SCROLL, TeleportLocationData.ARDEAGLAIS_SCROLL, TeleportLocationData.ACHIEVEMENT_CAPE_TWO_PINTS, TeleportLocationData.ACHIEVEMENT_CAPE_JARR, TeleportLocationData.ACHIEVEMENT_CAPE_SIR_REBRAL, TeleportLocationData.ACHIEVEMENT_CAPE_THORODIN, TeleportLocationData.ACHIEVEMENT_CAPE_FLAX_KEEPER, TeleportLocationData.ACHIEVEMENT_CAPE_JACKIE_THE_FRUIT, TeleportLocationData.ACHIEVEMENT_CAPE_KALEB_PARAMAYA, TeleportLocationData.ACHIEVEMENT_CAPE_JUNGLE_FORESTER, TeleportLocationData.ACHIEVEMENT_CAPE_TZHAAR_MEJ, TeleportLocationData.ACHIEVEMENT_CAPE_ELISE, TeleportLocationData.ACHIEVEMENT_CAPE_HATIUS_COSAINTUS, TeleportLocationData.ACHIEVEMENT_CAPE_LE_SABRE, TeleportLocationData.ACHIEVEMENT_CAPE_TOBY, TeleportLocationData.ACHIEVEMENT_CAPE_LESSER_FANATIC, TeleportLocationData.ACHIEVEMENT_CAPE_ELDER_GNOME_CHILD, TeleportLocationData.ACHIEVEMENT_CAPE_TWIGGY_OKORN, TeleportLocationData.CONSTRUCTION_CAPE_RIMMINGTON, TeleportLocationData.CONSTRUCTION_CAPE_TAVERLEY, TeleportLocationData.CONSTRUCTION_CAPE_POLLNIVNEACH, TeleportLocationData.CONSTRUCTION_CAPE_HOSIDIUS, TeleportLocationData.CONSTRUCTION_CAPE_RELLEKKA, TeleportLocationData.CONSTRUCTION_CAPE_ALDARIN, TeleportLocationData.CONSTRUCTION_CAPE_BRIMHAVEN, TeleportLocationData.CONSTRUCTION_CAPE_YANILLE, TeleportLocationData.CONSTRUCTION_CAPE_PRIFDDINAS, TeleportLocationData.CRAFTING_CAPE, TeleportLocationData.FARMING_CAPE, TeleportLocationData.FISHING_CAPE_FISHING_GUILD, TeleportLocationData.FISHING_CAPE_OTTOS_GROTTO, TeleportLocationData.HUNTER_CAPE_CARNIVOROUS, TeleportLocationData.HUNTER_CAPE_BLACK, TeleportLocationData.HUNTER_CAPE_HUNTER_GUILD, TeleportLocationData.SAILING_CAPE, TeleportLocationData.STRENGTH_CAPE, TeleportLocationData.QUEST_CAPE, TeleportLocationData.MUSIC_CAPE]; }

  type;
  tooltip;
  location;
  iconPath;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getIconPath() {
    return this.iconPath;
  }

  setIconPath(v) {
    this.iconPath = v;
  }

  static __ctorParams = {
    5: [{ type: "TeleportType", ctor: () => TeleportType }, { type: "String", ctor: () => String }, { type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
    5: [{ type: "TeleportType", ctor: () => TeleportType }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
    4: [{ type: "TeleportType", ctor: () => TeleportType }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof TeleportType && typeof __args[1] === 'string' && typeof __args[2] === 'number' && __args[3] instanceof WorldPoint && typeof __args[4] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof TeleportType && typeof __args[1] === 'string' && typeof __args[2] === 'string' && __args[3] instanceof WorldPoint && typeof __args[4] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && __args[0] instanceof TeleportType && typeof __args[1] === 'string' && __args[2] instanceof WorldPoint && typeof __args[3] === 'string') {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(type, destination, magicLevel, location, iconPath) {
    (this.type = type);
    (this.tooltip = ((((type.getPrefix() + " ") + destination) + " - lvl ") + magicLevel));
    (this.location = location);
    (this.iconPath = iconPath);
  }

  __ctor1(type, item, destination, location, iconPath) {
    (this.type = type);
    (this.tooltip = ((item + " - ") + destination));
    (this.location = location);
    (this.iconPath = iconPath);
  }

  __ctor2(type, item, location, iconPath) {
    (this.type = type);
    (this.tooltip = item);
    (this.location = location);
    (this.iconPath = iconPath);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TeleportLocationData.__clinitDone) return;
    TeleportLocationData.__clinitDone = true;
  }

}

