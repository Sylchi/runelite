import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../../java-runtime.js';
import { HotColdTemperature } from './HotColdTemperature.js';
import { Preconditions } from '../../../../../../../../tools/runtime/com/google/common/base/Preconditions.js';
import { Rectangle } from '../../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { WorldPoint } from '../../../../../api/coords/WorldPoint.js';
import { Enemy } from '../Enemy.js';
import { String } from '../../../../../../../../tools/runtime/java/lang/String.js';
import { HotColdArea } from './HotColdArea.js';

export class HotColdLocation {
  static ASGARNIA_WARRIORS = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_WARRIORS" });
  static ASGARNIA_JATIX = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_JATIX" });
  static ASGARNIA_BARB = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_BARB" });
  static ASGARNIA_MIAZRQA = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_MIAZRQA" });
  static ASGARNIA_COW = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_COW" });
  static ASGARNIA_PARTY_ROOM = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_PARTY_ROOM" });
  static ASGARNIA_CRAFT_GUILD = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_CRAFT_GUILD" });
  static ASGARNIA_RIMMINGTON = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_RIMMINGTON" });
  static ASGARNIA_MUDSKIPPER = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_MUDSKIPPER" });
  static ASGARNIA_TROLL = Object.assign(new HotColdLocation(), { __enumName: "ASGARNIA_TROLL" });
  static DESERT_GENIE = Object.assign(new HotColdLocation(), { __enumName: "DESERT_GENIE" });
  static DESERT_ALKHARID_MINE = Object.assign(new HotColdLocation(), { __enumName: "DESERT_ALKHARID_MINE" });
  static DESERT_MENAPHOS_GATE = Object.assign(new HotColdLocation(), { __enumName: "DESERT_MENAPHOS_GATE" });
  static DESERT_BEDABIN_CAMP = Object.assign(new HotColdLocation(), { __enumName: "DESERT_BEDABIN_CAMP" });
  static DESERT_UZER = Object.assign(new HotColdLocation(), { __enumName: "DESERT_UZER" });
  static DESERT_POLLNIVNEACH = Object.assign(new HotColdLocation(), { __enumName: "DESERT_POLLNIVNEACH" });
  static DESERT_MTA = Object.assign(new HotColdLocation(), { __enumName: "DESERT_MTA" });
  static DESERT_RUINS_OF_ULLEK = Object.assign(new HotColdLocation(), { __enumName: "DESERT_RUINS_OF_ULLEK" });
  static DESERT_SHANTY = Object.assign(new HotColdLocation(), { __enumName: "DESERT_SHANTY" });
  static DRAYNOR_MANOR_MUSHROOMS = Object.assign(new HotColdLocation(), { __enumName: "DRAYNOR_MANOR_MUSHROOMS" });
  static DRAYNOR_WHEAT_FIELD = Object.assign(new HotColdLocation(), { __enumName: "DRAYNOR_WHEAT_FIELD" });
  static FELDIP_HILLS_JIGGIG = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_JIGGIG" });
  static FELDIP_HILLS_SW = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_SW" });
  static FELDIP_HILLS_GNOME_GLITER = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_GNOME_GLITER" });
  static FELDIP_HILLS_RANTZ = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_RANTZ" });
  static FELDIP_HILLS_SOUTH = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_SOUTH" });
  static FELDIP_HILLS_RED_CHIN = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_RED_CHIN" });
  static FELDIP_HILLS_SE = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_SE" });
  static FELDIP_HILLS_CW_BALLOON = Object.assign(new HotColdLocation(), { __enumName: "FELDIP_HILLS_CW_BALLOON" });
  static FREMENNIK_PROVINCE_MTN_CAMP = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_MTN_CAMP" });
  static FREMENNIK_PROVINCE_RELLEKKA_HUNTER = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_RELLEKKA_HUNTER" });
  static FREMENNIK_PROVINCE_KELGADRIM_ENTRANCE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_KELGADRIM_ENTRANCE" });
  static FREMENNIK_PROVINCE_SW = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_SW" });
  static FREMENNIK_PROVINCE_LIGHTHOUSE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_LIGHTHOUSE" });
  static FREMENNIK_PROVINCE_ETCETERIA_CASTLE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_ETCETERIA_CASTLE" });
  static FREMENNIK_PROVINCE_MISC_COURTYARD = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_MISC_COURTYARD" });
  static FREMENNIK_PROVINCE_FREMMY_ISLES_MINE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_FREMMY_ISLES_MINE" });
  static FREMENNIK_PROVINCE_WEST_ISLES_MINE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_WEST_ISLES_MINE" });
  static FREMENNIK_PROVINCE_WEST_JATIZSO_ENTRANCE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_WEST_JATIZSO_ENTRANCE" });
  static FREMENNIK_PROVINCE_PIRATES_COVE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_PIRATES_COVE" });
  static FREMENNIK_PROVINCE_ASTRAL_ALTER = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_ASTRAL_ALTER" });
  static FREMENNIK_PROVINCE_LUNAR_VILLAGE = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_LUNAR_VILLAGE" });
  static FREMENNIK_PROVINCE_LUNAR_NORTH = Object.assign(new HotColdLocation(), { __enumName: "FREMENNIK_PROVINCE_LUNAR_NORTH" });
  static ICE_MOUNTAIN = Object.assign(new HotColdLocation(), { __enumName: "ICE_MOUNTAIN" });
  static ISLE_OF_SOULS_MINE = Object.assign(new HotColdLocation(), { __enumName: "ISLE_OF_SOULS_MINE" });
  static KANDARIN_SINCLAR_MANSION = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_SINCLAR_MANSION" });
  static KANDARIN_CATHERBY = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_CATHERBY" });
  static KANDARIN_GRAND_TREE = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_GRAND_TREE" });
  static KANDARIN_SEERS = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_SEERS" });
  static KANDARIN_MCGRUBORS_WOOD = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_MCGRUBORS_WOOD" });
  static KANDARIN_FISHING_BUILD = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_FISHING_BUILD" });
  static KANDARIN_WITCHHAVEN = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_WITCHHAVEN" });
  static KANDARIN_NECRO_TOWER = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_NECRO_TOWER" });
  static KANDARIN_FIGHT_ARENA = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_FIGHT_ARENA" });
  static KANDARIN_TREE_GNOME_VILLAGE = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_TREE_GNOME_VILLAGE" });
  static KANDARIN_GRAVE_OF_SCORPIUS = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_GRAVE_OF_SCORPIUS" });
  static KANDARIN_KHAZARD_BATTLEFIELD = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_KHAZARD_BATTLEFIELD" });
  static KANDARIN_WEST_ARDY = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_WEST_ARDY" });
  static KANDARIN_SW_TREE_GNOME_STRONGHOLD = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_SW_TREE_GNOME_STRONGHOLD" });
  static KANDARIN_OUTPOST = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_OUTPOST" });
  static KANDARIN_BAXTORIAN_FALLS = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_BAXTORIAN_FALLS" });
  static KANDARIN_BA_AGILITY_COURSE = Object.assign(new HotColdLocation(), { __enumName: "KANDARIN_BA_AGILITY_COURSE" });
  static KARAMJA_MUSA_POINT = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_MUSA_POINT" });
  static KARAMJA_BRIMHAVEN_FRUIT_TREE = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_BRIMHAVEN_FRUIT_TREE" });
  static KARAMJA_WEST_BRIMHAVEN = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_WEST_BRIMHAVEN" });
  static KARAMJA_GLIDER = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_GLIDER" });
  static KARAMJA_KHARAZI_NE = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_KHARAZI_NE" });
  static KARAMJA_KHARAZI_SW = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_KHARAZI_SW" });
  static KARAMJA_CRASH_ISLAND = Object.assign(new HotColdLocation(), { __enumName: "KARAMJA_CRASH_ISLAND" });
  static LUMBRIDGE_COW_FIELD = Object.assign(new HotColdLocation(), { __enumName: "LUMBRIDGE_COW_FIELD" });
  static MISTHALIN_VARROCK_STONE_CIRCLE = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_VARROCK_STONE_CIRCLE" });
  static MISTHALIN_LUMBRIDGE = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_LUMBRIDGE" });
  static MISTHALIN_LUMBRIDGE_2 = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_LUMBRIDGE_2" });
  static MISTHALIN_GERTUDES = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_GERTUDES" });
  static MISTHALIN_DRAYNOR_BANK = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_DRAYNOR_BANK" });
  static MISTHALIN_LUMBER_YARD = Object.assign(new HotColdLocation(), { __enumName: "MISTHALIN_LUMBER_YARD" });
  static MORYTANIA_BURGH_DE_ROTT = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_BURGH_DE_ROTT" });
  static MORYTANIA_DARKMEYER = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_DARKMEYER" });
  static MORYTANIA_PORT_PHASMATYS = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_PORT_PHASMATYS" });
  static MORYTANIA_HOLLOWS = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_HOLLOWS" });
  static MORYTANIA_SWAMP = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_SWAMP" });
  static MORYTANIA_HAUNTED_MINE = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_HAUNTED_MINE" });
  static MORYTANIA_MAUSOLEUM = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_MAUSOLEUM" });
  static MORYTANIA_MOS_LES_HARMLESS = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_MOS_LES_HARMLESS" });
  static MORYTANIA_MOS_LES_HARMLESS_BAR = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_MOS_LES_HARMLESS_BAR" });
  static MORYTANIA_DRAGONTOOTH_NORTH = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_DRAGONTOOTH_NORTH" });
  static MORYTANIA_DRAGONTOOTH_SOUTH = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_DRAGONTOOTH_SOUTH" });
  static MORYTANIA_SLEPE_TENTS = Object.assign(new HotColdLocation(), { __enumName: "MORYTANIA_SLEPE_TENTS" });
  static NORTHEAST_OF_AL_KHARID_MINE = Object.assign(new HotColdLocation(), { __enumName: "NORTHEAST_OF_AL_KHARID_MINE" });
  static SAIL_GREAT_CONCH = Object.assign(new HotColdLocation(), { __enumName: "SAIL_GREAT_CONCH" });
  static SAIL_ISLE_OF_SERPENTS = Object.assign(new HotColdLocation(), { __enumName: "SAIL_ISLE_OF_SERPENTS" });
  static SAIL_DRUMSTICK_ISLE = Object.assign(new HotColdLocation(), { __enumName: "SAIL_DRUMSTICK_ISLE" });
  static SAIL_BUCCANEERS_HAVEN = Object.assign(new HotColdLocation(), { __enumName: "SAIL_BUCCANEERS_HAVEN" });
  static VARLAMORE_BAZAAR = Object.assign(new HotColdLocation(), { __enumName: "VARLAMORE_BAZAAR" });
  static VARLAMORE_LOCUS_OASIS = Object.assign(new HotColdLocation(), { __enumName: "VARLAMORE_LOCUS_OASIS" });
  static VARLAMORE_RAINFOREST_CENTRE = Object.assign(new HotColdLocation(), { __enumName: "VARLAMORE_RAINFOREST_CENTRE" });
  static VARLAMORE_SUNSET_COAST = Object.assign(new HotColdLocation(), { __enumName: "VARLAMORE_SUNSET_COAST" });
  static VARLAMORE_VILLA_LUCENS = Object.assign(new HotColdLocation(), { __enumName: "VARLAMORE_VILLA_LUCENS" });
  static WESTERN_PROVINCE_EAGLES_PEAK = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_EAGLES_PEAK" });
  static WESTERN_PROVINCE_PISCATORIS = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_PISCATORIS" });
  static WESTERN_PROVINCE_PISCATORIS_HUNTER_AREA = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_PISCATORIS_HUNTER_AREA" });
  static WESTERN_PROVINCE_ARANDAR = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_ARANDAR" });
  static WESTERN_PROVINCE_ELF_CAMP_EAST = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_ELF_CAMP_EAST" });
  static WESTERN_PROVINCE_ELF_CAMP_NW = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_ELF_CAMP_NW" });
  static WESTERN_PROVINCE_LLETYA = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_LLETYA" });
  static WESTERN_PROVINCE_TYRAS = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_TYRAS" });
  static WESTERN_PROVINCE_ZULANDRA = Object.assign(new HotColdLocation(), { __enumName: "WESTERN_PROVINCE_ZULANDRA" });
  static WILDERNESS_5 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_5" });
  static WILDERNESS_12 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_12" });
  static WILDERNESS_20 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_20" });
  static WILDERNESS_27 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_27" });
  static WILDERNESS_28 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_28" });
  static WILDERNESS_32 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_32" });
  static WILDERNESS_35 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_35" });
  static WILDERNESS_37 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_37" });
  static WILDERNESS_38 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_38" });
  static WILDERNESS_49 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_49" });
  static WILDERNESS_54 = Object.assign(new HotColdLocation(), { __enumName: "WILDERNESS_54" });
  static ZEAH_BLASTMINE_BANK = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_BLASTMINE_BANK" });
  static ZEAH_BLASTMINE_NORTH = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_BLASTMINE_NORTH" });
  static ZEAH_LOVAKITE_FURNACE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_LOVAKITE_FURNACE" });
  static ZEAH_LOVAKENGJ_MINE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_LOVAKENGJ_MINE" });
  static ZEAH_SULPHR_MINE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_SULPHR_MINE" });
  static ZEAH_SHAYZIEN_BANK = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_SHAYZIEN_BANK" });
  static ZEAH_OVERPASS = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_OVERPASS" });
  static ZEAH_LIZARDMAN = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_LIZARDMAN" });
  static ZEAH_COMBAT_RING = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_COMBAT_RING" });
  static ZEAH_SHAYZIEN_BANK_2 = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_SHAYZIEN_BANK_2" });
  static ZEAH_LIBRARY = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_LIBRARY" });
  static ZEAH_HOUSECHURCH = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_HOUSECHURCH" });
  static ZEAH_DARK_ALTAR = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_DARK_ALTAR" });
  static ZEAH_ARCEUUS_HOUSE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_ARCEUUS_HOUSE" });
  static ZEAH_ESSENCE_MINE_NE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_ESSENCE_MINE_NE" });
  static ZEAH_PISCARILUS_MINE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_PISCARILUS_MINE" });
  static ZEAH_GOLDEN_FIELD_TAVERN = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_GOLDEN_FIELD_TAVERN" });
  static ZEAH_MESS_HALL = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_MESS_HALL" });
  static ZEAH_WATSONS_HOUSE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_WATSONS_HOUSE" });
  static ZEAH_VANNAHS_FARM_STORE = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_VANNAHS_FARM_STORE" });
  static ZEAH_FARMING_GUILD_W = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_FARMING_GUILD_W" });
  static ZEAH_DAIRY_COW = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_DAIRY_COW" });
  static ZEAH_CRIMSON_SWIFTS = Object.assign(new HotColdLocation(), { __enumName: "ZEAH_CRIMSON_SWIFTS" });
  name() { return this.__enumName; }
  static values() { return [HotColdLocation.ASGARNIA_WARRIORS, HotColdLocation.ASGARNIA_JATIX, HotColdLocation.ASGARNIA_BARB, HotColdLocation.ASGARNIA_MIAZRQA, HotColdLocation.ASGARNIA_COW, HotColdLocation.ASGARNIA_PARTY_ROOM, HotColdLocation.ASGARNIA_CRAFT_GUILD, HotColdLocation.ASGARNIA_RIMMINGTON, HotColdLocation.ASGARNIA_MUDSKIPPER, HotColdLocation.ASGARNIA_TROLL, HotColdLocation.DESERT_GENIE, HotColdLocation.DESERT_ALKHARID_MINE, HotColdLocation.DESERT_MENAPHOS_GATE, HotColdLocation.DESERT_BEDABIN_CAMP, HotColdLocation.DESERT_UZER, HotColdLocation.DESERT_POLLNIVNEACH, HotColdLocation.DESERT_MTA, HotColdLocation.DESERT_RUINS_OF_ULLEK, HotColdLocation.DESERT_SHANTY, HotColdLocation.DRAYNOR_MANOR_MUSHROOMS, HotColdLocation.DRAYNOR_WHEAT_FIELD, HotColdLocation.FELDIP_HILLS_JIGGIG, HotColdLocation.FELDIP_HILLS_SW, HotColdLocation.FELDIP_HILLS_GNOME_GLITER, HotColdLocation.FELDIP_HILLS_RANTZ, HotColdLocation.FELDIP_HILLS_SOUTH, HotColdLocation.FELDIP_HILLS_RED_CHIN, HotColdLocation.FELDIP_HILLS_SE, HotColdLocation.FELDIP_HILLS_CW_BALLOON, HotColdLocation.FREMENNIK_PROVINCE_MTN_CAMP, HotColdLocation.FREMENNIK_PROVINCE_RELLEKKA_HUNTER, HotColdLocation.FREMENNIK_PROVINCE_KELGADRIM_ENTRANCE, HotColdLocation.FREMENNIK_PROVINCE_SW, HotColdLocation.FREMENNIK_PROVINCE_LIGHTHOUSE, HotColdLocation.FREMENNIK_PROVINCE_ETCETERIA_CASTLE, HotColdLocation.FREMENNIK_PROVINCE_MISC_COURTYARD, HotColdLocation.FREMENNIK_PROVINCE_FREMMY_ISLES_MINE, HotColdLocation.FREMENNIK_PROVINCE_WEST_ISLES_MINE, HotColdLocation.FREMENNIK_PROVINCE_WEST_JATIZSO_ENTRANCE, HotColdLocation.FREMENNIK_PROVINCE_PIRATES_COVE, HotColdLocation.FREMENNIK_PROVINCE_ASTRAL_ALTER, HotColdLocation.FREMENNIK_PROVINCE_LUNAR_VILLAGE, HotColdLocation.FREMENNIK_PROVINCE_LUNAR_NORTH, HotColdLocation.ICE_MOUNTAIN, HotColdLocation.ISLE_OF_SOULS_MINE, HotColdLocation.KANDARIN_SINCLAR_MANSION, HotColdLocation.KANDARIN_CATHERBY, HotColdLocation.KANDARIN_GRAND_TREE, HotColdLocation.KANDARIN_SEERS, HotColdLocation.KANDARIN_MCGRUBORS_WOOD, HotColdLocation.KANDARIN_FISHING_BUILD, HotColdLocation.KANDARIN_WITCHHAVEN, HotColdLocation.KANDARIN_NECRO_TOWER, HotColdLocation.KANDARIN_FIGHT_ARENA, HotColdLocation.KANDARIN_TREE_GNOME_VILLAGE, HotColdLocation.KANDARIN_GRAVE_OF_SCORPIUS, HotColdLocation.KANDARIN_KHAZARD_BATTLEFIELD, HotColdLocation.KANDARIN_WEST_ARDY, HotColdLocation.KANDARIN_SW_TREE_GNOME_STRONGHOLD, HotColdLocation.KANDARIN_OUTPOST, HotColdLocation.KANDARIN_BAXTORIAN_FALLS, HotColdLocation.KANDARIN_BA_AGILITY_COURSE, HotColdLocation.KARAMJA_MUSA_POINT, HotColdLocation.KARAMJA_BRIMHAVEN_FRUIT_TREE, HotColdLocation.KARAMJA_WEST_BRIMHAVEN, HotColdLocation.KARAMJA_GLIDER, HotColdLocation.KARAMJA_KHARAZI_NE, HotColdLocation.KARAMJA_KHARAZI_SW, HotColdLocation.KARAMJA_CRASH_ISLAND, HotColdLocation.LUMBRIDGE_COW_FIELD, HotColdLocation.MISTHALIN_VARROCK_STONE_CIRCLE, HotColdLocation.MISTHALIN_LUMBRIDGE, HotColdLocation.MISTHALIN_LUMBRIDGE_2, HotColdLocation.MISTHALIN_GERTUDES, HotColdLocation.MISTHALIN_DRAYNOR_BANK, HotColdLocation.MISTHALIN_LUMBER_YARD, HotColdLocation.MORYTANIA_BURGH_DE_ROTT, HotColdLocation.MORYTANIA_DARKMEYER, HotColdLocation.MORYTANIA_PORT_PHASMATYS, HotColdLocation.MORYTANIA_HOLLOWS, HotColdLocation.MORYTANIA_SWAMP, HotColdLocation.MORYTANIA_HAUNTED_MINE, HotColdLocation.MORYTANIA_MAUSOLEUM, HotColdLocation.MORYTANIA_MOS_LES_HARMLESS, HotColdLocation.MORYTANIA_MOS_LES_HARMLESS_BAR, HotColdLocation.MORYTANIA_DRAGONTOOTH_NORTH, HotColdLocation.MORYTANIA_DRAGONTOOTH_SOUTH, HotColdLocation.MORYTANIA_SLEPE_TENTS, HotColdLocation.NORTHEAST_OF_AL_KHARID_MINE, HotColdLocation.SAIL_GREAT_CONCH, HotColdLocation.SAIL_ISLE_OF_SERPENTS, HotColdLocation.SAIL_DRUMSTICK_ISLE, HotColdLocation.SAIL_BUCCANEERS_HAVEN, HotColdLocation.VARLAMORE_BAZAAR, HotColdLocation.VARLAMORE_LOCUS_OASIS, HotColdLocation.VARLAMORE_RAINFOREST_CENTRE, HotColdLocation.VARLAMORE_SUNSET_COAST, HotColdLocation.VARLAMORE_VILLA_LUCENS, HotColdLocation.WESTERN_PROVINCE_EAGLES_PEAK, HotColdLocation.WESTERN_PROVINCE_PISCATORIS, HotColdLocation.WESTERN_PROVINCE_PISCATORIS_HUNTER_AREA, HotColdLocation.WESTERN_PROVINCE_ARANDAR, HotColdLocation.WESTERN_PROVINCE_ELF_CAMP_EAST, HotColdLocation.WESTERN_PROVINCE_ELF_CAMP_NW, HotColdLocation.WESTERN_PROVINCE_LLETYA, HotColdLocation.WESTERN_PROVINCE_TYRAS, HotColdLocation.WESTERN_PROVINCE_ZULANDRA, HotColdLocation.WILDERNESS_5, HotColdLocation.WILDERNESS_12, HotColdLocation.WILDERNESS_20, HotColdLocation.WILDERNESS_27, HotColdLocation.WILDERNESS_28, HotColdLocation.WILDERNESS_32, HotColdLocation.WILDERNESS_35, HotColdLocation.WILDERNESS_37, HotColdLocation.WILDERNESS_38, HotColdLocation.WILDERNESS_49, HotColdLocation.WILDERNESS_54, HotColdLocation.ZEAH_BLASTMINE_BANK, HotColdLocation.ZEAH_BLASTMINE_NORTH, HotColdLocation.ZEAH_LOVAKITE_FURNACE, HotColdLocation.ZEAH_LOVAKENGJ_MINE, HotColdLocation.ZEAH_SULPHR_MINE, HotColdLocation.ZEAH_SHAYZIEN_BANK, HotColdLocation.ZEAH_OVERPASS, HotColdLocation.ZEAH_LIZARDMAN, HotColdLocation.ZEAH_COMBAT_RING, HotColdLocation.ZEAH_SHAYZIEN_BANK_2, HotColdLocation.ZEAH_LIBRARY, HotColdLocation.ZEAH_HOUSECHURCH, HotColdLocation.ZEAH_DARK_ALTAR, HotColdLocation.ZEAH_ARCEUUS_HOUSE, HotColdLocation.ZEAH_ESSENCE_MINE_NE, HotColdLocation.ZEAH_PISCARILUS_MINE, HotColdLocation.ZEAH_GOLDEN_FIELD_TAVERN, HotColdLocation.ZEAH_MESS_HALL, HotColdLocation.ZEAH_WATSONS_HOUSE, HotColdLocation.ZEAH_VANNAHS_FARM_STORE, HotColdLocation.ZEAH_FARMING_GUILD_W, HotColdLocation.ZEAH_DAIRY_COW, HotColdLocation.ZEAH_CRIMSON_SWIFTS]; }

