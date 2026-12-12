import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Client } from '../../api/Client.js';
import { TileObject } from '../../api/TileObject.js';
import { WorldPoint } from '../../api/coords/WorldPoint.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class AgilityShortcut {
  static GENERIC_SHORTCUT = Object.assign(new AgilityShortcut(), { __enumName: "GENERIC_SHORTCUT" });
  static WEISS_BROKEN_FENCE = Object.assign(new AgilityShortcut(), { __enumName: "WEISS_BROKEN_FENCE" });
  static BRIMHAVEN_DUNGEON_MEDIUM_PIPE_RETURN = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_MEDIUM_PIPE_RETURN" });
  static BRIMHAVEN_DUNGEON_PIPE_RETURN = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_PIPE_RETURN" });
  static BRIMHAVEN_DUNGEON_STEPPING_STONES_RETURN = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_STEPPING_STONES_RETURN" });
  static BRIMHAVEN_DUNGEON_LOG_BALANCE_RETURN = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_LOG_BALANCE_RETURN" });
  static AGILITY_PYRAMID_ROCKS_WEST = Object.assign(new AgilityShortcut(), { __enumName: "AGILITY_PYRAMID_ROCKS_WEST" });
  static CAIRN_ISLE_CLIMBING_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CAIRN_ISLE_CLIMBING_ROCKS" });
  static KARAMJA_GLIDER_LOG = Object.assign(new AgilityShortcut(), { __enumName: "KARAMJA_GLIDER_LOG" });
  static FALADOR_CRUMBLING_WALL = Object.assign(new AgilityShortcut(), { __enumName: "FALADOR_CRUMBLING_WALL" });
  static YANILLE_CLIMBING_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_CLIMBING_ROCKS" });
  static RIVER_LUM_GRAPPLE_WEST = Object.assign(new AgilityShortcut(), { __enumName: "RIVER_LUM_GRAPPLE_WEST" });
  static RIVER_LUM_GRAPPLE_EAST = Object.assign(new AgilityShortcut(), { __enumName: "RIVER_LUM_GRAPPLE_EAST" });
  static CORSAIR_COVE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CORSAIR_COVE_ROCKS" });
  static KARAMJA_MOSS_GIANT_SWING = Object.assign(new AgilityShortcut(), { __enumName: "KARAMJA_MOSS_GIANT_SWING" });
  static FALADOR_GRAPPLE_WALL = Object.assign(new AgilityShortcut(), { __enumName: "FALADOR_GRAPPLE_WALL" });
  static BRIMHAVEN_DUNGEON_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_STEPPING_STONES" });
  static VARROCK_SOUTH_FENCE = Object.assign(new AgilityShortcut(), { __enumName: "VARROCK_SOUTH_FENCE" });
  static GOBLIN_VILLAGE_WALL = Object.assign(new AgilityShortcut(), { __enumName: "GOBLIN_VILLAGE_WALL" });
  static CORSAIR_COVE_DUNGEON_PILLAR = Object.assign(new AgilityShortcut(), { __enumName: "CORSAIR_COVE_DUNGEON_PILLAR" });
  static EDGEVILLE_DUNGEON_MONKEYBARS = Object.assign(new AgilityShortcut(), { __enumName: "EDGEVILLE_DUNGEON_MONKEYBARS" });
  static TROLLHEIM_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_ROCKS" });
  static TROLLHEIM_CLIFF_SCRAMBLE_NORTHWEST_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_CLIFF_SCRAMBLE_NORTHWEST_SOUTH" });
  static YANILLE_UNDERWALL_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_UNDERWALL_TUNNEL" });
  static KOUREND_CATACOMBS_SOUTH_WEST_CRACK_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_SOUTH_WEST_CRACK_NORTH" });
  static KOUREND_CATACOMBS_SOUTH_WEST_CRACK_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_SOUTH_WEST_CRACK_SOUTH" });
  static CRABCLAW_CAVES_CREVICE = Object.assign(new AgilityShortcut(), { __enumName: "CRABCLAW_CAVES_CREVICE" });
  static CRABCLAW_CAVES_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CRABCLAW_CAVES_ROCKS" });
  static CRABCLAW_CAVES_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "CRABCLAW_CAVES_STEPPING_STONES" });
  static SLAYER_TOWER_GROUND_WINDOW = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_GROUND_WINDOW" });
  static YANILLE_WATCHTOWER_TRELLIS = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_WATCHTOWER_TRELLIS" });
  static COAL_TRUCKS_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "COAL_TRUCKS_LOG_BALANCE" });
  static GRAND_EXCHANGE_UNDERWALL_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "GRAND_EXCHANGE_UNDERWALL_TUNNEL" });
  static BRIMHAVEN_DUNGEON_PIPE = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_PIPE" });
  static OBSERVATORY_SCALE_CLIFF = Object.assign(new AgilityShortcut(), { __enumName: "OBSERVATORY_SCALE_CLIFF" });
  static NEMUS_RETREAT_WALL_SOUTH_EAST = Object.assign(new AgilityShortcut(), { __enumName: "NEMUS_RETREAT_WALL_SOUTH_EAST" });
  static NEMUS_RETREAT_WALL_SOUTH_WEST = Object.assign(new AgilityShortcut(), { __enumName: "NEMUS_RETREAT_WALL_SOUTH_WEST" });
  static NEMUS_RETREAT_WALL_EAST = Object.assign(new AgilityShortcut(), { __enumName: "NEMUS_RETREAT_WALL_EAST" });
  static EAGLES_PEAK_ROCK_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "EAGLES_PEAK_ROCK_CLIMB" });
  static BURGH_AGILITY_SHORTCUT_FENCE = Object.assign(new AgilityShortcut(), { __enumName: "BURGH_AGILITY_SHORTCUT_FENCE" });
  static FALADOR_UNDERWALL_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "FALADOR_UNDERWALL_TUNNEL" });
  static KOUREND_CATACOMBS_STONES_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_STONES_NORTH" });
  static KOUREND_CATACOMBS_STONES_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_STONES_SOUTH" });
  static MOUNT_KARUULM_LOWER = Object.assign(new AgilityShortcut(), { __enumName: "MOUNT_KARUULM_LOWER" });
  static CORSAIR_COVE_RESOURCE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CORSAIR_COVE_RESOURCE_ROCKS" });
  static SOUTHEAST_KARAMJA_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "SOUTHEAST_KARAMJA_STEPPING_STONES" });
  static BRIMHAVEN_DUNGEON_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_LOG_BALANCE" });
  static AGILITY_PYRAMID_ROCKS_EAST = Object.assign(new AgilityShortcut(), { __enumName: "AGILITY_PYRAMID_ROCKS_EAST" });
  static DRAYNOR_MANOR_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "DRAYNOR_MANOR_STEPPING_STONES" });
  static CATHERBY_CLIFFSIDE_GRAPPLE = Object.assign(new AgilityShortcut(), { __enumName: "CATHERBY_CLIFFSIDE_GRAPPLE" });
  static CAIRN_ISLE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CAIRN_ISLE_ROCKS" });
  static SHILO_VILLAGE_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "SHILO_VILLAGE_STEPPING_STONES" });
  static ARDOUGNE_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "ARDOUGNE_LOG_BALANCE" });
  static NEMUS_RETREAT_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "NEMUS_RETREAT_TUNNEL" });
  static BRIMHAVEN_DUNGEON_MEDIUM_PIPE = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_MEDIUM_PIPE" });
  static KOUREND_CATACOMBS_NORTH_EAST_CRACK_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_NORTH_EAST_CRACK_NORTH" });
  static KOUREND_CATACOMBS_NORTH_EAST_CRACK_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_CATACOMBS_NORTH_EAST_CRACK_SOUTH" });
  static VARROCK_CASTLE_GARDEN_TRELLIS = Object.assign(new AgilityShortcut(), { __enumName: "VARROCK_CASTLE_GARDEN_TRELLIS" });
  static CATHERBY_OBELISK_GRAPPLE = Object.assign(new AgilityShortcut(), { __enumName: "CATHERBY_OBELISK_GRAPPLE" });
  static NEMUS_RETREAT_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "NEMUS_RETREAT_STEPPING_STONES" });
  static GNOME_STRONGHOLD_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "GNOME_STRONGHOLD_ROCKS" });
  static AL_KHARID_MINING_PITCLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "AL_KHARID_MINING_PITCLIFF_SCRAMBLE" });
  static YANILLE_WALL_GRAPPLE = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_WALL_GRAPPLE" });
  static NEITIZNOT_BRIDGE_REPAIR = Object.assign(new AgilityShortcut(), { __enumName: "NEITIZNOT_BRIDGE_REPAIR" });
  static NEITIZNOT_BRIDGE_SOUTHEAST = Object.assign(new AgilityShortcut(), { __enumName: "NEITIZNOT_BRIDGE_SOUTHEAST" });
  static NEITIZNOT_BRIDGE_NORTHWEST = Object.assign(new AgilityShortcut(), { __enumName: "NEITIZNOT_BRIDGE_NORTHWEST" });
  static NEITIZNOT_BRIDGE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "NEITIZNOT_BRIDGE_NORTH" });
  static NEITIZNOT_BRIDGE_NORTHEAST = Object.assign(new AgilityShortcut(), { __enumName: "NEITIZNOT_BRIDGE_NORTHEAST" });
  static KOUREND_LAKE_JUMP_EAST = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_LAKE_JUMP_EAST" });
  static KOUREND_LAKE_JUMP_WEST = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_LAKE_JUMP_WEST" });
  static TLATI_RAINFORST_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "TLATI_RAINFORST_BALANCE" });
  static YANILLE_DUNGEON_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_DUNGEON_BALANCE" });
  static AUBURNVALE_ROCK_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "AUBURNVALE_ROCK_SCRAMBLE" });
  static TROLLHEIM_EASY_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_EASY_CLIFF_SCRAMBLE" });
  static DWARVEN_MINE_NARROW_CREVICE = Object.assign(new AgilityShortcut(), { __enumName: "DWARVEN_MINE_NARROW_CREVICE" });
  static DRAYNOR_UNDERWALL_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "DRAYNOR_UNDERWALL_TUNNEL" });
  static TROLLHEIM_MEDIUM_CLIFF_SCRAMBLE_SOUTHWEST = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_MEDIUM_CLIFF_SCRAMBLE_SOUTHWEST" });
  static TLATI_RAINFORST_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "TLATI_RAINFORST_CLIFF_SCRAMBLE" });
  static SLAYER_DUNGEON_CHASM_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_DUNGEON_CHASM_JUMP" });
  static TROLLHEIM_ADVANCED_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_ADVANCED_CLIFF_SCRAMBLE" });
  static AUBURN_VALLEY_LOG_BALANCE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "AUBURN_VALLEY_LOG_BALANCE_SOUTH" });
  static AUBURN_VALLEY_LOG_BALANCE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "AUBURN_VALLEY_LOG_BALANCE_NORTH" });
  static PROUDSPIRE_LOWER_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "PROUDSPIRE_LOWER_ROCKS" });
  static KOUREND_RIVER_STEPPING_STONES = Object.assign(new AgilityShortcut(), { __enumName: "KOUREND_RIVER_STEPPING_STONES" });
  static TIRANNWN_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "TIRANNWN_LOG_BALANCE" });
  static COSMIC_ALTAR_MEDIUM_WALKWAY = Object.assign(new AgilityShortcut(), { __enumName: "COSMIC_ALTAR_MEDIUM_WALKWAY" });
  static DEEP_WILDERNESS_DUNGEON_CREVICE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "DEEP_WILDERNESS_DUNGEON_CREVICE_NORTH" });
  static DEEP_WILDERNESS_DUNGEON_CREVICE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "DEEP_WILDERNESS_DUNGEON_CREVICE_SOUTH" });
  static TONALI_CAVERN_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "TONALI_CAVERN_STEPPING_STONE" });
  static TONALI_CAVERN_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "TONALI_CAVERN_LOG_BALANCE" });
  static TROLLHEIM_HARD_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_HARD_CLIFF_SCRAMBLE" });
  static RALOS_RISE_ROCK_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "RALOS_RISE_ROCK_CLIMB" });
  static FREMENNIK_LOG_BALANCE = Object.assign(new AgilityShortcut(), { __enumName: "FREMENNIK_LOG_BALANCE" });
  static RIVER_LUM_BROKEN_RAFT = Object.assign(new AgilityShortcut(), { __enumName: "RIVER_LUM_BROKEN_RAFT" });
  static YANILLE_DUNGEON_PIPE_SQUEEZE = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_DUNGEON_PIPE_SQUEEZE" });
  static ARCEUUS_ESSENCE_MINE_BOULDER = Object.assign(new AgilityShortcut(), { __enumName: "ARCEUUS_ESSENCE_MINE_BOULDER" });
  static DRAYNOR_MANOR_BROKEN_FENCE = Object.assign(new AgilityShortcut(), { __enumName: "DRAYNOR_MANOR_BROKEN_FENCE" });
  static MORYTANIA_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "MORYTANIA_STEPPING_STONE" });
  static SHAMAN_CAVES_JAGGED_WALL = Object.assign(new AgilityShortcut(), { __enumName: "SHAMAN_CAVES_JAGGED_WALL" });
  static GREAT_CONCH_CLIFF_SHORTCUT_TOWN = Object.assign(new AgilityShortcut(), { __enumName: "GREAT_CONCH_CLIFF_SHORTCUT_TOWN" });
  static VARROCK_SEWERS_PIPE_SQUEEZE = Object.assign(new AgilityShortcut(), { __enumName: "VARROCK_SEWERS_PIPE_SQUEEZE" });
  static ARCEUUS_ESSENCE_MINE_EAST_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "ARCEUUS_ESSENCE_MINE_EAST_SCRAMBLE" });
  static ANGLERS_RETREAT_SHORTCUT = Object.assign(new AgilityShortcut(), { __enumName: "ANGLERS_RETREAT_SHORTCUT" });
  static GREAT_CONCH_CLIFF_SHORTCUT_EAST_1 = Object.assign(new AgilityShortcut(), { __enumName: "GREAT_CONCH_CLIFF_SHORTCUT_EAST_1" });
  static CHAMPIONS_GUILD_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "CHAMPIONS_GUILD_STEPPING_STONE" });
  static KARAMJA_VOLCANO_GRAPPLE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "KARAMJA_VOLCANO_GRAPPLE_NORTH" });
  static KARAMJA_VOLCANO_GRAPPLE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "KARAMJA_VOLCANO_GRAPPLE_SOUTH" });
  static ALDARIN_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "ALDARIN_ROCKS" });
  static MOTHERLODE_MINE_WALL_EAST = Object.assign(new AgilityShortcut(), { __enumName: "MOTHERLODE_MINE_WALL_EAST" });
  static MOTHERLODE_MINE_WALL_WEST = Object.assign(new AgilityShortcut(), { __enumName: "MOTHERLODE_MINE_WALL_WEST" });
  static GIANTS_PLATEAU_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "GIANTS_PLATEAU_ROCKS" });
  static WYRMSCRAIG_CLIFFSIDE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "WYRMSCRAIG_CLIFFSIDE_ROCKS" });
  static MISCELLANIA_DOCK_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "MISCELLANIA_DOCK_STEPPING_STONE" });
  static GREAT_CONCH_CLIFF_SHORTCUT_SOUTHEAST_BOTTOM = Object.assign(new AgilityShortcut(), { __enumName: "GREAT_CONCH_CLIFF_SHORTCUT_SOUTHEAST_BOTTOM" });
  static TEMPLE_OF_EYE_RUBBLE = Object.assign(new AgilityShortcut(), { __enumName: "TEMPLE_OF_EYE_RUBBLE" });
  static BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_NORTH" });
  static BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_SOUTH" });
  static ISAFDAR_FOREST_OBSTACLES = Object.assign(new AgilityShortcut(), { __enumName: "ISAFDAR_FOREST_OBSTACLES" });
  static RELEKKA_EAST_FENCE = Object.assign(new AgilityShortcut(), { __enumName: "RELEKKA_EAST_FENCE" });
  static YANILLE_DUNGEON_MONKEY_BARS = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_DUNGEON_MONKEY_BARS" });
  static GREAT_CONCH_CLIFF_SHORTCUT_EAST_2 = Object.assign(new AgilityShortcut(), { __enumName: "GREAT_CONCH_CLIFF_SHORTCUT_EAST_2" });
  static PHASMATYS_ECTOPOOL_SHORTCUT = Object.assign(new AgilityShortcut(), { __enumName: "PHASMATYS_ECTOPOOL_SHORTCUT" });
  static WYRMSCRAIG_STEPPING_STONES_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "WYRMSCRAIG_STEPPING_STONES_NORTH" });
  static ELVEN_OVERPASS_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_OVERPASS_CLIFF_SCRAMBLE" });
  static ELVEN_OVERPASS_CLIFF_SCRAMBLE_PRIFDDINAS = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_OVERPASS_CLIFF_SCRAMBLE_PRIFDDINAS" });
  static ASGARNIA_ICE_DUNGEON_TUNNEL_EAST = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_TUNNEL_EAST" });
  static ASGARNIA_ICE_DUNGEON_TUNNEL_WEST = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_TUNNEL_WEST" });
  static WILDERNESS_GWD_CLIMB_EAST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_GWD_CLIMB_EAST" });
  static WILDERNESS_GWD_CLIMB_WEST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_GWD_CLIMB_WEST" });
  static MOS_LEHARMLESS_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "MOS_LEHARMLESS_STEPPING_STONE" });
  static WINTERTODT_GAP = Object.assign(new AgilityShortcut(), { __enumName: "WINTERTODT_GAP" });
  static UNGAEL_ICE = Object.assign(new AgilityShortcut(), { __enumName: "UNGAEL_ICE" });
  static GWD_LITTLE_CRACK = Object.assign(new AgilityShortcut(), { __enumName: "GWD_LITTLE_CRACK" });
  static EDGEVILLE_DUNGEON_PIPE_SQUEEZE = Object.assign(new AgilityShortcut(), { __enumName: "EDGEVILLE_DUNGEON_PIPE_SQUEEZE" });
  static SLAYER_TOWER_MEDIUM_CHAIN_FIRST = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_MEDIUM_CHAIN_FIRST" });
  static SLAYER_TOWER_MEDIUM_CHAIN_SECOND = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_MEDIUM_CHAIN_SECOND" });
  static SLAYER_DUNGEON_CREVICE = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_DUNGEON_CREVICE" });
  static GREAT_CONCH_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "GREAT_CONCH_STEPPING_STONE" });
  static LAGUNA_AURORAE_SHORTCUT_1 = Object.assign(new AgilityShortcut(), { __enumName: "LAGUNA_AURORAE_SHORTCUT_1" });
  static LAGUNA_AURORAE_SHORTCUT_2 = Object.assign(new AgilityShortcut(), { __enumName: "LAGUNA_AURORAE_SHORTCUT_2" });
  static CASTLE_DRAKAN_ROCKS_UP = Object.assign(new AgilityShortcut(), { __enumName: "CASTLE_DRAKAN_ROCKS_UP" });
  static APSUL_HUNTING_GROUND_ROCKS_UP = Object.assign(new AgilityShortcut(), { __enumName: "APSUL_HUNTING_GROUND_ROCKS_UP" });
  static MOUNT_KARUULM_UPPER = Object.assign(new AgilityShortcut(), { __enumName: "MOUNT_KARUULM_UPPER" });
  static NECROPOLIS_STEPPING_STONE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "NECROPOLIS_STEPPING_STONE_NORTH" });
  static NECROPOLIS_STEPPING_STONES_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "NECROPOLIS_STEPPING_STONES_SOUTH" });
  static WYRMSCRAIG_STEPPING_STONES_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "WYRMSCRAIG_STEPPING_STONES_SOUTH" });
  static TAVERLEY_DUNGEON_RAILING = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_DUNGEON_RAILING" });
  static FORTHOS_DUNGEON_SPIKED_BLADES = Object.assign(new AgilityShortcut(), { __enumName: "FORTHOS_DUNGEON_SPIKED_BLADES" });
  static DARKMEYER_WALL = Object.assign(new AgilityShortcut(), { __enumName: "DARKMEYER_WALL" });
  static TROLLHEIM_WILDERNESS_ROCKS_EAST = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_WILDERNESS_ROCKS_EAST" });
  static TROLLHEIM_WILDERNESS_ROCKS_WEST = Object.assign(new AgilityShortcut(), { __enumName: "TROLLHEIM_WILDERNESS_ROCKS_WEST" });
  static STALKER_DEN_STEEPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "STALKER_DEN_STEEPING_STONE" });
  static FOSSIL_ISLAND_VOLCANO = Object.assign(new AgilityShortcut(), { __enumName: "FOSSIL_ISLAND_VOLCANO" });
  static SANGVESTI_BUSH_WEST = Object.assign(new AgilityShortcut(), { __enumName: "SANGVESTI_BUSH_WEST" });
  static SANGVESTI_BUSH_EAST = Object.assign(new AgilityShortcut(), { __enumName: "SANGVESTI_BUSH_EAST" });
  static MORYTANIA_TEMPLE = Object.assign(new AgilityShortcut(), { __enumName: "MORYTANIA_TEMPLE" });
  static REVENANT_CAVES_GREEN_DRAGONS = Object.assign(new AgilityShortcut(), { __enumName: "REVENANT_CAVES_GREEN_DRAGONS" });
  static COSMIC_ALTAR_ADVANCED_WALKWAY = Object.assign(new AgilityShortcut(), { __enumName: "COSMIC_ALTAR_ADVANCED_WALKWAY" });
  static LUMBRIDGE_DESERT_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "LUMBRIDGE_DESERT_STEPPING_STONE" });
  static TAVERLEY_WALL_CLIMBING_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_WALL_CLIMBING_ROCKS" });
  static HEROES_GUILD_TUNNEL_EAST = Object.assign(new AgilityShortcut(), { __enumName: "HEROES_GUILD_TUNNEL_EAST" });
  static HEROES_GUILD_TUNNEL_WEST = Object.assign(new AgilityShortcut(), { __enumName: "HEROES_GUILD_TUNNEL_WEST" });
  static YANILLE_DUNGEON_RUBBLE_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "YANILLE_DUNGEON_RUBBLE_CLIMB" });
  static ELVEN_OVERPASS_MEDIUM_CLIFF = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_OVERPASS_MEDIUM_CLIFF" });
  static ICE_MOUNTAIN_WESTERN_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "ICE_MOUNTAIN_WESTERN_SCRAMBLE" });
  static ELVEN_OVERPASS_MEDIUM_CLIFF_PRIFDDINAS = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_OVERPASS_MEDIUM_CLIFF_PRIFDDINAS" });
  static WEISS_OBSTACLES = Object.assign(new AgilityShortcut(), { __enumName: "WEISS_OBSTACLES" });
  static CATHERBY_CLIFFSIDE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "CATHERBY_CLIFFSIDE_ROCKS" });
  static WEISS_FARMING_PATCH_BOULDER = Object.assign(new AgilityShortcut(), { __enumName: "WEISS_FARMING_PATCH_BOULDER" });
  static ARCEUUS_ESSENSE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "ARCEUUS_ESSENSE_NORTH" });
  static FENKENSTRAIN_MAUSOLEUM_BRIDGE = Object.assign(new AgilityShortcut(), { __enumName: "FENKENSTRAIN_MAUSOLEUM_BRIDGE" });
  static TAVERLEY_DUNGEON_PIPE_BLUE_DRAGON = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_DUNGEON_PIPE_BLUE_DRAGON" });
  static TAVERLEY_DUNGEON_ROCKS_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_DUNGEON_ROCKS_NORTH" });
  static TAVERLEY_DUNGEON_ROCKS_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_DUNGEON_ROCKS_SOUTH" });
  static FOSSIL_ISLAND_HARDWOOD_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "FOSSIL_ISLAND_HARDWOOD_NORTH" });
  static FOSSIL_ISLAND_HARDWOOD_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "FOSSIL_ISLAND_HARDWOOD_SOUTH" });
  static AL_KHARID_WINDOW = Object.assign(new AgilityShortcut(), { __enumName: "AL_KHARID_WINDOW" });
  static GWD_SARADOMIN_ROPE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "GWD_SARADOMIN_ROPE_NORTH" });
  static GWD_SARADOMIN_ROPE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "GWD_SARADOMIN_ROPE_SOUTH" });
  static GU_TANOTH_CRUMBLING_WALL = Object.assign(new AgilityShortcut(), { __enumName: "GU_TANOTH_CRUMBLING_WALL" });
  static POLLNIVNEACH_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "POLLNIVNEACH_STEPPING_STONE" });
  static SLAYER_TOWER_ADVANCED_CHAIN_FIRST = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_ADVANCED_CHAIN_FIRST" });
  static SLAYER_TOWER_ADVANCED_CHAIN_SECOND = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_ADVANCED_CHAIN_SECOND" });
  static PROUDSPIRE_UPPER_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "PROUDSPIRE_UPPER_ROCKS" });
  static STRONGHOLD_SLAYER_CAVE_TUNNEL = Object.assign(new AgilityShortcut(), { __enumName: "STRONGHOLD_SLAYER_CAVE_TUNNEL" });
  static ASGARNIA_ICE_DUNGEON_BASIC_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_BASIC_NORTH" });
  static ASGARNIA_ICE_DUNGEON_BASIC_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_BASIC_SOUTH" });
  static CHAOS_TEMPLE_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "CHAOS_TEMPLE_STEPPING_STONE" });
  static WYRMSCRAIG_STEPPING_STONES_EAST = Object.assign(new AgilityShortcut(), { __enumName: "WYRMSCRAIG_STEPPING_STONES_EAST" });
  static BARROWS_WALL_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "BARROWS_WALL_JUMP" });
  static CATHERBY_OBELISK_SWIM = Object.assign(new AgilityShortcut(), { __enumName: "CATHERBY_OBELISK_SWIM" });
  static TROLL_STRONGHOLD_WALL_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "TROLL_STRONGHOLD_WALL_CLIMB" });
  static COF_PLATFORM_TOP = Object.assign(new AgilityShortcut(), { __enumName: "COF_PLATFORM_TOP" });
  static COF_PLATFORM_MID = Object.assign(new AgilityShortcut(), { __enumName: "COF_PLATFORM_MID" });
  static ARCEUUS_ESSENSE_MINE_WEST = Object.assign(new AgilityShortcut(), { __enumName: "ARCEUUS_ESSENSE_MINE_WEST" });
  static VAMPYRIUM_PILLAR = Object.assign(new AgilityShortcut(), { __enumName: "VAMPYRIUM_PILLAR" });
  static LAVA_DRAGON_ISLE_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "LAVA_DRAGON_ISLE_JUMP" });
  static MEIYERDITCH_LAB_TUNNELS_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "MEIYERDITCH_LAB_TUNNELS_NORTH" });
  static MEIYERDITCH_LAB_TUNNELS_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "MEIYERDITCH_LAB_TUNNELS_SOUTH" });
  static FOSSIL_ISLAND_ZIPLINE = Object.assign(new AgilityShortcut(), { __enumName: "FOSSIL_ISLAND_ZIPLINE" });
  static MOKHAIOTL_PIT_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "MOKHAIOTL_PIT_JUMP" });
  static REVENANT_CAVES_DEMONS_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "REVENANT_CAVES_DEMONS_JUMP" });
  static REVENANT_CAVES_ANKOU_EAST = Object.assign(new AgilityShortcut(), { __enumName: "REVENANT_CAVES_ANKOU_EAST" });
  static REVENANT_CAVES_ANKOU_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "REVENANT_CAVES_ANKOU_NORTH" });
  static DARKFROST_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "DARKFROST_CLIFF_SCRAMBLE" });
  static ZUL_ANDRA_ISLAND_CROSSING = Object.assign(new AgilityShortcut(), { __enumName: "ZUL_ANDRA_ISLAND_CROSSING" });
  static WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_EAST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_EAST" });
  static WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_EAST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_EAST" });
  static WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_WEST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_WEST" });
  static WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_WEST = Object.assign(new AgilityShortcut(), { __enumName: "WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_WEST" });
  static IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_EAST = Object.assign(new AgilityShortcut(), { __enumName: "IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_EAST" });
  static IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_WEST = Object.assign(new AgilityShortcut(), { __enumName: "IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_WEST" });
  static CASTLE_DRAKAN_ROCKS_DOWN = Object.assign(new AgilityShortcut(), { __enumName: "CASTLE_DRAKAN_ROCKS_DOWN" });
  static APSUL_HUNTING_GROUND_ROCKS_DOWN = Object.assign(new AgilityShortcut(), { __enumName: "APSUL_HUNTING_GROUND_ROCKS_DOWN" });
  static KARAMJA_VOLCANO_SWIM = Object.assign(new AgilityShortcut(), { __enumName: "KARAMJA_VOLCANO_SWIM" });
  static SHILO_VILLAGE_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "SHILO_VILLAGE_ROCKS" });
  static KHARAZI_JUNGLE_VINE_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "KHARAZI_JUNGLE_VINE_CLIMB" });
  static SOPHANEM_STEPPING_STONE = Object.assign(new AgilityShortcut(), { __enumName: "SOPHANEM_STEPPING_STONE" });
  static TAVERLEY_DUNGEON_SPIKED_BLADES = Object.assign(new AgilityShortcut(), { __enumName: "TAVERLEY_DUNGEON_SPIKED_BLADES" });
  static SLAYER_TOWER_IVY = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_IVY" });
  static SLAYER_TOWER_TOP_WINDOW = Object.assign(new AgilityShortcut(), { __enumName: "SLAYER_TOWER_TOP_WINDOW" });
  static WATERBIRTH_DUNGEON_CREVICE = Object.assign(new AgilityShortcut(), { __enumName: "WATERBIRTH_DUNGEON_CREVICE" });
  static LAVA_MAZE_NORTH_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "LAVA_MAZE_NORTH_JUMP" });
  static ASGARNIA_ICE_DUNGEON_ADEPT_WEST = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_ADEPT_WEST" });
  static ASGARNIA_ICE_DUNGEON_ADEPT_EAST = Object.assign(new AgilityShortcut(), { __enumName: "ASGARNIA_ICE_DUNGEON_ADEPT_EAST" });
  static MOS_LEHARMLESS_ISLAND_STEPPING_STONE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "MOS_LEHARMLESS_ISLAND_STEPPING_STONE_NORTH" });
  static MOS_LEHARMLESS_ISLAND_STEPPING_STONE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "MOS_LEHARMLESS_ISLAND_STEPPING_STONE_SOUTH" });
  static COF_SHORTCUT_TOP = Object.assign(new AgilityShortcut(), { __enumName: "COF_SHORTCUT_TOP" });
  static GRIMSTONE_SHORTCUT_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "GRIMSTONE_SHORTCUT_SOUTH" });
  static POLLNIVNEACH_SLOPE_WEST = Object.assign(new AgilityShortcut(), { __enumName: "POLLNIVNEACH_SLOPE_WEST" });
  static POLLNIVNEACH_SLOPE_EAST = Object.assign(new AgilityShortcut(), { __enumName: "POLLNIVNEACH_SLOPE_EAST" });
  static IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_EAST = Object.assign(new AgilityShortcut(), { __enumName: "IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_EAST" });
  static IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_WEST = Object.assign(new AgilityShortcut(), { __enumName: "IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_WEST" });
  static CRANDOR_ROCK_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "CRANDOR_ROCK_CLIMB" });
  static DEEPFIN_CAVE_SHORTCUT = Object.assign(new AgilityShortcut(), { __enumName: "DEEPFIN_CAVE_SHORTCUT" });
  static DEEPFIN_CAVE_SHORTCUT_ICON = Object.assign(new AgilityShortcut(), { __enumName: "DEEPFIN_CAVE_SHORTCUT_ICON" });
  static ELVEN_ADVANCED_CLIFF_SCRAMBLE = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_ADVANCED_CLIFF_SCRAMBLE" });
  static ELVEN_ADVANCED_CLIFF_SCRAMBLE_PRIFDDINAS = Object.assign(new AgilityShortcut(), { __enumName: "ELVEN_ADVANCED_CLIFF_SCRAMBLE_PRIFDDINAS" });
  static WATERBIRTH_ISLAND_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "WATERBIRTH_ISLAND_ROCKS" });
  static DARKMEYER_WALL_ROCKS = Object.assign(new AgilityShortcut(), { __enumName: "DARKMEYER_WALL_ROCKS" });
  static KALPHITE_WALL = Object.assign(new AgilityShortcut(), { __enumName: "KALPHITE_WALL" });
  static BRIMHAVEN_DUNGEON_VINE_EAST = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_VINE_EAST" });
  static BRIMHAVEN_DUNGEON_VINE_WEST = Object.assign(new AgilityShortcut(), { __enumName: "BRIMHAVEN_DUNGEON_VINE_WEST" });
  static MOUNT_KARUULM_PIPE_SOUTH = Object.assign(new AgilityShortcut(), { __enumName: "MOUNT_KARUULM_PIPE_SOUTH" });
  static MOUNT_KARUULM_PIPE_NORTH = Object.assign(new AgilityShortcut(), { __enumName: "MOUNT_KARUULM_PIPE_NORTH" });
  static REVENANT_CAVES_CHAMBER_JUMP = Object.assign(new AgilityShortcut(), { __enumName: "REVENANT_CAVES_CHAMBER_JUMP" });
  static VIYELDI_ROCK_CLIMB = Object.assign(new AgilityShortcut(), { __enumName: "VIYELDI_ROCK_CLIMB" });
  static MEIYERDITCH_LAB_ADVANCED_TUNNELS_WEST = Object.assign(new AgilityShortcut(), { __enumName: "MEIYERDITCH_LAB_ADVANCED_TUNNELS_WEST" });
  static MEIYERDITCH_LAB_ADVANCED_TUNNELS_MIDDLE = Object.assign(new AgilityShortcut(), { __enumName: "MEIYERDITCH_LAB_ADVANCED_TUNNELS_MIDDLE" });
  static MEIYERDITCH_LAB_ADVANCED_TUNNELS_EAST = Object.assign(new AgilityShortcut(), { __enumName: "MEIYERDITCH_LAB_ADVANCED_TUNNELS_EAST" });
  static VIYELDI_CAVES_CREVICE = Object.assign(new AgilityShortcut(), { __enumName: "VIYELDI_CAVES_CREVICE" });
  name() { return this.__enumName; }
  static values() { return [AgilityShortcut.GENERIC_SHORTCUT, AgilityShortcut.WEISS_BROKEN_FENCE, AgilityShortcut.BRIMHAVEN_DUNGEON_MEDIUM_PIPE_RETURN, AgilityShortcut.BRIMHAVEN_DUNGEON_PIPE_RETURN, AgilityShortcut.BRIMHAVEN_DUNGEON_STEPPING_STONES_RETURN, AgilityShortcut.BRIMHAVEN_DUNGEON_LOG_BALANCE_RETURN, AgilityShortcut.AGILITY_PYRAMID_ROCKS_WEST, AgilityShortcut.CAIRN_ISLE_CLIMBING_ROCKS, AgilityShortcut.KARAMJA_GLIDER_LOG, AgilityShortcut.FALADOR_CRUMBLING_WALL, AgilityShortcut.YANILLE_CLIMBING_ROCKS, AgilityShortcut.RIVER_LUM_GRAPPLE_WEST, AgilityShortcut.RIVER_LUM_GRAPPLE_EAST, AgilityShortcut.CORSAIR_COVE_ROCKS, AgilityShortcut.KARAMJA_MOSS_GIANT_SWING, AgilityShortcut.FALADOR_GRAPPLE_WALL, AgilityShortcut.BRIMHAVEN_DUNGEON_STEPPING_STONES, AgilityShortcut.VARROCK_SOUTH_FENCE, AgilityShortcut.GOBLIN_VILLAGE_WALL, AgilityShortcut.CORSAIR_COVE_DUNGEON_PILLAR, AgilityShortcut.EDGEVILLE_DUNGEON_MONKEYBARS, AgilityShortcut.TROLLHEIM_ROCKS, AgilityShortcut.TROLLHEIM_CLIFF_SCRAMBLE_NORTHWEST_SOUTH, AgilityShortcut.YANILLE_UNDERWALL_TUNNEL, AgilityShortcut.KOUREND_CATACOMBS_SOUTH_WEST_CRACK_NORTH, AgilityShortcut.KOUREND_CATACOMBS_SOUTH_WEST_CRACK_SOUTH, AgilityShortcut.CRABCLAW_CAVES_CREVICE, AgilityShortcut.CRABCLAW_CAVES_ROCKS, AgilityShortcut.CRABCLAW_CAVES_STEPPING_STONES, AgilityShortcut.SLAYER_TOWER_GROUND_WINDOW, AgilityShortcut.YANILLE_WATCHTOWER_TRELLIS, AgilityShortcut.COAL_TRUCKS_LOG_BALANCE, AgilityShortcut.GRAND_EXCHANGE_UNDERWALL_TUNNEL, AgilityShortcut.BRIMHAVEN_DUNGEON_PIPE, AgilityShortcut.OBSERVATORY_SCALE_CLIFF, AgilityShortcut.NEMUS_RETREAT_WALL_SOUTH_EAST, AgilityShortcut.NEMUS_RETREAT_WALL_SOUTH_WEST, AgilityShortcut.NEMUS_RETREAT_WALL_EAST, AgilityShortcut.EAGLES_PEAK_ROCK_CLIMB, AgilityShortcut.BURGH_AGILITY_SHORTCUT_FENCE, AgilityShortcut.FALADOR_UNDERWALL_TUNNEL, AgilityShortcut.KOUREND_CATACOMBS_STONES_NORTH, AgilityShortcut.KOUREND_CATACOMBS_STONES_SOUTH, AgilityShortcut.MOUNT_KARUULM_LOWER, AgilityShortcut.CORSAIR_COVE_RESOURCE_ROCKS, AgilityShortcut.SOUTHEAST_KARAMJA_STEPPING_STONES, AgilityShortcut.BRIMHAVEN_DUNGEON_LOG_BALANCE, AgilityShortcut.AGILITY_PYRAMID_ROCKS_EAST, AgilityShortcut.DRAYNOR_MANOR_STEPPING_STONES, AgilityShortcut.CATHERBY_CLIFFSIDE_GRAPPLE, AgilityShortcut.CAIRN_ISLE_ROCKS, AgilityShortcut.SHILO_VILLAGE_STEPPING_STONES, AgilityShortcut.ARDOUGNE_LOG_BALANCE, AgilityShortcut.NEMUS_RETREAT_TUNNEL, AgilityShortcut.BRIMHAVEN_DUNGEON_MEDIUM_PIPE, AgilityShortcut.KOUREND_CATACOMBS_NORTH_EAST_CRACK_NORTH, AgilityShortcut.KOUREND_CATACOMBS_NORTH_EAST_CRACK_SOUTH, AgilityShortcut.VARROCK_CASTLE_GARDEN_TRELLIS, AgilityShortcut.CATHERBY_OBELISK_GRAPPLE, AgilityShortcut.NEMUS_RETREAT_STEPPING_STONES, AgilityShortcut.GNOME_STRONGHOLD_ROCKS, AgilityShortcut.AL_KHARID_MINING_PITCLIFF_SCRAMBLE, AgilityShortcut.YANILLE_WALL_GRAPPLE, AgilityShortcut.NEITIZNOT_BRIDGE_REPAIR, AgilityShortcut.NEITIZNOT_BRIDGE_SOUTHEAST, AgilityShortcut.NEITIZNOT_BRIDGE_NORTHWEST, AgilityShortcut.NEITIZNOT_BRIDGE_NORTH, AgilityShortcut.NEITIZNOT_BRIDGE_NORTHEAST, AgilityShortcut.KOUREND_LAKE_JUMP_EAST, AgilityShortcut.KOUREND_LAKE_JUMP_WEST, AgilityShortcut.TLATI_RAINFORST_BALANCE, AgilityShortcut.YANILLE_DUNGEON_BALANCE, AgilityShortcut.AUBURNVALE_ROCK_SCRAMBLE, AgilityShortcut.TROLLHEIM_EASY_CLIFF_SCRAMBLE, AgilityShortcut.DWARVEN_MINE_NARROW_CREVICE, AgilityShortcut.DRAYNOR_UNDERWALL_TUNNEL, AgilityShortcut.TROLLHEIM_MEDIUM_CLIFF_SCRAMBLE_SOUTHWEST, AgilityShortcut.TLATI_RAINFORST_CLIFF_SCRAMBLE, AgilityShortcut.SLAYER_DUNGEON_CHASM_JUMP, AgilityShortcut.TROLLHEIM_ADVANCED_CLIFF_SCRAMBLE, AgilityShortcut.AUBURN_VALLEY_LOG_BALANCE_SOUTH, AgilityShortcut.AUBURN_VALLEY_LOG_BALANCE_NORTH, AgilityShortcut.PROUDSPIRE_LOWER_ROCKS, AgilityShortcut.KOUREND_RIVER_STEPPING_STONES, AgilityShortcut.TIRANNWN_LOG_BALANCE, AgilityShortcut.COSMIC_ALTAR_MEDIUM_WALKWAY, AgilityShortcut.DEEP_WILDERNESS_DUNGEON_CREVICE_NORTH, AgilityShortcut.DEEP_WILDERNESS_DUNGEON_CREVICE_SOUTH, AgilityShortcut.TONALI_CAVERN_STEPPING_STONE, AgilityShortcut.TONALI_CAVERN_LOG_BALANCE, AgilityShortcut.TROLLHEIM_HARD_CLIFF_SCRAMBLE, AgilityShortcut.RALOS_RISE_ROCK_CLIMB, AgilityShortcut.FREMENNIK_LOG_BALANCE, AgilityShortcut.RIVER_LUM_BROKEN_RAFT, AgilityShortcut.YANILLE_DUNGEON_PIPE_SQUEEZE, AgilityShortcut.ARCEUUS_ESSENCE_MINE_BOULDER, AgilityShortcut.DRAYNOR_MANOR_BROKEN_FENCE, AgilityShortcut.MORYTANIA_STEPPING_STONE, AgilityShortcut.SHAMAN_CAVES_JAGGED_WALL, AgilityShortcut.GREAT_CONCH_CLIFF_SHORTCUT_TOWN, AgilityShortcut.VARROCK_SEWERS_PIPE_SQUEEZE, AgilityShortcut.ARCEUUS_ESSENCE_MINE_EAST_SCRAMBLE, AgilityShortcut.ANGLERS_RETREAT_SHORTCUT, AgilityShortcut.GREAT_CONCH_CLIFF_SHORTCUT_EAST_1, AgilityShortcut.CHAMPIONS_GUILD_STEPPING_STONE, AgilityShortcut.KARAMJA_VOLCANO_GRAPPLE_NORTH, AgilityShortcut.KARAMJA_VOLCANO_GRAPPLE_SOUTH, AgilityShortcut.ALDARIN_ROCKS, AgilityShortcut.MOTHERLODE_MINE_WALL_EAST, AgilityShortcut.MOTHERLODE_MINE_WALL_WEST, AgilityShortcut.GIANTS_PLATEAU_ROCKS, AgilityShortcut.WYRMSCRAIG_CLIFFSIDE_ROCKS, AgilityShortcut.MISCELLANIA_DOCK_STEPPING_STONE, AgilityShortcut.GREAT_CONCH_CLIFF_SHORTCUT_SOUTHEAST_BOTTOM, AgilityShortcut.TEMPLE_OF_EYE_RUBBLE, AgilityShortcut.BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_NORTH, AgilityShortcut.BRIMHAVEN_DUNGEON_EAST_STEPPING_STONES_SOUTH, AgilityShortcut.ISAFDAR_FOREST_OBSTACLES, AgilityShortcut.RELEKKA_EAST_FENCE, AgilityShortcut.YANILLE_DUNGEON_MONKEY_BARS, AgilityShortcut.GREAT_CONCH_CLIFF_SHORTCUT_EAST_2, AgilityShortcut.PHASMATYS_ECTOPOOL_SHORTCUT, AgilityShortcut.WYRMSCRAIG_STEPPING_STONES_NORTH, AgilityShortcut.ELVEN_OVERPASS_CLIFF_SCRAMBLE, AgilityShortcut.ELVEN_OVERPASS_CLIFF_SCRAMBLE_PRIFDDINAS, AgilityShortcut.ASGARNIA_ICE_DUNGEON_TUNNEL_EAST, AgilityShortcut.ASGARNIA_ICE_DUNGEON_TUNNEL_WEST, AgilityShortcut.WILDERNESS_GWD_CLIMB_EAST, AgilityShortcut.WILDERNESS_GWD_CLIMB_WEST, AgilityShortcut.MOS_LEHARMLESS_STEPPING_STONE, AgilityShortcut.WINTERTODT_GAP, AgilityShortcut.UNGAEL_ICE, AgilityShortcut.GWD_LITTLE_CRACK, AgilityShortcut.EDGEVILLE_DUNGEON_PIPE_SQUEEZE, AgilityShortcut.SLAYER_TOWER_MEDIUM_CHAIN_FIRST, AgilityShortcut.SLAYER_TOWER_MEDIUM_CHAIN_SECOND, AgilityShortcut.SLAYER_DUNGEON_CREVICE, AgilityShortcut.GREAT_CONCH_STEPPING_STONE, AgilityShortcut.LAGUNA_AURORAE_SHORTCUT_1, AgilityShortcut.LAGUNA_AURORAE_SHORTCUT_2, AgilityShortcut.CASTLE_DRAKAN_ROCKS_UP, AgilityShortcut.APSUL_HUNTING_GROUND_ROCKS_UP, AgilityShortcut.MOUNT_KARUULM_UPPER, AgilityShortcut.NECROPOLIS_STEPPING_STONE_NORTH, AgilityShortcut.NECROPOLIS_STEPPING_STONES_SOUTH, AgilityShortcut.WYRMSCRAIG_STEPPING_STONES_SOUTH, AgilityShortcut.TAVERLEY_DUNGEON_RAILING, AgilityShortcut.FORTHOS_DUNGEON_SPIKED_BLADES, AgilityShortcut.DARKMEYER_WALL, AgilityShortcut.TROLLHEIM_WILDERNESS_ROCKS_EAST, AgilityShortcut.TROLLHEIM_WILDERNESS_ROCKS_WEST, AgilityShortcut.STALKER_DEN_STEEPING_STONE, AgilityShortcut.FOSSIL_ISLAND_VOLCANO, AgilityShortcut.SANGVESTI_BUSH_WEST, AgilityShortcut.SANGVESTI_BUSH_EAST, AgilityShortcut.MORYTANIA_TEMPLE, AgilityShortcut.REVENANT_CAVES_GREEN_DRAGONS, AgilityShortcut.COSMIC_ALTAR_ADVANCED_WALKWAY, AgilityShortcut.LUMBRIDGE_DESERT_STEPPING_STONE, AgilityShortcut.TAVERLEY_WALL_CLIMBING_ROCKS, AgilityShortcut.HEROES_GUILD_TUNNEL_EAST, AgilityShortcut.HEROES_GUILD_TUNNEL_WEST, AgilityShortcut.YANILLE_DUNGEON_RUBBLE_CLIMB, AgilityShortcut.ELVEN_OVERPASS_MEDIUM_CLIFF, AgilityShortcut.ICE_MOUNTAIN_WESTERN_SCRAMBLE, AgilityShortcut.ELVEN_OVERPASS_MEDIUM_CLIFF_PRIFDDINAS, AgilityShortcut.WEISS_OBSTACLES, AgilityShortcut.CATHERBY_CLIFFSIDE_ROCKS, AgilityShortcut.WEISS_FARMING_PATCH_BOULDER, AgilityShortcut.ARCEUUS_ESSENSE_NORTH, AgilityShortcut.FENKENSTRAIN_MAUSOLEUM_BRIDGE, AgilityShortcut.TAVERLEY_DUNGEON_PIPE_BLUE_DRAGON, AgilityShortcut.TAVERLEY_DUNGEON_ROCKS_NORTH, AgilityShortcut.TAVERLEY_DUNGEON_ROCKS_SOUTH, AgilityShortcut.FOSSIL_ISLAND_HARDWOOD_NORTH, AgilityShortcut.FOSSIL_ISLAND_HARDWOOD_SOUTH, AgilityShortcut.AL_KHARID_WINDOW, AgilityShortcut.GWD_SARADOMIN_ROPE_NORTH, AgilityShortcut.GWD_SARADOMIN_ROPE_SOUTH, AgilityShortcut.GU_TANOTH_CRUMBLING_WALL, AgilityShortcut.POLLNIVNEACH_STEPPING_STONE, AgilityShortcut.SLAYER_TOWER_ADVANCED_CHAIN_FIRST, AgilityShortcut.SLAYER_TOWER_ADVANCED_CHAIN_SECOND, AgilityShortcut.PROUDSPIRE_UPPER_ROCKS, AgilityShortcut.STRONGHOLD_SLAYER_CAVE_TUNNEL, AgilityShortcut.ASGARNIA_ICE_DUNGEON_BASIC_NORTH, AgilityShortcut.ASGARNIA_ICE_DUNGEON_BASIC_SOUTH, AgilityShortcut.CHAOS_TEMPLE_STEPPING_STONE, AgilityShortcut.WYRMSCRAIG_STEPPING_STONES_EAST, AgilityShortcut.BARROWS_WALL_JUMP, AgilityShortcut.CATHERBY_OBELISK_SWIM, AgilityShortcut.TROLL_STRONGHOLD_WALL_CLIMB, AgilityShortcut.COF_PLATFORM_TOP, AgilityShortcut.COF_PLATFORM_MID, AgilityShortcut.ARCEUUS_ESSENSE_MINE_WEST, AgilityShortcut.VAMPYRIUM_PILLAR, AgilityShortcut.LAVA_DRAGON_ISLE_JUMP, AgilityShortcut.MEIYERDITCH_LAB_TUNNELS_NORTH, AgilityShortcut.MEIYERDITCH_LAB_TUNNELS_SOUTH, AgilityShortcut.FOSSIL_ISLAND_ZIPLINE, AgilityShortcut.MOKHAIOTL_PIT_JUMP, AgilityShortcut.REVENANT_CAVES_DEMONS_JUMP, AgilityShortcut.REVENANT_CAVES_ANKOU_EAST, AgilityShortcut.REVENANT_CAVES_ANKOU_NORTH, AgilityShortcut.DARKFROST_CLIFF_SCRAMBLE, AgilityShortcut.ZUL_ANDRA_ISLAND_CROSSING, AgilityShortcut.WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_EAST, AgilityShortcut.WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_EAST, AgilityShortcut.WILDERNESS_SLAYER_CAVE_CREVICE_NORTH_WEST, AgilityShortcut.WILDERNESS_SLAYER_CAVE_CREVICE_SOUTH_WEST, AgilityShortcut.IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_EAST, AgilityShortcut.IORWERTHS_DUNGEON_NORTHERN_SHORTCUT_WEST, AgilityShortcut.CASTLE_DRAKAN_ROCKS_DOWN, AgilityShortcut.APSUL_HUNTING_GROUND_ROCKS_DOWN, AgilityShortcut.KARAMJA_VOLCANO_SWIM, AgilityShortcut.SHILO_VILLAGE_ROCKS, AgilityShortcut.KHARAZI_JUNGLE_VINE_CLIMB, AgilityShortcut.SOPHANEM_STEPPING_STONE, AgilityShortcut.TAVERLEY_DUNGEON_SPIKED_BLADES, AgilityShortcut.SLAYER_TOWER_IVY, AgilityShortcut.SLAYER_TOWER_TOP_WINDOW, AgilityShortcut.WATERBIRTH_DUNGEON_CREVICE, AgilityShortcut.LAVA_MAZE_NORTH_JUMP, AgilityShortcut.ASGARNIA_ICE_DUNGEON_ADEPT_WEST, AgilityShortcut.ASGARNIA_ICE_DUNGEON_ADEPT_EAST, AgilityShortcut.MOS_LEHARMLESS_ISLAND_STEPPING_STONE_NORTH, AgilityShortcut.MOS_LEHARMLESS_ISLAND_STEPPING_STONE_SOUTH, AgilityShortcut.COF_SHORTCUT_TOP, AgilityShortcut.GRIMSTONE_SHORTCUT_SOUTH, AgilityShortcut.POLLNIVNEACH_SLOPE_WEST, AgilityShortcut.POLLNIVNEACH_SLOPE_EAST, AgilityShortcut.IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_EAST, AgilityShortcut.IORWERTHS_DUNGEON_SOUTHERN_SHORTCUT_WEST, AgilityShortcut.CRANDOR_ROCK_CLIMB, AgilityShortcut.DEEPFIN_CAVE_SHORTCUT, AgilityShortcut.DEEPFIN_CAVE_SHORTCUT_ICON, AgilityShortcut.ELVEN_ADVANCED_CLIFF_SCRAMBLE, AgilityShortcut.ELVEN_ADVANCED_CLIFF_SCRAMBLE_PRIFDDINAS, AgilityShortcut.WATERBIRTH_ISLAND_ROCKS, AgilityShortcut.DARKMEYER_WALL_ROCKS, AgilityShortcut.KALPHITE_WALL, AgilityShortcut.BRIMHAVEN_DUNGEON_VINE_EAST, AgilityShortcut.BRIMHAVEN_DUNGEON_VINE_WEST, AgilityShortcut.MOUNT_KARUULM_PIPE_SOUTH, AgilityShortcut.MOUNT_KARUULM_PIPE_NORTH, AgilityShortcut.REVENANT_CAVES_CHAMBER_JUMP, AgilityShortcut.VIYELDI_ROCK_CLIMB, AgilityShortcut.MEIYERDITCH_LAB_ADVANCED_TUNNELS_WEST, AgilityShortcut.MEIYERDITCH_LAB_ADVANCED_TUNNELS_MIDDLE, AgilityShortcut.MEIYERDITCH_LAB_ADVANCED_TUNNELS_EAST, AgilityShortcut.VIYELDI_CAVES_CREVICE]; }

  level = 0;
  description;
  worldMapLocation;
  worldLocation;
  obstacleIds = 0;

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getDescription() {
    return this.description;
  }

  setDescription(v) {
    this.description = v;
  }

  getWorldMapLocation() {
    return this.worldMapLocation;
  }

  setWorldMapLocation(v) {
    this.worldMapLocation = v;
  }

  getWorldLocation() {
    return this.worldLocation;
  }

  setWorldLocation(v) {
    this.worldLocation = v;
  }

  getObstacleIds() {
    return this.obstacleIds;
  }

  setObstacleIds(v) {
    this.obstacleIds = v;
  }

  static __fieldAnns = {
    level: { type: "int", anns: ["Getter"] },
    description: { type: "String", anns: ["Getter"], ctor: () => String },
    worldMapLocation: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    worldLocation: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    obstacleIds: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    5: [{ type: "int" }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }],
    4: [{ type: "int" }, { type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'string' && __args[2] instanceof WorldPoint && __args[3] instanceof WorldPoint && typeof __args[4] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'string' && __args[2] instanceof WorldPoint && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(level, description, mapLocation, worldLocation, obstacleIds) {
    (this.level = level);
    (this.description = description);
    (this.worldMapLocation = mapLocation);
    (this.worldLocation = worldLocation);
    (this.obstacleIds = obstacleIds);
  }

  __ctor1(level, description, location, obstacleIds) {
    this.__ctor0(level, description, location, location, obstacleIds);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityShortcut.__clinitDone) return;
    AgilityShortcut.__clinitDone = true;
  }

  getTooltip() {
    return ((this.description + " - Level ") + this.level);
  }

  matches(client, object) {
    return true;
  }

}

