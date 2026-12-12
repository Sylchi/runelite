import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Joiner } from '../../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class MiningSiteLocation {
  static AGILITY_PYRAMID = Object.assign(new MiningSiteLocation(), { __enumName: "AGILITY_PYRAMID" });
  static ALDARIN = Object.assign(new MiningSiteLocation(), { __enumName: "ALDARIN" });
  static AL_KHARID_MINE_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "AL_KHARID_MINE_NORTH" });
  static AL_KHARID_MINE_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "AL_KHARID_MINE_SOUTH" });
  static ANCIENT_CAVERN_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "ANCIENT_CAVERN_NORTH" });
  static ANCIENT_CAVERN_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "ANCIENT_CAVERN_SOUTH" });
  static ANCIENT_CAVERN_MIDDLE = Object.assign(new MiningSiteLocation(), { __enumName: "ANCIENT_CAVERN_MIDDLE" });
  static ARANDAR = Object.assign(new MiningSiteLocation(), { __enumName: "ARANDAR" });
  static ARANDAR_PRIFDDINAS_MAP = Object.assign(new MiningSiteLocation(), { __enumName: "ARANDAR_PRIFDDINAS_MAP" });
  static ARCEUUS_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "ARCEUUS_NORTH" });
  static ARCEUUS_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "ARCEUUS_SOUTH" });
  static ARDOUGNE_SEWERS = Object.assign(new MiningSiteLocation(), { __enumName: "ARDOUGNE_SEWERS" });
  static ARDOUGNE_SOUTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "ARDOUGNE_SOUTH_EAST" });
  static ASGARNIA_ICE_DUNGEON_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "ASGARNIA_ICE_DUNGEON_EAST" });
  static ASGARNIA_ICE_DUNGEON_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "ASGARNIA_ICE_DUNGEON_WEST" });
  static AVIUM_SAVANNAH = Object.assign(new MiningSiteLocation(), { __enumName: "AVIUM_SAVANNAH" });
  static BANDIT_CAMP_MINE = Object.assign(new MiningSiteLocation(), { __enumName: "BANDIT_CAMP_MINE" });
  static BANDIT_CAMP_QUARRY = Object.assign(new MiningSiteLocation(), { __enumName: "BANDIT_CAMP_QUARRY" });
  static BARBARIAN_VILLAGE = Object.assign(new MiningSiteLocation(), { __enumName: "BARBARIAN_VILLAGE" });
  static BATTLEFIELD = Object.assign(new MiningSiteLocation(), { __enumName: "BATTLEFIELD" });
  static BLAST_MINE_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "BLAST_MINE_EAST" });
  static BLAST_MINE_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "BLAST_MINE_NORTH" });
  static BLAST_MINE_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "BLAST_MINE_WEST" });
  static BRIMHAVEN_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "BRIMHAVEN_NORTH" });
  static BRIMHAVEN_SOUTH_ = Object.assign(new MiningSiteLocation(), { __enumName: "BRIMHAVEN_SOUTH_" });
  static CAM_TORUM = Object.assign(new MiningSiteLocation(), { __enumName: "CAM_TORUM" });
  static CAMDOZAAL_MINES_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "CAMDOZAAL_MINES_EAST" });
  static CAMDOZAAL_MINES_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "CAMDOZAAL_MINES_WEST" });
  static CENTRAL_FREMENIK_ISLES = Object.assign(new MiningSiteLocation(), { __enumName: "CENTRAL_FREMENIK_ISLES" });
  static CHARRED_DUNGEON = Object.assign(new MiningSiteLocation(), { __enumName: "CHARRED_DUNGEON" });
  static CHARRED_ISLAND = Object.assign(new MiningSiteLocation(), { __enumName: "CHARRED_ISLAND" });
  static CITHAREDE_ABBEY = Object.assign(new MiningSiteLocation(), { __enumName: "CITHAREDE_ABBEY" });
  static COAL_TRUCKS = Object.assign(new MiningSiteLocation(), { __enumName: "COAL_TRUCKS" });
  static CRAFTING_GUILD = Object.assign(new MiningSiteLocation(), { __enumName: "CRAFTING_GUILD" });
  static CRANDOR_NORTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "CRANDOR_NORTH_EAST" });
  static CRANDOR_NORTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "CRANDOR_NORTH_WEST" });
  static CRANDOR_SOUTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "CRANDOR_SOUTH_EAST" });
  static CRANDOR_SOUTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "CRANDOR_SOUTH_WEST" });
  static CUSTODIA_LAKE = Object.assign(new MiningSiteLocation(), { __enumName: "CUSTODIA_LAKE" });
  static DAEYALT_ESSENCE_MINE = Object.assign(new MiningSiteLocation(), { __enumName: "DAEYALT_ESSENCE_MINE" });
  static DEEPFIN_POINT_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_POINT_NORTH" });
  static DEEPFIN_POINT_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_POINT_WEST" });
  static DEEPFIN_MINE_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_MINE_NORTH" });
  static DEEPFIN_MINE_NORTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_MINE_NORTH_WEST" });
  static DEEPFIN_MINE_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_MINE_WEST" });
  static DEEPFIN_MINE_NORTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_MINE_NORTH_EAST" });
  static DEEPFIN_MINE_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "DEEPFIN_MINE_EAST" });
  static DESERT_MINING_CAMP_SURFACE = Object.assign(new MiningSiteLocation(), { __enumName: "DESERT_MINING_CAMP_SURFACE" });
  static DORGESH_KAAN_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "DORGESH_KAAN_NORTH" });
  static DORGESH_KAAN_SOUTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "DORGESH_KAAN_SOUTH_EAST" });
  static DORGESH_KAAN_SOUTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "DORGESH_KAAN_SOUTH_WEST" });
  static DORGESH_KAAN_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "DORGESH_KAAN_WEST" });
  static DWARVEN_EAST_BOTTOM = Object.assign(new MiningSiteLocation(), { __enumName: "DWARVEN_EAST_BOTTOM" });
  static DWARVEN_EAST_MIDDLE = Object.assign(new MiningSiteLocation(), { __enumName: "DWARVEN_EAST_MIDDLE" });
  static DWARVEN_EAST_TOP = Object.assign(new MiningSiteLocation(), { __enumName: "DWARVEN_EAST_TOP" });
  static DWARVEN_WEST_BOTTOM = Object.assign(new MiningSiteLocation(), { __enumName: "DWARVEN_WEST_BOTTOM" });
  static DWARVEN_WEST_TOP = Object.assign(new MiningSiteLocation(), { __enumName: "DWARVEN_WEST_TOP" });
  static FREMENIK_ISLES_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "FREMENIK_ISLES_EAST" });
  static EAGLES_OUTPOST = Object.assign(new MiningSiteLocation(), { __enumName: "EAGLES_OUTPOST" });
  static EDGEVILLE_DUNGEON = Object.assign(new MiningSiteLocation(), { __enumName: "EDGEVILLE_DUNGEON" });
  static FALADOR_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "FALADOR_WEST" });
  static FELDIP_HILLS_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "FELDIP_HILLS_EAST" });
  static FELDIP_HILLS_MIDDLE = Object.assign(new MiningSiteLocation(), { __enumName: "FELDIP_HILLS_MIDDLE" });
  static FELDIP_HILLS_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "FELDIP_HILLS_WEST" });
  static FIGHT_ARENA = Object.assign(new MiningSiteLocation(), { __enumName: "FIGHT_ARENA" });
  static FOSSIL_ISLAND = Object.assign(new MiningSiteLocation(), { __enumName: "FOSSIL_ISLAND" });
  static FREMENNIK_ISLES_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "FREMENNIK_ISLES_WEST" });
  static FROZEN_WASTE_PLATEU_CENTER = Object.assign(new MiningSiteLocation(), { __enumName: "FROZEN_WASTE_PLATEU_CENTER" });
  static FROZEN_WASTE_PLATEU_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "FROZEN_WASTE_PLATEU_NORTH" });
  static FROZEN_WASTE_PLATEU_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "FROZEN_WASTE_PLATEU_SOUTH" });
  static GRAND_TREE = Object.assign(new MiningSiteLocation(), { __enumName: "GRAND_TREE" });
  static GREAT_CONCH_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "GREAT_CONCH_NORTH" });
  static GREAT_CONCH_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "GREAT_CONCH_SOUTH" });
  static GRIMSTONE_NORTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "GRIMSTONE_NORTH_EAST" });
  static GRIMSTONE_NORTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "GRIMSTONE_NORTH_WEST" });
  static GRIMSTONE_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "GRIMSTONE_SOUTH" });
  static GWENITH = Object.assign(new MiningSiteLocation(), { __enumName: "GWENITH" });
  static GWENITH_PRIFDDINAS_MAP = Object.assign(new MiningSiteLocation(), { __enumName: "GWENITH_PRIFDDINAS_MAP" });
  static HEROES_GUILD_EAST_BOTTOM = Object.assign(new MiningSiteLocation(), { __enumName: "HEROES_GUILD_EAST_BOTTOM" });
  static HEROES_GUILD_EAST_TOP = Object.assign(new MiningSiteLocation(), { __enumName: "HEROES_GUILD_EAST_TOP" });
  static HEROES_GUILD_WEST_BOTTOM = Object.assign(new MiningSiteLocation(), { __enumName: "HEROES_GUILD_WEST_BOTTOM" });
  static HEROES_GUILD_WEST_TOP = Object.assign(new MiningSiteLocation(), { __enumName: "HEROES_GUILD_WEST_TOP" });
  static HOSIDIUS_MINE = Object.assign(new MiningSiteLocation(), { __enumName: "HOSIDIUS_MINE" });
  static ISAFDAR = Object.assign(new MiningSiteLocation(), { __enumName: "ISAFDAR" });
  static ISLE_OF_SOULS_DUNGEON_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "ISLE_OF_SOULS_DUNGEON_EAST" });
  static ISLE_OF_SOULS_DUNGEON_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "ISLE_OF_SOULS_DUNGEON_WEST" });
  static ISLE_OF_SOULS_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "ISLE_OF_SOULS_SOUTH" });
  static JATIZSO = Object.assign(new MiningSiteLocation(), { __enumName: "JATIZSO" });
  static KARAMJA_JUNGLE = Object.assign(new MiningSiteLocation(), { __enumName: "KARAMJA_JUNGLE" });
  static KARAMJA_VOLCANO = Object.assign(new MiningSiteLocation(), { __enumName: "KARAMJA_VOLCANO" });
  static KEBOS_LOWLANDS = Object.assign(new MiningSiteLocation(), { __enumName: "KEBOS_LOWLANDS" });
  static KELDAGRIM_ENTRANCE = Object.assign(new MiningSiteLocation(), { __enumName: "KELDAGRIM_ENTRANCE" });
  static KELDAGRIM_NORTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "KELDAGRIM_NORTH_EAST" });
  static KELDAGRIM_SOUTH_WEST_BOTTOM = Object.assign(new MiningSiteLocation(), { __enumName: "KELDAGRIM_SOUTH_WEST_BOTTOM" });
  static KELDAGRIM_SOUTH_WEST_MIDDLE = Object.assign(new MiningSiteLocation(), { __enumName: "KELDAGRIM_SOUTH_WEST_MIDDLE" });
  static KELDAGRIM_SOUTH_WEST_TOP = Object.assign(new MiningSiteLocation(), { __enumName: "KELDAGRIM_SOUTH_WEST_TOP" });
  static LAVA_MAZE_DUNGEON = Object.assign(new MiningSiteLocation(), { __enumName: "LAVA_MAZE_DUNGEON" });
  static LAVA_MAZE_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "LAVA_MAZE_NORTH" });
  static LEGENDS_GUILD_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "LEGENDS_GUILD_EAST" });
  static LEGENDS_GUILD_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "LEGENDS_GUILD_WEST" });
  static LOVAKENGJ_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "LOVAKENGJ_SOUTH" });
  static LOVAKENGJ_SULPHUR_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "LOVAKENGJ_SULPHUR_EAST" });
  static LOVAKENGJ_SULPHUR_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "LOVAKENGJ_SULPHUR_WEST" });
  static LOVAKENGJ_WEST_1 = Object.assign(new MiningSiteLocation(), { __enumName: "LOVAKENGJ_WEST_1" });
  static LOVAKENGJ_WEST_2 = Object.assign(new MiningSiteLocation(), { __enumName: "LOVAKENGJ_WEST_2" });
  static LUMBRIDGE_SWAMP_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "LUMBRIDGE_SWAMP_EAST" });
  static LUMBRIDGE_SWAMP_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "LUMBRIDGE_SWAMP_WEST" });
  static LUNAR_ISLE_1 = Object.assign(new MiningSiteLocation(), { __enumName: "LUNAR_ISLE_1" });
  static LUNAR_ISLE_2 = Object.assign(new MiningSiteLocation(), { __enumName: "LUNAR_ISLE_2" });
  static LUNAR_ISLE_3 = Object.assign(new MiningSiteLocation(), { __enumName: "LUNAR_ISLE_3" });
  static LUNAR_ISLE_4 = Object.assign(new MiningSiteLocation(), { __enumName: "LUNAR_ISLE_4" });
  static LUNAR_ISLE_5 = Object.assign(new MiningSiteLocation(), { __enumName: "LUNAR_ISLE_5" });
  static MINING_GUILD_AMETHYST = Object.assign(new MiningSiteLocation(), { __enumName: "MINING_GUILD_AMETHYST" });
  static MINING_GUILD_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "MINING_GUILD_NORTH" });
  static MINING_GUILD_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "MINING_GUILD_SOUTH" });
  static MINING_GUILD_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "MINING_GUILD_WEST" });
  static MISCELLANIA = Object.assign(new MiningSiteLocation(), { __enumName: "MISCELLANIA" });
  static MISCELLANIA_DUNGEON = Object.assign(new MiningSiteLocation(), { __enumName: "MISCELLANIA_DUNGEON" });
  static MOR_UL_REK_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "MOR_UL_REK_NORTH" });
  static MOR_UL_REK_SOUTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "MOR_UL_REK_SOUTH_EAST" });
  static MOR_UL_REK_SOUTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "MOR_UL_REK_SOUTH_WEST" });
  static MOUNT_KARUULM = Object.assign(new MiningSiteLocation(), { __enumName: "MOUNT_KARUULM" });
  static MYTHS_GUILD = Object.assign(new MiningSiteLocation(), { __enumName: "MYTHS_GUILD" });
  static NECROPOLIS = Object.assign(new MiningSiteLocation(), { __enumName: "NECROPOLIS" });
  static OGRESS_SETTLEMENT = Object.assign(new MiningSiteLocation(), { __enumName: "OGRESS_SETTLEMENT" });
  static ONYX_CREST = Object.assign(new MiningSiteLocation(), { __enumName: "ONYX_CREST" });
  static PANDEMONIUM = Object.assign(new MiningSiteLocation(), { __enumName: "PANDEMONIUM" });
  static PIRATES_HIDEOUT = Object.assign(new MiningSiteLocation(), { __enumName: "PIRATES_HIDEOUT" });
  static PISCARILLIUS = Object.assign(new MiningSiteLocation(), { __enumName: "PISCARILLIUS" });
  static PISCATORIS = Object.assign(new MiningSiteLocation(), { __enumName: "PISCATORIS" });
  static PORT_KHAZARD = Object.assign(new MiningSiteLocation(), { __enumName: "PORT_KHAZARD" });
  static RALOS_RISE_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "RALOS_RISE_SOUTH" });
  static RELLEKKA = Object.assign(new MiningSiteLocation(), { __enumName: "RELLEKKA" });
  static RIMMINGTON = Object.assign(new MiningSiteLocation(), { __enumName: "RIMMINGTON" });
  static RUINS_OF_ULLEK = Object.assign(new MiningSiteLocation(), { __enumName: "RUINS_OF_ULLEK" });
  static RUINS_OF_UNKAH = Object.assign(new MiningSiteLocation(), { __enumName: "RUINS_OF_UNKAH" });
  static SALT_MINE = Object.assign(new MiningSiteLocation(), { __enumName: "SALT_MINE" });
  static SALVAGER_OVERLOOK_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "SALVAGER_OVERLOOK_EAST" });
  static SALVAGER_OVERLOOK_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "SALVAGER_OVERLOOK_WEST" });
  static SHAYZIEN = Object.assign(new MiningSiteLocation(), { __enumName: "SHAYZIEN" });
  static SHILO_VILLAGE_SURFACE = Object.assign(new MiningSiteLocation(), { __enumName: "SHILO_VILLAGE_SURFACE" });
  static SILVAREA = Object.assign(new MiningSiteLocation(), { __enumName: "SILVAREA" });
  static SLEPE_UNDERGROUND = Object.assign(new MiningSiteLocation(), { __enumName: "SLEPE_UNDERGROUND" });
  static STONECUTTER_OUTPOST = Object.assign(new MiningSiteLocation(), { __enumName: "STONECUTTER_OUTPOST" });
  static STRANGLEWOOD_MINE = Object.assign(new MiningSiteLocation(), { __enumName: "STRANGLEWOOD_MINE" });
  static SUNBLEAK_CAVE_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "SUNBLEAK_CAVE_NORTH" });
  static SUNBLEAK_CAVE_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "SUNBLEAK_CAVE_SOUTH" });
  static TLATI_RAINFOREST_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "TLATI_RAINFOREST_EAST" });
  static TLATI_RAINFOREST_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "TLATI_RAINFOREST_NORTH" });
  static TLATI_RAINFOREST_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "TLATI_RAINFOREST_SOUTH" });
  static TRAHEARN = Object.assign(new MiningSiteLocation(), { __enumName: "TRAHEARN" });
  static UZER = Object.assign(new MiningSiteLocation(), { __enumName: "UZER" });
  static VAMPYRIUM = Object.assign(new MiningSiteLocation(), { __enumName: "VAMPYRIUM" });
  static VARROCK_SOUTH_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "VARROCK_SOUTH_EAST" });
  static VARROCK_SOUTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "VARROCK_SOUTH_WEST" });
  static VATRACHOS_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "VATRACHOS_NORTH" });
  static VATRACHOS_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "VATRACHOS_SOUTH" });
  static VERDANT_VALLEY = Object.assign(new MiningSiteLocation(), { __enumName: "VERDANT_VALLEY" });
  static WILDERNESS_RESOURCE_AREA = Object.assign(new MiningSiteLocation(), { __enumName: "WILDERNESS_RESOURCE_AREA" });
  static WILDERNESS_SOUTH = Object.assign(new MiningSiteLocation(), { __enumName: "WILDERNESS_SOUTH" });
  static WILDERNESS_SOUTH_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "WILDERNESS_SOUTH_WEST" });
  static WYRMSCRAIG_CAVERN = Object.assign(new MiningSiteLocation(), { __enumName: "WYRMSCRAIG_CAVERN" });
  static WYRMSCRAIG_EAST = Object.assign(new MiningSiteLocation(), { __enumName: "WYRMSCRAIG_EAST" });
  static WYRMSCRAIG_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "WYRMSCRAIG_WEST" });
  static YNYSDAIL = Object.assign(new MiningSiteLocation(), { __enumName: "YNYSDAIL" });
  static YNYSDAIL_CAVERN_NORTH = Object.assign(new MiningSiteLocation(), { __enumName: "YNYSDAIL_CAVERN_NORTH" });
  static YNYSDAIL_CAVERN_WEST = Object.assign(new MiningSiteLocation(), { __enumName: "YNYSDAIL_CAVERN_WEST" });
  name() { return this.__enumName; }
  static values() { return [MiningSiteLocation.AGILITY_PYRAMID, MiningSiteLocation.ALDARIN, MiningSiteLocation.AL_KHARID_MINE_NORTH, MiningSiteLocation.AL_KHARID_MINE_SOUTH, MiningSiteLocation.ANCIENT_CAVERN_NORTH, MiningSiteLocation.ANCIENT_CAVERN_SOUTH, MiningSiteLocation.ANCIENT_CAVERN_MIDDLE, MiningSiteLocation.ARANDAR, MiningSiteLocation.ARANDAR_PRIFDDINAS_MAP, MiningSiteLocation.ARCEUUS_NORTH, MiningSiteLocation.ARCEUUS_SOUTH, MiningSiteLocation.ARDOUGNE_SEWERS, MiningSiteLocation.ARDOUGNE_SOUTH_EAST, MiningSiteLocation.ASGARNIA_ICE_DUNGEON_EAST, MiningSiteLocation.ASGARNIA_ICE_DUNGEON_WEST, MiningSiteLocation.AVIUM_SAVANNAH, MiningSiteLocation.BANDIT_CAMP_MINE, MiningSiteLocation.BANDIT_CAMP_QUARRY, MiningSiteLocation.BARBARIAN_VILLAGE, MiningSiteLocation.BATTLEFIELD, MiningSiteLocation.BLAST_MINE_EAST, MiningSiteLocation.BLAST_MINE_NORTH, MiningSiteLocation.BLAST_MINE_WEST, MiningSiteLocation.BRIMHAVEN_NORTH, MiningSiteLocation.BRIMHAVEN_SOUTH_, MiningSiteLocation.CAM_TORUM, MiningSiteLocation.CAMDOZAAL_MINES_EAST, MiningSiteLocation.CAMDOZAAL_MINES_WEST, MiningSiteLocation.CENTRAL_FREMENIK_ISLES, MiningSiteLocation.CHARRED_DUNGEON, MiningSiteLocation.CHARRED_ISLAND, MiningSiteLocation.CITHAREDE_ABBEY, MiningSiteLocation.COAL_TRUCKS, MiningSiteLocation.CRAFTING_GUILD, MiningSiteLocation.CRANDOR_NORTH_EAST, MiningSiteLocation.CRANDOR_NORTH_WEST, MiningSiteLocation.CRANDOR_SOUTH_EAST, MiningSiteLocation.CRANDOR_SOUTH_WEST, MiningSiteLocation.CUSTODIA_LAKE, MiningSiteLocation.DAEYALT_ESSENCE_MINE, MiningSiteLocation.DEEPFIN_POINT_NORTH, MiningSiteLocation.DEEPFIN_POINT_WEST, MiningSiteLocation.DEEPFIN_MINE_NORTH, MiningSiteLocation.DEEPFIN_MINE_NORTH_WEST, MiningSiteLocation.DEEPFIN_MINE_WEST, MiningSiteLocation.DEEPFIN_MINE_NORTH_EAST, MiningSiteLocation.DEEPFIN_MINE_EAST, MiningSiteLocation.DESERT_MINING_CAMP_SURFACE, MiningSiteLocation.DORGESH_KAAN_NORTH, MiningSiteLocation.DORGESH_KAAN_SOUTH_EAST, MiningSiteLocation.DORGESH_KAAN_SOUTH_WEST, MiningSiteLocation.DORGESH_KAAN_WEST, MiningSiteLocation.DWARVEN_EAST_BOTTOM, MiningSiteLocation.DWARVEN_EAST_MIDDLE, MiningSiteLocation.DWARVEN_EAST_TOP, MiningSiteLocation.DWARVEN_WEST_BOTTOM, MiningSiteLocation.DWARVEN_WEST_TOP, MiningSiteLocation.FREMENIK_ISLES_EAST, MiningSiteLocation.EAGLES_OUTPOST, MiningSiteLocation.EDGEVILLE_DUNGEON, MiningSiteLocation.FALADOR_WEST, MiningSiteLocation.FELDIP_HILLS_EAST, MiningSiteLocation.FELDIP_HILLS_MIDDLE, MiningSiteLocation.FELDIP_HILLS_WEST, MiningSiteLocation.FIGHT_ARENA, MiningSiteLocation.FOSSIL_ISLAND, MiningSiteLocation.FREMENNIK_ISLES_WEST, MiningSiteLocation.FROZEN_WASTE_PLATEU_CENTER, MiningSiteLocation.FROZEN_WASTE_PLATEU_NORTH, MiningSiteLocation.FROZEN_WASTE_PLATEU_SOUTH, MiningSiteLocation.GRAND_TREE, MiningSiteLocation.GREAT_CONCH_NORTH, MiningSiteLocation.GREAT_CONCH_SOUTH, MiningSiteLocation.GRIMSTONE_NORTH_EAST, MiningSiteLocation.GRIMSTONE_NORTH_WEST, MiningSiteLocation.GRIMSTONE_SOUTH, MiningSiteLocation.GWENITH, MiningSiteLocation.GWENITH_PRIFDDINAS_MAP, MiningSiteLocation.HEROES_GUILD_EAST_BOTTOM, MiningSiteLocation.HEROES_GUILD_EAST_TOP, MiningSiteLocation.HEROES_GUILD_WEST_BOTTOM, MiningSiteLocation.HEROES_GUILD_WEST_TOP, MiningSiteLocation.HOSIDIUS_MINE, MiningSiteLocation.ISAFDAR, MiningSiteLocation.ISLE_OF_SOULS_DUNGEON_EAST, MiningSiteLocation.ISLE_OF_SOULS_DUNGEON_WEST, MiningSiteLocation.ISLE_OF_SOULS_SOUTH, MiningSiteLocation.JATIZSO, MiningSiteLocation.KARAMJA_JUNGLE, MiningSiteLocation.KARAMJA_VOLCANO, MiningSiteLocation.KEBOS_LOWLANDS, MiningSiteLocation.KELDAGRIM_ENTRANCE, MiningSiteLocation.KELDAGRIM_NORTH_EAST, MiningSiteLocation.KELDAGRIM_SOUTH_WEST_BOTTOM, MiningSiteLocation.KELDAGRIM_SOUTH_WEST_MIDDLE, MiningSiteLocation.KELDAGRIM_SOUTH_WEST_TOP, MiningSiteLocation.LAVA_MAZE_DUNGEON, MiningSiteLocation.LAVA_MAZE_NORTH, MiningSiteLocation.LEGENDS_GUILD_EAST, MiningSiteLocation.LEGENDS_GUILD_WEST, MiningSiteLocation.LOVAKENGJ_SOUTH, MiningSiteLocation.LOVAKENGJ_SULPHUR_EAST, MiningSiteLocation.LOVAKENGJ_SULPHUR_WEST, MiningSiteLocation.LOVAKENGJ_WEST_1, MiningSiteLocation.LOVAKENGJ_WEST_2, MiningSiteLocation.LUMBRIDGE_SWAMP_EAST, MiningSiteLocation.LUMBRIDGE_SWAMP_WEST, MiningSiteLocation.LUNAR_ISLE_1, MiningSiteLocation.LUNAR_ISLE_2, MiningSiteLocation.LUNAR_ISLE_3, MiningSiteLocation.LUNAR_ISLE_4, MiningSiteLocation.LUNAR_ISLE_5, MiningSiteLocation.MINING_GUILD_AMETHYST, MiningSiteLocation.MINING_GUILD_NORTH, MiningSiteLocation.MINING_GUILD_SOUTH, MiningSiteLocation.MINING_GUILD_WEST, MiningSiteLocation.MISCELLANIA, MiningSiteLocation.MISCELLANIA_DUNGEON, MiningSiteLocation.MOR_UL_REK_NORTH, MiningSiteLocation.MOR_UL_REK_SOUTH_EAST, MiningSiteLocation.MOR_UL_REK_SOUTH_WEST, MiningSiteLocation.MOUNT_KARUULM, MiningSiteLocation.MYTHS_GUILD, MiningSiteLocation.NECROPOLIS, MiningSiteLocation.OGRESS_SETTLEMENT, MiningSiteLocation.ONYX_CREST, MiningSiteLocation.PANDEMONIUM, MiningSiteLocation.PIRATES_HIDEOUT, MiningSiteLocation.PISCARILLIUS, MiningSiteLocation.PISCATORIS, MiningSiteLocation.PORT_KHAZARD, MiningSiteLocation.RALOS_RISE_SOUTH, MiningSiteLocation.RELLEKKA, MiningSiteLocation.RIMMINGTON, MiningSiteLocation.RUINS_OF_ULLEK, MiningSiteLocation.RUINS_OF_UNKAH, MiningSiteLocation.SALT_MINE, MiningSiteLocation.SALVAGER_OVERLOOK_EAST, MiningSiteLocation.SALVAGER_OVERLOOK_WEST, MiningSiteLocation.SHAYZIEN, MiningSiteLocation.SHILO_VILLAGE_SURFACE, MiningSiteLocation.SILVAREA, MiningSiteLocation.SLEPE_UNDERGROUND, MiningSiteLocation.STONECUTTER_OUTPOST, MiningSiteLocation.STRANGLEWOOD_MINE, MiningSiteLocation.SUNBLEAK_CAVE_NORTH, MiningSiteLocation.SUNBLEAK_CAVE_SOUTH, MiningSiteLocation.TLATI_RAINFOREST_EAST, MiningSiteLocation.TLATI_RAINFOREST_NORTH, MiningSiteLocation.TLATI_RAINFOREST_SOUTH, MiningSiteLocation.TRAHEARN, MiningSiteLocation.UZER, MiningSiteLocation.VAMPYRIUM, MiningSiteLocation.VARROCK_SOUTH_EAST, MiningSiteLocation.VARROCK_SOUTH_WEST, MiningSiteLocation.VATRACHOS_NORTH, MiningSiteLocation.VATRACHOS_SOUTH, MiningSiteLocation.VERDANT_VALLEY, MiningSiteLocation.WILDERNESS_RESOURCE_AREA, MiningSiteLocation.WILDERNESS_SOUTH, MiningSiteLocation.WILDERNESS_SOUTH_WEST, MiningSiteLocation.WYRMSCRAIG_CAVERN, MiningSiteLocation.WYRMSCRAIG_EAST, MiningSiteLocation.WYRMSCRAIG_WEST, MiningSiteLocation.YNYSDAIL, MiningSiteLocation.YNYSDAIL_CAVERN_NORTH, MiningSiteLocation.YNYSDAIL_CAVERN_WEST]; }

  location;
  tooltip;
  iconRequired;

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  isIconRequired() {
    return this.iconRequired;
  }

  setIconRequired(v) {
    this.iconRequired = v;
  }

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "Rock" }],
    3: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "boolean" }, { type: "Rock" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof WorldPoint) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof WorldPoint && typeof __args[1] === 'boolean') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(location, rocks) {
    this.__ctor1(location, false, rocks);
  }

  __ctor1(location, iconRequired, rocks) {
    (this.location = location);
    (this.iconRequired = iconRequired);
    (this.tooltip = this.createTooltip(rocks));
  }

  static __clinitDone = false;
  static __clinit() {
    if (MiningSiteLocation.__clinitDone) return;
    MiningSiteLocation.__clinitDone = true;
  }

  createTooltip(rocks) {
    return Joiner.on("<br>").join(rocks);
  }

}