  type;
  worldPoint;
  hotColdArea;
  area;
  enemy;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getWorldPoint() {
    return this.worldPoint;
  }

  setWorldPoint(v) {
    this.worldPoint = v;
  }

  getHotColdArea() {
    return this.hotColdArea;
  }

  setHotColdArea(v) {
    this.hotColdArea = v;
  }

  getArea() {
    return this.area;
  }

  setArea(v) {
    this.area = v;
  }

  getEnemy() {
    return this.enemy;
  }

  setEnemy(v) {
    this.enemy = v;
  }

  static __ctorParams = {
    4: [{ type: "HotColdType" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "HotColdArea", ctor: () => HotColdArea }, { type: "String", ctor: () => String }],
  };

  __chain5(a0, a1, a2, a3, a4) {
    this.type = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.worldPoint = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.hotColdArea = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.area = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.enemy = a4;
    if (typeof a4 === 'function') a4.test = a4;
  }

  constructor(type, worldPoint, hotColdArea, areaDescription) {
    this.__chain5(type, worldPoint, hotColdArea, areaDescription, null);
    Preconditions.checkArgument((type == BEGINNER), "locations without bosses must be beginner");
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdLocation.__clinitDone) return;
    HotColdLocation.__clinitDone = true;
  }

  getRect() {
    let digRadius = (this.isBeginnerClue() ? HotColdTemperature.BEGINNER_VISIBLY_SHAKING.getMaxDistance() : HotColdTemperature.MASTER_VISIBLY_SHAKING.getMaxDistance());
    return new Rectangle((this.worldPoint.getX() - digRadius), (this.worldPoint.getY() - digRadius), ((digRadius * 2) + 1), ((digRadius * 2) + 1));
  }

  isBeginnerClue() {
    return (this.type == BEGINNER);
  }

}


export class HotColdType {
  static BEGINNER = Object.assign(new HotColdType(), { __enumName: "BEGINNER" });
  static MASTER = Object.assign(new HotColdType(), { __enumName: "MASTER" });
  name() { return this.__enumName; }
  static values() { return [HotColdType.BEGINNER, HotColdType.MASTER]; }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdType.__clinitDone) return;
    HotColdType.__clinitDone = true;
  }

}

