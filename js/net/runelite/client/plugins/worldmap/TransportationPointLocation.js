import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TransportationPointLocation {
  static ALDARIN_TO_SUNSET_COAST = Object.assign(new TransportationPointLocation(), { __enumName: "ALDARIN_TO_SUNSET_COAST" });
  static ARDOUGNE_TO_BRIMHAVEN = Object.assign(new TransportationPointLocation(), { __enumName: "ARDOUGNE_TO_BRIMHAVEN" });
  static ARDOUGNE_TO_FISHINGPLAT = Object.assign(new TransportationPointLocation(), { __enumName: "ARDOUGNE_TO_FISHINGPLAT" });
  static BRIMHAVEN_TO_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "BRIMHAVEN_TO_ARDOUGNE" });
  static RIMMINGTON_TO_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "RIMMINGTON_TO_ARDOUGNE" });
  static CATHERBY_TO_KEEP_LE_FAYE = Object.assign(new TransportationPointLocation(), { __enumName: "CATHERBY_TO_KEEP_LE_FAYE" });
  static CORSAIR_TO_RIMMINGTON = Object.assign(new TransportationPointLocation(), { __enumName: "CORSAIR_TO_RIMMINGTON" });
  static DRAGONTOOTH_TO_PHASMATYS = Object.assign(new TransportationPointLocation(), { __enumName: "DRAGONTOOTH_TO_PHASMATYS" });
  static DIGSITE_TO_FOSSIL = Object.assign(new TransportationPointLocation(), { __enumName: "DIGSITE_TO_FOSSIL" });
  static ENTRANA_TO_PORTSARIM = Object.assign(new TransportationPointLocation(), { __enumName: "ENTRANA_TO_PORTSARIM" });
  static FISHINGPLAT_TO_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "FISHINGPLAT_TO_ARDOUGNE" });
  static HARMLESS_TO_PORT_PHASMATYS = Object.assign(new TransportationPointLocation(), { __enumName: "HARMLESS_TO_PORT_PHASMATYS" });
  static ICEBERG_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "ICEBERG_TO_RELLEKKA" });
  static ISLAND_OF_STONE_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "ISLAND_OF_STONE_TO_RELLEKKA" });
  static ISLAND_TO_APE_ATOLL = Object.assign(new TransportationPointLocation(), { __enumName: "ISLAND_TO_APE_ATOLL" });
  static JATIZSO_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "JATIZSO_TO_RELLEKKA" });
  static KARAMJA_TO_PORTSARIM_PANDEMONIUM = Object.assign(new TransportationPointLocation(), { __enumName: "KARAMJA_TO_PORTSARIM_PANDEMONIUM" });
  static KARAMJA_TO_PORT_KHAZARD = Object.assign(new TransportationPointLocation(), { __enumName: "KARAMJA_TO_PORT_KHAZARD" });
  static LANDSEND_TO_PORTSARIM_PORTPISCARILIUS = Object.assign(new TransportationPointLocation(), { __enumName: "LANDSEND_TO_PORTSARIM_PORTPISCARILIUS" });
  static LUNAR_ISLE_TO_PIRATES_COVE = Object.assign(new TransportationPointLocation(), { __enumName: "LUNAR_ISLE_TO_PIRATES_COVE" });
  static MISCELLANIA_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "MISCELLANIA_TO_RELLEKKA" });
  static NEITIZNOT_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "NEITIZNOT_TO_RELLEKKA" });
  static PANDEMONIUM_TO_PORTSARIM_MUSA = Object.assign(new TransportationPointLocation(), { __enumName: "PANDEMONIUM_TO_PORTSARIM_MUSA" });
  static PESTCONTROL_TO_PORTSARIM = Object.assign(new TransportationPointLocation(), { __enumName: "PESTCONTROL_TO_PORTSARIM" });
  static PIRATES_COVE_TO_LUNAR_ISLE = Object.assign(new TransportationPointLocation(), { __enumName: "PIRATES_COVE_TO_LUNAR_ISLE" });
  static PIRATES_COVE_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "PIRATES_COVE_TO_RELLEKKA" });
  static PORT_PHASMATYS_TO_DRAGONTOOTH = Object.assign(new TransportationPointLocation(), { __enumName: "PORT_PHASMATYS_TO_DRAGONTOOTH" });
  static PORT_PHASMATYS_TO_HARMLESS = Object.assign(new TransportationPointLocation(), { __enumName: "PORT_PHASMATYS_TO_HARMLESS" });
  static PORT_PISCARILIUS_TO_PORTSARIM_LANDSEND = Object.assign(new TransportationPointLocation(), { __enumName: "PORT_PISCARILIUS_TO_PORTSARIM_LANDSEND" });
  static PORTSARIM_TO_GREAT_KOUREND = Object.assign(new TransportationPointLocation(), { __enumName: "PORTSARIM_TO_GREAT_KOUREND" });
  static PORTSARIM_TO_ENTRANA = Object.assign(new TransportationPointLocation(), { __enumName: "PORTSARIM_TO_ENTRANA" });
  static PORTSARIM_TO_MUSAPOINT_PANDEMONIUM = Object.assign(new TransportationPointLocation(), { __enumName: "PORTSARIM_TO_MUSAPOINT_PANDEMONIUM" });
  static PORTSARIM_TO_CRANDOR = Object.assign(new TransportationPointLocation(), { __enumName: "PORTSARIM_TO_CRANDOR" });
  static PORTSARIM_TO_PEST_CONTROL = Object.assign(new TransportationPointLocation(), { __enumName: "PORTSARIM_TO_PEST_CONTROL" });
  static RELLEKKA_TO_JATIZSO_NEITIZNOT = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_JATIZSO_NEITIZNOT" });
  static RELLEKKA_TO_MISCELLANIA = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_MISCELLANIA" });
  static RELLEKKA_TO_PIRATES_COVE = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_PIRATES_COVE" });
  static RELLEKKA_TO_WATERBIRTH = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_WATERBIRTH" });
  static RELLEKKA_TO_WEISS_ICEBERG = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_WEISS_ICEBERG" });
  static RELLEKKA_TO_UNGAEL = Object.assign(new TransportationPointLocation(), { __enumName: "RELLEKKA_TO_UNGAEL" });
  static RIMMINGTON_TO_CORSAIR_COVE = Object.assign(new TransportationPointLocation(), { __enumName: "RIMMINGTON_TO_CORSAIR_COVE" });
  static SUNSET_COAST_TO_ALDARIN = Object.assign(new TransportationPointLocation(), { __enumName: "SUNSET_COAST_TO_ALDARIN" });
  static WATERBIRTH_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "WATERBIRTH_TO_RELLEKKA" });
  static WEISS_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "WEISS_TO_RELLEKKA" });
  static UNGAEL_TO_RELLEKKA = Object.assign(new TransportationPointLocation(), { __enumName: "UNGAEL_TO_RELLEKKA" });
  static ROW_BOAT_BATTLEFRONT = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_BATTLEFRONT" });
  static ROW_BOAT_BRAIN_DEATH = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_BRAIN_DEATH" });
  static ROW_BOAT_BURGH_DE_ROTT = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_BURGH_DE_ROTT" });
  static ROW_BOAT_CRABCLAW = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CRABCLAW" });
  static ROW_BOAT_CUSTODIA_SOUTH = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CUSTODIA_SOUTH" });
  static ROW_BOAT_CUSTODIA_WEST = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CUSTODIA_WEST" });
  static ROW_BOAT_DIVING_ISLAND = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_DIVING_ISLAND" });
  static ROW_BOAT_FISHING_GUILD = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_FISHING_GUILD" });
  static ROW_BOAT_GNOME_STRONGHOLD = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_GNOME_STRONGHOLD" });
  static ROW_BOAT_FISHING_COLONY = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_FISHING_COLONY" });
  static ROW_BOAT_HEMENSTER = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_HEMENSTER" });
  static ROW_BOAT_HOSIDIUS = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_HOSIDIUS" });
  static ROW_BOAT_LITHKREN = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_LITHKREN" });
  static ROW_BOAT_LUMBRIDGE = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_LUMBRIDGE" });
  static ROW_BOAT_MOLCH = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MOLCH" });
  static ROW_BOAT_MOLCH_ISLAND = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MOLCH_ISLAND" });
  static ROW_BOAT_MORT = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MORT" });
  static ROW_BOAT_MORT_SWAMP = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MORT_SWAMP" });
  static ROW_BOAT_MUSEUM_CAMP = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MUSEUM_CAMP" });
  static ROW_BOAT_MUSHROOM_FOREST_WEST = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MUSHROOM_FOREST_WEST" });
  static ROW_BOAT_MUSHROOM_FOREST_NE = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MUSHROOM_FOREST_NE" });
  static ROW_BOAT_PORT_PHASMATYS_NORTH = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_PORT_PHASMATYS_NORTH" });
  static ROW_BOAT_PORT_PHASMATYS_EAST = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_PORT_PHASMATYS_EAST" });
  static ROW_BOAT_SHAYZIEN = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_SHAYZIEN" });
  static ROW_BOAT_SLEPE = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_SLEPE" });
  static ROW_BOAT_MOUNT_QUIDAMORTEM = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_MOUNT_QUIDAMORTEM" });
  static ROW_BOAT_STRANGLEWOOD = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_STRANGLEWOOD" });
  static SMALL_BOAT_GLOOMTHORN_TRAIL = Object.assign(new TransportationPointLocation(), { __enumName: "SMALL_BOAT_GLOOMTHORN_TRAIL" });
  static SMALL_BOAT_TAL_TEKLAN = Object.assign(new TransportationPointLocation(), { __enumName: "SMALL_BOAT_TAL_TEKLAN" });
  static SMALL_BOAT_KASTORI = Object.assign(new TransportationPointLocation(), { __enumName: "SMALL_BOAT_KASTORI" });
  static OGRE_BOAT_FELDIP = Object.assign(new TransportationPointLocation(), { __enumName: "OGRE_BOAT_FELDIP" });
  static OGRE_BOAT_KARAMJA = Object.assign(new TransportationPointLocation(), { __enumName: "OGRE_BOAT_KARAMJA" });
  static ROW_BOAT_CONCH_NORTH = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CONCH_NORTH" });
  static ROW_BOAT_CONCH_EAST = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CONCH_EAST" });
  static ROW_BOAT_CONCH_SUMMER_SHORE = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CONCH_SUMMER_SHORE" });
  static ROW_BOAT_TEAR_OF_THE_SOUL = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_TEAR_OF_THE_SOUL" });
  static ROW_BOAT_ISLE_OF_SOULS = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_ISLE_OF_SOULS" });
  static ROW_BOAT_ANGLERS_RETREAT = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_ANGLERS_RETREAT" });
  static ROW_BOAT_CORSAIR_COVE = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_CORSAIR_COVE" });
  static ROW_BOAT_VATRACHOS_ISLAND = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_VATRACHOS_ISLAND" });
  static ROW_BOAT_STONECUTTER_OUTPOST = Object.assign(new TransportationPointLocation(), { __enumName: "ROW_BOAT_STONECUTTER_OUTPOST" });
  static CHARTER_ALDARIN = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_ALDARIN" });
  static CHARTER_BRIMHAVEN = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_BRIMHAVEN" });
  static CHARTER_CATHERBY = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_CATHERBY" });
  static CHARTER_CIVITAS_ILLA_FORTIS = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_CIVITAS_ILLA_FORTIS" });
  static CHARTER_CORSAIR_ = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_CORSAIR_" });
  static CHARTER_DEEPFIN_POINT = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_DEEPFIN_POINT" });
  static CHARTER_KARAMJA_NORTH = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_KARAMJA_NORTH" });
  static CHARTER_KARAMJA_EAST = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_KARAMJA_EAST" });
  static CHARTER_KHAZARD = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_KHAZARD" });
  static CHARTER_MOSLE_HARMLESS = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_MOSLE_HARMLESS" });
  static CHARTER_PORT_PHASMATYS = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_PORT_PHASMATYS" });
  static CHARTER_PORTSARIM = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_PORTSARIM" });
  static CHARTER_RED_ROCK = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_RED_ROCK" });
  static CHARTER_TYRAS = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_TYRAS" });
  static CHARTER_PANDEMONIUM = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_PANDEMONIUM" });
  static CHARTER_PRIFDDINAS = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_PRIFDDINAS" });
  static CHARTER_PRIFDDINAS_INSTANCE = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_PRIFDDINAS_INSTANCE" });
  static CHARTER_SUMMER_SHORE = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_SUMMER_SHORE" });
  static CHARTER_SUNSET_COAST = Object.assign(new TransportationPointLocation(), { __enumName: "CHARTER_SUNSET_COAST" });
  static FERRY_AL_KHARID = Object.assign(new TransportationPointLocation(), { __enumName: "FERRY_AL_KHARID" });
  static FERRY_RUINS_OF_UNKAH = Object.assign(new TransportationPointLocation(), { __enumName: "FERRY_RUINS_OF_UNKAH" });
  static MINE_CART_ARCEUUS = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_ARCEUUS" });
  static MINE_CART_FARMING_GUILD = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_FARMING_GUILD" });
  static MINE_CART_GRANDEXCHANGE = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_GRANDEXCHANGE" });
  static MINE_CART_HOSIDIUS_SOUTH = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_HOSIDIUS_SOUTH" });
  static MINE_CART_HOSIDIUS_WEST = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_HOSIDIUS_WEST" });
  static MINE_CART_ICE_MOUNTAIN = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_ICE_MOUNTAIN" });
  static MINE_CART_KELDAGRIM = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_KELDAGRIM" });
  static MINE_CART_KINGSTOWN = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_KINGSTOWN" });
  static MINE_CART_KOUREND_WOODLAND = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_KOUREND_WOODLAND" });
  static MINE_CART_LOVAKENGJ = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_LOVAKENGJ" });
  static MINE_CART_MOUNT_QUIDAMORTEM = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_MOUNT_QUIDAMORTEM" });
  static MINE_CART_NORTHERN_TUNDRAS = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_NORTHERN_TUNDRAS" });
  static MINE_CART_PORT_PISCARILIUS = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_PORT_PISCARILIUS" });
  static MINE_CART_SHAYZIEN_EAST = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_SHAYZIEN_EAST" });
  static MINE_CART_SHAYZIEN_WEST = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_SHAYZIEN_WEST" });
  static MINE_CART_WHITE_WOLF_MOUNTAIN = Object.assign(new TransportationPointLocation(), { __enumName: "MINE_CART_WHITE_WOLF_MOUNTAIN" });
  static CART_TO_BRIMHAVEN = Object.assign(new TransportationPointLocation(), { __enumName: "CART_TO_BRIMHAVEN" });
  static CART_TO_SHILO = Object.assign(new TransportationPointLocation(), { __enumName: "CART_TO_SHILO" });
  static CANOE_BARBVILLAGE = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_BARBVILLAGE" });
  static CANOE_CHAMPIONSGUILD = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_CHAMPIONSGUILD" });
  static CANOE_EDGEVILLE = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_EDGEVILLE" });
  static CANOE_LUMBRIDGE = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_LUMBRIDGE" });
  static CANOE_FEROXENCLAVE = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_FEROXENCLAVE" });
  static CANOE_CASTLEWARS = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_CASTLEWARS" });
  static CANOE_GNOMEVILLAGE = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_GNOMEVILLAGE" });
  static CANOE_CLOCKTOWER = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_CLOCKTOWER" });
  static CANOE_CHAOSDRUIDTOWER = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_CHAOSDRUIDTOWER" });
  static CANOE_GNOMESTRONGHOLD = Object.assign(new TransportationPointLocation(), { __enumName: "CANOE_GNOMESTRONGHOLD" });
  static GNOME_GLIDER_KHARID = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_KHARID" });
  static GNOME_GLIDER_APE_ATOLL = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_APE_ATOLL" });
  static GNOME_GLIDER_KARAMJA = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_KARAMJA" });
  static GNOME_GLIDER_FELDIP = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_FELDIP" });
  static GNOME_GLIDER_GNOMESTRONGHOLD = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_GNOMESTRONGHOLD" });
  static GNOME_GLIDER_WHITEWOLF = Object.assign(new TransportationPointLocation(), { __enumName: "GNOME_GLIDER_WHITEWOLF" });
  static BALLOON_VARROCK = Object.assign(new TransportationPointLocation(), { __enumName: "BALLOON_VARROCK" });
  static BALLOON_YANILLE = Object.assign(new TransportationPointLocation(), { __enumName: "BALLOON_YANILLE" });
  static BALLOON_GNOMESTRONGHOLD = Object.assign(new TransportationPointLocation(), { __enumName: "BALLOON_GNOMESTRONGHOLD" });
  static BALLOON_TAVERLEY = Object.assign(new TransportationPointLocation(), { __enumName: "BALLOON_TAVERLEY" });
  static BALLOON_FALADOR = Object.assign(new TransportationPointLocation(), { __enumName: "BALLOON_FALADOR" });
  static SPIRITTREE_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_ARDOUGNE" });
  static SPIRITTREE_CORSAIR = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_CORSAIR" });
  static SPIRITTREE_GNOMESTRONGHOLD = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_GNOMESTRONGHOLD" });
  static SPIRITTREE_GNOMEVILLAGE = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_GNOMEVILLAGE" });
  static SPIRITTREE_GRANDEXCHANGE = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_GRANDEXCHANGE" });
  static SPIRITTREE_LAGUNA_AURORAE = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_LAGUNA_AURORAE" });
  static SPIRITTREE_PRIFDDINAS = Object.assign(new TransportationPointLocation(), { __enumName: "SPIRITTREE_PRIFDDINAS" });
  static CARPET_KHARID = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_KHARID" });
  static CARPET_BEDABIN = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_BEDABIN" });
  static CARPET_POLLNIVNEACH_NORTH = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_POLLNIVNEACH_NORTH" });
  static CARPET_POLLNIVNEACH_SOUTH = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_POLLNIVNEACH_SOUTH" });
  static CARPET_NARDAH = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_NARDAH" });
  static CARPET_SOPHANEM = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_SOPHANEM" });
  static CARPET_MENAPHOS = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_MENAPHOS" });
  static CARPET_UZER = Object.assign(new TransportationPointLocation(), { __enumName: "CARPET_UZER" });
  static TELEPORT_ARCHIVE_FROM_ARCEUUS = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_ARCHIVE_FROM_ARCEUUS" });
  static TELEPORT_HARMLESS_FROM_HARMONY = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_HARMLESS_FROM_HARMONY" });
  static TELEPORT_RUNE_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_RUNE_ARDOUGNE" });
  static TELEPORT_RUNE_YANILLE = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_RUNE_YANILLE" });
  static TELEPORT_SORCERESS_GARDEN = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_SORCERESS_GARDEN" });
  static TELEPORT_PRIFDDINAS_LIBRARY = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORT_PRIFDDINAS_LIBRARY" });
  static MOUNTAIN_GUIDE_QUIDAMORTEM = Object.assign(new TransportationPointLocation(), { __enumName: "MOUNTAIN_GUIDE_QUIDAMORTEM" });
  static MOUNTAIN_GUIDE_QUIDAMORTEM_SOUTH = Object.assign(new TransportationPointLocation(), { __enumName: "MOUNTAIN_GUIDE_QUIDAMORTEM_SOUTH" });
  static MOUNTAIN_GUIDE_WALL = Object.assign(new TransportationPointLocation(), { __enumName: "MOUNTAIN_GUIDE_WALL" });
  static MOUNTAIN_GUIDE_QUETZACALLI_GORGE = Object.assign(new TransportationPointLocation(), { __enumName: "MOUNTAIN_GUIDE_QUETZACALLI_GORGE" });
  static MOUNTAIN_GUIDE_AUBURN_VALLEY = Object.assign(new TransportationPointLocation(), { __enumName: "MOUNTAIN_GUIDE_AUBURN_VALLEY" });
  static ALTER_KOUREND_UNDERGROUND = Object.assign(new TransportationPointLocation(), { __enumName: "ALTER_KOUREND_UNDERGROUND" });
  static FAIRY_RING_ZANARIS_TO_KHARID = Object.assign(new TransportationPointLocation(), { __enumName: "FAIRY_RING_ZANARIS_TO_KHARID" });
  static FAIRY_RING_ZANARIS_TO_SHACK = Object.assign(new TransportationPointLocation(), { __enumName: "FAIRY_RING_ZANARIS_TO_SHACK" });
  static MUSHTREE_MUSHROOM_FOREST = Object.assign(new TransportationPointLocation(), { __enumName: "MUSHTREE_MUSHROOM_FOREST" });
  static MUSHTREE_TAR_SWAMP = Object.assign(new TransportationPointLocation(), { __enumName: "MUSHTREE_TAR_SWAMP" });
  static MUSHTREE_VERDANT_VALLEY = Object.assign(new TransportationPointLocation(), { __enumName: "MUSHTREE_VERDANT_VALLEY" });
  static MYTHS_GUILD_PORTAL = Object.assign(new TransportationPointLocation(), { __enumName: "MYTHS_GUILD_PORTAL" });
  static SOUL_WARS_PORTAL = Object.assign(new TransportationPointLocation(), { __enumName: "SOUL_WARS_PORTAL" });
  static TELEPORTER_THE_PALACE = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_THE_PALACE" });
  static TELEPORTER_THE_PLAZA = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_THE_PLAZA" });
  static TELEPORTER_THE_CATHEDRAL = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_THE_CATHEDRAL" });
  static TELEPORTER_WESTERN_RESIDENTIAL_DISTRICT = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_WESTERN_RESIDENTIAL_DISTRICT" });
  static TELEPORTER_EASTERN_RESIDENTIAL_DISTRICT = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_EASTERN_RESIDENTIAL_DISTRICT" });
  static TELEPORTER_NORTHERN_SCIENCE_DISTRICT = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_NORTHERN_SCIENCE_DISTRICT" });
  static TELEPORTER_SOUTHERN_SCIENCE_DISTRICT = Object.assign(new TransportationPointLocation(), { __enumName: "TELEPORTER_SOUTHERN_SCIENCE_DISTRICT" });
  static TRAIN_KELDAGRIM = Object.assign(new TransportationPointLocation(), { __enumName: "TRAIN_KELDAGRIM" });
  static WILDERNESS_LEVER_ARDOUGNE = Object.assign(new TransportationPointLocation(), { __enumName: "WILDERNESS_LEVER_ARDOUGNE" });
  static WILDERNESS_LEVER_EDGEVILLE = Object.assign(new TransportationPointLocation(), { __enumName: "WILDERNESS_LEVER_EDGEVILLE" });
  static WILDERNESS_LEVER_WILDERNESS = Object.assign(new TransportationPointLocation(), { __enumName: "WILDERNESS_LEVER_WILDERNESS" });
  static SHIPYARD_RETURN = Object.assign(new TransportationPointLocation(), { __enumName: "SHIPYARD_RETURN" });
  static QUETZAL_ALDARIN = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_ALDARIN" });
  static QUETZAL_AUBURNVALE = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_AUBURNVALE" });
  static QUETZAL_AVIUM_SAVANNAH_NORTH_EAST = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_AVIUM_SAVANNAH_NORTH_EAST" });
  static QUETZAL_AVIUM_SAVANNAH_SOUTH = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_AVIUM_SAVANNAH_SOUTH" });
  static QUETZAL_CAM_TORUM = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_CAM_TORUM" });
  static QUETZAL_EAST_CIVITAS_ILLA_FORTIS = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_EAST_CIVITAS_ILLA_FORTIS" });
  static QUETZAL_HUNTER_GUILD = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_HUNTER_GUILD" });
  static QUETZAL_KASTORI = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_KASTORI" });
  static QUETZAL_QUETZACALLI_GORGE = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_QUETZACALLI_GORGE" });
  static QUETZAL_SALVAGER_OVERLOOK = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_SALVAGER_OVERLOOK" });
  static QUETZAL_SUNSET_COAST = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_SUNSET_COAST" });
  static QUETZAL_RALOS_RISE = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_RALOS_RISE" });
  static QUETZAL_TAL_TEKLAN = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_TAL_TEKLAN" });
  static QUETZAL_VARLAMORE_VARROCK = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_VARLAMORE_VARROCK" });
  static QUETZAL_VARROCK_VARLAMORE = Object.assign(new TransportationPointLocation(), { __enumName: "QUETZAL_VARROCK_VARLAMORE" });
  name() { return this.__enumName; }
  static values() { return [TransportationPointLocation.ALDARIN_TO_SUNSET_COAST, TransportationPointLocation.ARDOUGNE_TO_BRIMHAVEN, TransportationPointLocation.ARDOUGNE_TO_FISHINGPLAT, TransportationPointLocation.BRIMHAVEN_TO_ARDOUGNE, TransportationPointLocation.RIMMINGTON_TO_ARDOUGNE, TransportationPointLocation.CATHERBY_TO_KEEP_LE_FAYE, TransportationPointLocation.CORSAIR_TO_RIMMINGTON, TransportationPointLocation.DRAGONTOOTH_TO_PHASMATYS, TransportationPointLocation.DIGSITE_TO_FOSSIL, TransportationPointLocation.ENTRANA_TO_PORTSARIM, TransportationPointLocation.FISHINGPLAT_TO_ARDOUGNE, TransportationPointLocation.HARMLESS_TO_PORT_PHASMATYS, TransportationPointLocation.ICEBERG_TO_RELLEKKA, TransportationPointLocation.ISLAND_OF_STONE_TO_RELLEKKA, TransportationPointLocation.ISLAND_TO_APE_ATOLL, TransportationPointLocation.JATIZSO_TO_RELLEKKA, TransportationPointLocation.KARAMJA_TO_PORTSARIM_PANDEMONIUM, TransportationPointLocation.KARAMJA_TO_PORT_KHAZARD, TransportationPointLocation.LANDSEND_TO_PORTSARIM_PORTPISCARILIUS, TransportationPointLocation.LUNAR_ISLE_TO_PIRATES_COVE, TransportationPointLocation.MISCELLANIA_TO_RELLEKKA, TransportationPointLocation.NEITIZNOT_TO_RELLEKKA, TransportationPointLocation.PANDEMONIUM_TO_PORTSARIM_MUSA, TransportationPointLocation.PESTCONTROL_TO_PORTSARIM, TransportationPointLocation.PIRATES_COVE_TO_LUNAR_ISLE, TransportationPointLocation.PIRATES_COVE_TO_RELLEKKA, TransportationPointLocation.PORT_PHASMATYS_TO_DRAGONTOOTH, TransportationPointLocation.PORT_PHASMATYS_TO_HARMLESS, TransportationPointLocation.PORT_PISCARILIUS_TO_PORTSARIM_LANDSEND, TransportationPointLocation.PORTSARIM_TO_GREAT_KOUREND, TransportationPointLocation.PORTSARIM_TO_ENTRANA, TransportationPointLocation.PORTSARIM_TO_MUSAPOINT_PANDEMONIUM, TransportationPointLocation.PORTSARIM_TO_CRANDOR, TransportationPointLocation.PORTSARIM_TO_PEST_CONTROL, TransportationPointLocation.RELLEKKA_TO_JATIZSO_NEITIZNOT, TransportationPointLocation.RELLEKKA_TO_MISCELLANIA, TransportationPointLocation.RELLEKKA_TO_PIRATES_COVE, TransportationPointLocation.RELLEKKA_TO_WATERBIRTH, TransportationPointLocation.RELLEKKA_TO_WEISS_ICEBERG, TransportationPointLocation.RELLEKKA_TO_UNGAEL, TransportationPointLocation.RIMMINGTON_TO_CORSAIR_COVE, TransportationPointLocation.SUNSET_COAST_TO_ALDARIN, TransportationPointLocation.WATERBIRTH_TO_RELLEKKA, TransportationPointLocation.WEISS_TO_RELLEKKA, TransportationPointLocation.UNGAEL_TO_RELLEKKA, TransportationPointLocation.ROW_BOAT_BATTLEFRONT, TransportationPointLocation.ROW_BOAT_BRAIN_DEATH, TransportationPointLocation.ROW_BOAT_BURGH_DE_ROTT, TransportationPointLocation.ROW_BOAT_CRABCLAW, TransportationPointLocation.ROW_BOAT_CUSTODIA_SOUTH, TransportationPointLocation.ROW_BOAT_CUSTODIA_WEST, TransportationPointLocation.ROW_BOAT_DIVING_ISLAND, TransportationPointLocation.ROW_BOAT_FISHING_GUILD, TransportationPointLocation.ROW_BOAT_GNOME_STRONGHOLD, TransportationPointLocation.ROW_BOAT_FISHING_COLONY, TransportationPointLocation.ROW_BOAT_HEMENSTER, TransportationPointLocation.ROW_BOAT_HOSIDIUS, TransportationPointLocation.ROW_BOAT_LITHKREN, TransportationPointLocation.ROW_BOAT_LUMBRIDGE, TransportationPointLocation.ROW_BOAT_MOLCH, TransportationPointLocation.ROW_BOAT_MOLCH_ISLAND, TransportationPointLocation.ROW_BOAT_MORT, TransportationPointLocation.ROW_BOAT_MORT_SWAMP, TransportationPointLocation.ROW_BOAT_MUSEUM_CAMP, TransportationPointLocation.ROW_BOAT_MUSHROOM_FOREST_WEST, TransportationPointLocation.ROW_BOAT_MUSHROOM_FOREST_NE, TransportationPointLocation.ROW_BOAT_PORT_PHASMATYS_NORTH, TransportationPointLocation.ROW_BOAT_PORT_PHASMATYS_EAST, TransportationPointLocation.ROW_BOAT_SHAYZIEN, TransportationPointLocation.ROW_BOAT_SLEPE, TransportationPointLocation.ROW_BOAT_MOUNT_QUIDAMORTEM, TransportationPointLocation.ROW_BOAT_STRANGLEWOOD, TransportationPointLocation.SMALL_BOAT_GLOOMTHORN_TRAIL, TransportationPointLocation.SMALL_BOAT_TAL_TEKLAN, TransportationPointLocation.SMALL_BOAT_KASTORI, TransportationPointLocation.OGRE_BOAT_FELDIP, TransportationPointLocation.OGRE_BOAT_KARAMJA, TransportationPointLocation.ROW_BOAT_CONCH_NORTH, TransportationPointLocation.ROW_BOAT_CONCH_EAST, TransportationPointLocation.ROW_BOAT_CONCH_SUMMER_SHORE, TransportationPointLocation.ROW_BOAT_TEAR_OF_THE_SOUL, TransportationPointLocation.ROW_BOAT_ISLE_OF_SOULS, TransportationPointLocation.ROW_BOAT_ANGLERS_RETREAT, TransportationPointLocation.ROW_BOAT_CORSAIR_COVE, TransportationPointLocation.ROW_BOAT_VATRACHOS_ISLAND, TransportationPointLocation.ROW_BOAT_STONECUTTER_OUTPOST, TransportationPointLocation.CHARTER_ALDARIN, TransportationPointLocation.CHARTER_BRIMHAVEN, TransportationPointLocation.CHARTER_CATHERBY, TransportationPointLocation.CHARTER_CIVITAS_ILLA_FORTIS, TransportationPointLocation.CHARTER_CORSAIR_, TransportationPointLocation.CHARTER_DEEPFIN_POINT, TransportationPointLocation.CHARTER_KARAMJA_NORTH, TransportationPointLocation.CHARTER_KARAMJA_EAST, TransportationPointLocation.CHARTER_KHAZARD, TransportationPointLocation.CHARTER_MOSLE_HARMLESS, TransportationPointLocation.CHARTER_PORT_PHASMATYS, TransportationPointLocation.CHARTER_PORTSARIM, TransportationPointLocation.CHARTER_RED_ROCK, TransportationPointLocation.CHARTER_TYRAS, TransportationPointLocation.CHARTER_PANDEMONIUM, TransportationPointLocation.CHARTER_PRIFDDINAS, TransportationPointLocation.CHARTER_PRIFDDINAS_INSTANCE, TransportationPointLocation.CHARTER_SUMMER_SHORE, TransportationPointLocation.CHARTER_SUNSET_COAST, TransportationPointLocation.FERRY_AL_KHARID, TransportationPointLocation.FERRY_RUINS_OF_UNKAH, TransportationPointLocation.MINE_CART_ARCEUUS, TransportationPointLocation.MINE_CART_FARMING_GUILD, TransportationPointLocation.MINE_CART_GRANDEXCHANGE, TransportationPointLocation.MINE_CART_HOSIDIUS_SOUTH, TransportationPointLocation.MINE_CART_HOSIDIUS_WEST, TransportationPointLocation.MINE_CART_ICE_MOUNTAIN, TransportationPointLocation.MINE_CART_KELDAGRIM, TransportationPointLocation.MINE_CART_KINGSTOWN, TransportationPointLocation.MINE_CART_KOUREND_WOODLAND, TransportationPointLocation.MINE_CART_LOVAKENGJ, TransportationPointLocation.MINE_CART_MOUNT_QUIDAMORTEM, TransportationPointLocation.MINE_CART_NORTHERN_TUNDRAS, TransportationPointLocation.MINE_CART_PORT_PISCARILIUS, TransportationPointLocation.MINE_CART_SHAYZIEN_EAST, TransportationPointLocation.MINE_CART_SHAYZIEN_WEST, TransportationPointLocation.MINE_CART_WHITE_WOLF_MOUNTAIN, TransportationPointLocation.CART_TO_BRIMHAVEN, TransportationPointLocation.CART_TO_SHILO, TransportationPointLocation.CANOE_BARBVILLAGE, TransportationPointLocation.CANOE_CHAMPIONSGUILD, TransportationPointLocation.CANOE_EDGEVILLE, TransportationPointLocation.CANOE_LUMBRIDGE, TransportationPointLocation.CANOE_FEROXENCLAVE, TransportationPointLocation.CANOE_CASTLEWARS, TransportationPointLocation.CANOE_GNOMEVILLAGE, TransportationPointLocation.CANOE_CLOCKTOWER, TransportationPointLocation.CANOE_CHAOSDRUIDTOWER, TransportationPointLocation.CANOE_GNOMESTRONGHOLD, TransportationPointLocation.GNOME_GLIDER_KHARID, TransportationPointLocation.GNOME_GLIDER_APE_ATOLL, TransportationPointLocation.GNOME_GLIDER_KARAMJA, TransportationPointLocation.GNOME_GLIDER_FELDIP, TransportationPointLocation.GNOME_GLIDER_GNOMESTRONGHOLD, TransportationPointLocation.GNOME_GLIDER_WHITEWOLF, TransportationPointLocation.BALLOON_VARROCK, TransportationPointLocation.BALLOON_YANILLE, TransportationPointLocation.BALLOON_GNOMESTRONGHOLD, TransportationPointLocation.BALLOON_TAVERLEY, TransportationPointLocation.BALLOON_FALADOR, TransportationPointLocation.SPIRITTREE_ARDOUGNE, TransportationPointLocation.SPIRITTREE_CORSAIR, TransportationPointLocation.SPIRITTREE_GNOMESTRONGHOLD, TransportationPointLocation.SPIRITTREE_GNOMEVILLAGE, TransportationPointLocation.SPIRITTREE_GRANDEXCHANGE, TransportationPointLocation.SPIRITTREE_LAGUNA_AURORAE, TransportationPointLocation.SPIRITTREE_PRIFDDINAS, TransportationPointLocation.CARPET_KHARID, TransportationPointLocation.CARPET_BEDABIN, TransportationPointLocation.CARPET_POLLNIVNEACH_NORTH, TransportationPointLocation.CARPET_POLLNIVNEACH_SOUTH, TransportationPointLocation.CARPET_NARDAH, TransportationPointLocation.CARPET_SOPHANEM, TransportationPointLocation.CARPET_MENAPHOS, TransportationPointLocation.CARPET_UZER, TransportationPointLocation.TELEPORT_ARCHIVE_FROM_ARCEUUS, TransportationPointLocation.TELEPORT_HARMLESS_FROM_HARMONY, TransportationPointLocation.TELEPORT_RUNE_ARDOUGNE, TransportationPointLocation.TELEPORT_RUNE_YANILLE, TransportationPointLocation.TELEPORT_SORCERESS_GARDEN, TransportationPointLocation.TELEPORT_PRIFDDINAS_LIBRARY, TransportationPointLocation.MOUNTAIN_GUIDE_QUIDAMORTEM, TransportationPointLocation.MOUNTAIN_GUIDE_QUIDAMORTEM_SOUTH, TransportationPointLocation.MOUNTAIN_GUIDE_WALL, TransportationPointLocation.MOUNTAIN_GUIDE_QUETZACALLI_GORGE, TransportationPointLocation.MOUNTAIN_GUIDE_AUBURN_VALLEY, TransportationPointLocation.ALTER_KOUREND_UNDERGROUND, TransportationPointLocation.FAIRY_RING_ZANARIS_TO_KHARID, TransportationPointLocation.FAIRY_RING_ZANARIS_TO_SHACK, TransportationPointLocation.MUSHTREE_MUSHROOM_FOREST, TransportationPointLocation.MUSHTREE_TAR_SWAMP, TransportationPointLocation.MUSHTREE_VERDANT_VALLEY, TransportationPointLocation.MYTHS_GUILD_PORTAL, TransportationPointLocation.SOUL_WARS_PORTAL, TransportationPointLocation.TELEPORTER_THE_PALACE, TransportationPointLocation.TELEPORTER_THE_PLAZA, TransportationPointLocation.TELEPORTER_THE_CATHEDRAL, TransportationPointLocation.TELEPORTER_WESTERN_RESIDENTIAL_DISTRICT, TransportationPointLocation.TELEPORTER_EASTERN_RESIDENTIAL_DISTRICT, TransportationPointLocation.TELEPORTER_NORTHERN_SCIENCE_DISTRICT, TransportationPointLocation.TELEPORTER_SOUTHERN_SCIENCE_DISTRICT, TransportationPointLocation.TRAIN_KELDAGRIM, TransportationPointLocation.WILDERNESS_LEVER_ARDOUGNE, TransportationPointLocation.WILDERNESS_LEVER_EDGEVILLE, TransportationPointLocation.WILDERNESS_LEVER_WILDERNESS, TransportationPointLocation.SHIPYARD_RETURN, TransportationPointLocation.QUETZAL_ALDARIN, TransportationPointLocation.QUETZAL_AUBURNVALE, TransportationPointLocation.QUETZAL_AVIUM_SAVANNAH_NORTH_EAST, TransportationPointLocation.QUETZAL_AVIUM_SAVANNAH_SOUTH, TransportationPointLocation.QUETZAL_CAM_TORUM, TransportationPointLocation.QUETZAL_EAST_CIVITAS_ILLA_FORTIS, TransportationPointLocation.QUETZAL_HUNTER_GUILD, TransportationPointLocation.QUETZAL_KASTORI, TransportationPointLocation.QUETZAL_QUETZACALLI_GORGE, TransportationPointLocation.QUETZAL_SALVAGER_OVERLOOK, TransportationPointLocation.QUETZAL_SUNSET_COAST, TransportationPointLocation.QUETZAL_RALOS_RISE, TransportationPointLocation.QUETZAL_TAL_TEKLAN, TransportationPointLocation.QUETZAL_VARLAMORE_VARROCK, TransportationPointLocation.QUETZAL_VARROCK_VARLAMORE]; }

  tooltip;
  location;
  target;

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

  getTarget() {
    return this.target;
  }

  setTarget(v) {
    this.target = v;
  }

  static __fieldAnns = {
    target: { type: "WorldPoint", anns: ["Nullable"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  __chain3(a0, a1, a2) {
    this.tooltip = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.location = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.target = a2;
    if (typeof a2 === 'function') a2.test = a2;
  }

  constructor(tooltip, worldPoint) {
    this.__chain3(tooltip, worldPoint, null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TransportationPointLocation.__clinitDone) return;
    TransportationPointLocation.__clinitDone = true;
  }

}