export class Ore {
  static ROCK = Object.assign(new Ore(), { __enumName: "ROCK" });
  static CLAY = Object.assign(new Ore(), { __enumName: "CLAY" });
  static COPPER = Object.assign(new Ore(), { __enumName: "COPPER" });
  static TIN = Object.assign(new Ore(), { __enumName: "TIN" });
  static LIMESTONE = Object.assign(new Ore(), { __enumName: "LIMESTONE" });
  static BLURITE = Object.assign(new Ore(), { __enumName: "BLURITE" });
  static BARRONITE = Object.assign(new Ore(), { __enumName: "BARRONITE" });
  static IRON = Object.assign(new Ore(), { __enumName: "IRON" });
  static ELEMENTAL = Object.assign(new Ore(), { __enumName: "ELEMENTAL" });
  static SILVER = Object.assign(new Ore(), { __enumName: "SILVER" });
  static COAL = Object.assign(new Ore(), { __enumName: "COAL" });
  static SANDSTONE = Object.assign(new Ore(), { __enumName: "SANDSTONE" });
  static DENSE_ESSENCE = Object.assign(new Ore(), { __enumName: "DENSE_ESSENCE" });
  static DAEYALT_ESSENCE = Object.assign(new Ore(), { __enumName: "DAEYALT_ESSENCE" });
  static GOLD = Object.assign(new Ore(), { __enumName: "GOLD" });
  static GEM_ROCK = Object.assign(new Ore(), { __enumName: "GEM_ROCK" });
  static CALCIFIED_ROCKS = Object.assign(new Ore(), { __enumName: "CALCIFIED_ROCKS" });
  static HARD_ROCK = Object.assign(new Ore(), { __enumName: "HARD_ROCK" });
  static VOLCANIC_SULPHUR = Object.assign(new Ore(), { __enumName: "VOLCANIC_SULPHUR" });
  static GRANITE = Object.assign(new Ore(), { __enumName: "GRANITE" });
  static MITHRIL = Object.assign(new Ore(), { __enumName: "MITHRIL" });
  static LUNAR = Object.assign(new Ore(), { __enumName: "LUNAR" });
  static LOVAKITE = Object.assign(new Ore(), { __enumName: "LOVAKITE" });
  static ADAMANTITE = Object.assign(new Ore(), { __enumName: "ADAMANTITE" });
  static SOFT_CLAY = Object.assign(new Ore(), { __enumName: "SOFT_CLAY" });
  static BASALT = Object.assign(new Ore(), { __enumName: "BASALT" });
  static TE_SALT = Object.assign(new Ore(), { __enumName: "TE_SALT" });
  static EFH_SALT = Object.assign(new Ore(), { __enumName: "EFH_SALT" });
  static URT_SALT = Object.assign(new Ore(), { __enumName: "URT_SALT" });
  static RUNITE = Object.assign(new Ore(), { __enumName: "RUNITE" });
  static AMETHYST = Object.assign(new Ore(), { __enumName: "AMETHYST" });
  static GEMSTONE_CRAB = Object.assign(new Ore(), { __enumName: "GEMSTONE_CRAB" });
  static LEAD = Object.assign(new Ore(), { __enumName: "LEAD" });
  static NICKEL = Object.assign(new Ore(), { __enumName: "NICKEL" });
  static SUNSTONE = Object.assign(new Ore(), { __enumName: "SUNSTONE" });
  name() { return this.__enumName; }
  static values() { return [Ore.ROCK, Ore.CLAY, Ore.COPPER, Ore.TIN, Ore.LIMESTONE, Ore.BLURITE, Ore.BARRONITE, Ore.IRON, Ore.ELEMENTAL, Ore.SILVER, Ore.COAL, Ore.SANDSTONE, Ore.DENSE_ESSENCE, Ore.DAEYALT_ESSENCE, Ore.GOLD, Ore.GEM_ROCK, Ore.CALCIFIED_ROCKS, Ore.HARD_ROCK, Ore.VOLCANIC_SULPHUR, Ore.GRANITE, Ore.MITHRIL, Ore.LUNAR, Ore.LOVAKITE, Ore.ADAMANTITE, Ore.SOFT_CLAY, Ore.BASALT, Ore.TE_SALT, Ore.EFH_SALT, Ore.URT_SALT, Ore.RUNITE, Ore.AMETHYST, Ore.GEMSTONE_CRAB, Ore.LEAD, Ore.NICKEL, Ore.SUNSTONE]; }

  name;

  static __clinitDone = false;
  static __clinit() {
    if (Ore.__clinitDone) return;
    Ore.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}


export class Rock {
  count = 0;
  ore;

  static __clinitDone = false;
  static __clinit() {
    if (Rock.__clinitDone) return;
    Rock.__clinitDone = true;
  }

  toString() {
    return ((this.count + " ") + this.ore);
  }

}

