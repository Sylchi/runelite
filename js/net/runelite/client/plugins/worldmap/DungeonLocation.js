import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DungeonLocation {
  static ABANDONED_MINE = Object.assign(new DungeonLocation(), { __enumName: "ABANDONED_MINE" });
  static ABANDONED_MINE_SECRET = Object.assign(new DungeonLocation(), { __enumName: "ABANDONED_MINE_SECRET" });
  static ALDARIN_WINE_CELLAR = Object.assign(new DungeonLocation(), { __enumName: "ALDARIN_WINE_CELLAR" });
  static ALDARIN_BACKSTAGE = Object.assign(new DungeonLocation(), { __enumName: "ALDARIN_BACKSTAGE" });
  static ALDARIN_ALCHEMICAL_SOCIETY = Object.assign(new DungeonLocation(), { __enumName: "ALDARIN_ALCHEMICAL_SOCIETY" });
  static ALDARIN_MOONRISE = Object.assign(new DungeonLocation(), { __enumName: "ALDARIN_MOONRISE" });
  static ANCIENT_CAVERN = Object.assign(new DungeonLocation(), { __enumName: "ANCIENT_CAVERN" });
  static APE_ATOLL = Object.assign(new DungeonLocation(), { __enumName: "APE_ATOLL" });
  static ARDOUGNE_CASTLE = Object.assign(new DungeonLocation(), { __enumName: "ARDOUGNE_CASTLE" });
  static ARDOUGNE_RAT_PITS = Object.assign(new DungeonLocation(), { __enumName: "ARDOUGNE_RAT_PITS" });
  static ARDOUGNE_SEWERS_N = Object.assign(new DungeonLocation(), { __enumName: "ARDOUGNE_SEWERS_N" });
  static ARDOUGNE_SEWERS_S = Object.assign(new DungeonLocation(), { __enumName: "ARDOUGNE_SEWERS_S" });
  static ARDOUGNE_SEWERS_W = Object.assign(new DungeonLocation(), { __enumName: "ARDOUGNE_SEWERS_W" });
  static ASGARNIAN_ICE = Object.assign(new DungeonLocation(), { __enumName: "ASGARNIAN_ICE" });
  static BARBARIAN_CAMP_JAIL = Object.assign(new DungeonLocation(), { __enumName: "BARBARIAN_CAMP_JAIL" });
  static BRIMHAVEN_AGILITY = Object.assign(new DungeonLocation(), { __enumName: "BRIMHAVEN_AGILITY" });
  static BRIMHAVEN_N = Object.assign(new DungeonLocation(), { __enumName: "BRIMHAVEN_N" });
  static BRIMHAVEN_S = Object.assign(new DungeonLocation(), { __enumName: "BRIMHAVEN_S" });
  static BRIMSTAILS_CAVE = Object.assign(new DungeonLocation(), { __enumName: "BRIMSTAILS_CAVE" });
  static CALLISTOS_DEN = Object.assign(new DungeonLocation(), { __enumName: "CALLISTOS_DEN" });
  static CAM_TORUM = Object.assign(new DungeonLocation(), { __enumName: "CAM_TORUM" });
  static CIVITAS_ILLA_FORTIS_BARRACKS = Object.assign(new DungeonLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_BARRACKS" });
  static CIVITAS_ILLA_FORTIS_CRYPT_NORTH = Object.assign(new DungeonLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_CRYPT_NORTH" });
  static CIVITAS_ILLA_FORTIS_CRYPT_SOUTH = Object.assign(new DungeonLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_CRYPT_SOUTH" });
  static CIVITAS_ILLA_FORTIS_WALL_TUNNEL_OUTSIDE = Object.assign(new DungeonLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_WALL_TUNNEL_OUTSIDE" });
  static CIVITAS_ILLA_FORTIS_WALL_TUNNEL_INSIDE = Object.assign(new DungeonLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_WALL_TUNNEL_INSIDE" });
  static CATACOMBS_OF_KOUREND = Object.assign(new DungeonLocation(), { __enumName: "CATACOMBS_OF_KOUREND" });
  static CHAMBERS_OF_XERIC = Object.assign(new DungeonLocation(), { __enumName: "CHAMBERS_OF_XERIC" });
  static CHAMPIONS_CHALLENGE = Object.assign(new DungeonLocation(), { __enumName: "CHAMPIONS_CHALLENGE" });
  static CHAOS_DRUID_TOWER = Object.assign(new DungeonLocation(), { __enumName: "CHAOS_DRUID_TOWER" });
  static CHASM_OF_FIRE = Object.assign(new DungeonLocation(), { __enumName: "CHASM_OF_FIRE" });
  static CLOCK_TOWER = Object.assign(new DungeonLocation(), { __enumName: "CLOCK_TOWER" });
  static CORPOREAL_BEAST = Object.assign(new DungeonLocation(), { __enumName: "CORPOREAL_BEAST" });
  static CORSAIR_COVE_E = Object.assign(new DungeonLocation(), { __enumName: "CORSAIR_COVE_E" });
  static CORSAIR_COVE_N = Object.assign(new DungeonLocation(), { __enumName: "CORSAIR_COVE_N" });
  static CRABCLAW_CAVES = Object.assign(new DungeonLocation(), { __enumName: "CRABCLAW_CAVES" });
  static CRABCLAW_CAVES_TUNNEL = Object.assign(new DungeonLocation(), { __enumName: "CRABCLAW_CAVES_TUNNEL" });
  static CRANDOR = Object.assign(new DungeonLocation(), { __enumName: "CRANDOR" });
  static CRASH_ISLAND = Object.assign(new DungeonLocation(), { __enumName: "CRASH_ISLAND" });
  static CRUMBLING_TOWER = Object.assign(new DungeonLocation(), { __enumName: "CRUMBLING_TOWER" });
  static CUSTODIA_PASS_NORTH_CAVE_IN = Object.assign(new DungeonLocation(), { __enumName: "CUSTODIA_PASS_NORTH_CAVE_IN" });
  static CUSTODIA_PASS_NORTH_CAVE_OUT = Object.assign(new DungeonLocation(), { __enumName: "CUSTODIA_PASS_NORTH_CAVE_OUT" });
  static DEEP_WILDERNESS = Object.assign(new DungeonLocation(), { __enumName: "DEEP_WILDERNESS" });
  static DRAYNOR_MANOR_E = Object.assign(new DungeonLocation(), { __enumName: "DRAYNOR_MANOR_E" });
  static DRAYNOR_MANOR_W = Object.assign(new DungeonLocation(), { __enumName: "DRAYNOR_MANOR_W" });
  static DRAYNOR_SEWERS_NW = Object.assign(new DungeonLocation(), { __enumName: "DRAYNOR_SEWERS_NW" });
  static DRAYNOR_SEWERS_SE = Object.assign(new DungeonLocation(), { __enumName: "DRAYNOR_SEWERS_SE" });
  static DWARVEN_MINE = Object.assign(new DungeonLocation(), { __enumName: "DWARVEN_MINE" });
  static DWARVEN_MINE_STAIRS = Object.assign(new DungeonLocation(), { __enumName: "DWARVEN_MINE_STAIRS" });
  static ECTOFUNTUS = Object.assign(new DungeonLocation(), { __enumName: "ECTOFUNTUS" });
  static EDGEVILLE = Object.assign(new DungeonLocation(), { __enumName: "EDGEVILLE" });
  static EDGEVILLE_SHED = Object.assign(new DungeonLocation(), { __enumName: "EDGEVILLE_SHED" });
  static EDGEVILLE_WILDERNESS = Object.assign(new DungeonLocation(), { __enumName: "EDGEVILLE_WILDERNESS" });
  static ENTRANA = Object.assign(new DungeonLocation(), { __enumName: "ENTRANA" });
  static ESCAPE_CAVES_NW = Object.assign(new DungeonLocation(), { __enumName: "ESCAPE_CAVES_NW" });
  static ESCAPE_CAVES_NE = Object.assign(new DungeonLocation(), { __enumName: "ESCAPE_CAVES_NE" });
  static ESCAPE_CAVES_C = Object.assign(new DungeonLocation(), { __enumName: "ESCAPE_CAVES_C" });
  static ESCAPE_CAVES_S = Object.assign(new DungeonLocation(), { __enumName: "ESCAPE_CAVES_S" });
  static ETCETERIA = Object.assign(new DungeonLocation(), { __enumName: "ETCETERIA" });
  static FALADOR_MOLE_NW = Object.assign(new DungeonLocation(), { __enumName: "FALADOR_MOLE_NW" });
  static FALADOR_MOLE_SE = Object.assign(new DungeonLocation(), { __enumName: "FALADOR_MOLE_SE" });
  static FEROX_ENCLAVE_DUNGEON = Object.assign(new DungeonLocation(), { __enumName: "FEROX_ENCLAVE_DUNGEON" });
  static FORSAKEN_TOWER = Object.assign(new DungeonLocation(), { __enumName: "FORSAKEN_TOWER" });
  static FORTHOS_E = Object.assign(new DungeonLocation(), { __enumName: "FORTHOS_E" });
  static FORTHOS_W = Object.assign(new DungeonLocation(), { __enumName: "FORTHOS_W" });
  static FORTIS_COLOSSEUM = Object.assign(new DungeonLocation(), { __enumName: "FORTIS_COLOSSEUM" });
  static FREMENNIK_SLAYER = Object.assign(new DungeonLocation(), { __enumName: "FREMENNIK_SLAYER" });
  static GAUNTLET = Object.assign(new DungeonLocation(), { __enumName: "GAUNTLET" });
  static GIANTS_DEN = Object.assign(new DungeonLocation(), { __enumName: "GIANTS_DEN" });
  static GIANTS_FOUNDRY = Object.assign(new DungeonLocation(), { __enumName: "GIANTS_FOUNDRY" });
  static GOBLIN_CAVE = Object.assign(new DungeonLocation(), { __enumName: "GOBLIN_CAVE" });
  static GOD_WARS = Object.assign(new DungeonLocation(), { __enumName: "GOD_WARS" });
  static GRAND_TREE = Object.assign(new DungeonLocation(), { __enumName: "GRAND_TREE" });
  static GRYPHON_NORTH = Object.assign(new DungeonLocation(), { __enumName: "GRYPHON_NORTH" });
  static GRYPHON_SOUTH = Object.assign(new DungeonLocation(), { __enumName: "GRYPHON_SOUTH" });
  static HAM_HIDEOUT = Object.assign(new DungeonLocation(), { __enumName: "HAM_HIDEOUT" });
  static HEADLESS_BEAST_CAVE = Object.assign(new DungeonLocation(), { __enumName: "HEADLESS_BEAST_CAVE" });
  static HEROES_GUILD = Object.assign(new DungeonLocation(), { __enumName: "HEROES_GUILD" });
  static HESPORI = Object.assign(new DungeonLocation(), { __enumName: "HESPORI" });
  static HUNTERS_END = Object.assign(new DungeonLocation(), { __enumName: "HUNTERS_END" });
  static HUNTER_GUILD_CAVERNS = Object.assign(new DungeonLocation(), { __enumName: "HUNTER_GUILD_CAVERNS" });
  static ICE_QUEEN = Object.assign(new DungeonLocation(), { __enumName: "ICE_QUEEN" });
  static ICE_QUEEN_E = Object.assign(new DungeonLocation(), { __enumName: "ICE_QUEEN_E" });
  static ICE_QUEEN_W = Object.assign(new DungeonLocation(), { __enumName: "ICE_QUEEN_W" });
  static ICE_TROLL_E = Object.assign(new DungeonLocation(), { __enumName: "ICE_TROLL_E" });
  static ICE_TROLL_W = Object.assign(new DungeonLocation(), { __enumName: "ICE_TROLL_W" });
  static ISLE_OF_SOULS_DUNGEON = Object.assign(new DungeonLocation(), { __enumName: "ISLE_OF_SOULS_DUNGEON" });
  static IORWERTH = Object.assign(new DungeonLocation(), { __enumName: "IORWERTH" });
  static IORWERTH_CAMP_CAVE = Object.assign(new DungeonLocation(), { __enumName: "IORWERTH_CAMP_CAVE" });
  static IORWERTH_CAMP_CAVE_PRIF = Object.assign(new DungeonLocation(), { __enumName: "IORWERTH_CAMP_CAVE_PRIF" });
  static JOGRE = Object.assign(new DungeonLocation(), { __enumName: "JOGRE" });
  static JORMUNGANDS_PRISON = Object.assign(new DungeonLocation(), { __enumName: "JORMUNGANDS_PRISON" });
  static KALPHITE_CAVE = Object.assign(new DungeonLocation(), { __enumName: "KALPHITE_CAVE" });
  static KALPHITE_LAIR = Object.assign(new DungeonLocation(), { __enumName: "KALPHITE_LAIR" });
  static KARAMJA_VOLCANO = Object.assign(new DungeonLocation(), { __enumName: "KARAMJA_VOLCANO" });
  static KARUULM_SLAYER = Object.assign(new DungeonLocation(), { __enumName: "KARUULM_SLAYER" });
  static KASONDE_SHAWS_HIDEOUT = Object.assign(new DungeonLocation(), { __enumName: "KASONDE_SHAWS_HIDEOUT" });
  static KING_BLACK_DRAGON = Object.assign(new DungeonLocation(), { __enumName: "KING_BLACK_DRAGON" });
  static KELDAGRIM = Object.assign(new DungeonLocation(), { __enumName: "KELDAGRIM" });
  static KELDAGRIM_ENTRANCE_MOUNTAIN = Object.assign(new DungeonLocation(), { __enumName: "KELDAGRIM_ENTRANCE_MOUNTAIN" });
  static KLENTERS_PYRAMID = Object.assign(new DungeonLocation(), { __enumName: "KLENTERS_PYRAMID" });
  static KRAKEN_BOSS = Object.assign(new DungeonLocation(), { __enumName: "KRAKEN_BOSS" });
  static KRAKEN_COVE = Object.assign(new DungeonLocation(), { __enumName: "KRAKEN_COVE" });
  static LAVA_MAZE = Object.assign(new DungeonLocation(), { __enumName: "LAVA_MAZE" });
  static LEGENDS_GUILD = Object.assign(new DungeonLocation(), { __enumName: "LEGENDS_GUILD" });
  static LIGHTHOUSE = Object.assign(new DungeonLocation(), { __enumName: "LIGHTHOUSE" });
  static LIZARDMAN_CAVES = Object.assign(new DungeonLocation(), { __enumName: "LIZARDMAN_CAVES" });
  static LIZARDMAN_TEMPLE_E = Object.assign(new DungeonLocation(), { __enumName: "LIZARDMAN_TEMPLE_E" });
  static LIZARDMAN_TEMPLE_N = Object.assign(new DungeonLocation(), { __enumName: "LIZARDMAN_TEMPLE_N" });
  static LIZARDMAN_TEMPLE_S = Object.assign(new DungeonLocation(), { __enumName: "LIZARDMAN_TEMPLE_S" });
  static LIZARDMAN_TEMPLE_W = Object.assign(new DungeonLocation(), { __enumName: "LIZARDMAN_TEMPLE_W" });
  static LUMBRIDGE_CASTLE = Object.assign(new DungeonLocation(), { __enumName: "LUMBRIDGE_CASTLE" });
  static LUMBRIDGE_SWAMP = Object.assign(new DungeonLocation(), { __enumName: "LUMBRIDGE_SWAMP" });
  static LUNAR_ISLE = Object.assign(new DungeonLocation(), { __enumName: "LUNAR_ISLE" });
  static MAGE_ARENA = Object.assign(new DungeonLocation(), { __enumName: "MAGE_ARENA" });
  static NEYPOTZLI = Object.assign(new DungeonLocation(), { __enumName: "NEYPOTZLI" });
  static MELZARS_MAZE = Object.assign(new DungeonLocation(), { __enumName: "MELZARS_MAZE" });
  static MINING_GUILD = Object.assign(new DungeonLocation(), { __enumName: "MINING_GUILD" });
  static MISCELLANIA = Object.assign(new DungeonLocation(), { __enumName: "MISCELLANIA" });
  static MORYTANIA_SPIDER_NEST = Object.assign(new DungeonLocation(), { __enumName: "MORYTANIA_SPIDER_NEST" });
  static MOS_LE_HARMLESS = Object.assign(new DungeonLocation(), { __enumName: "MOS_LE_HARMLESS" });
  static MOS_LE_HARMLESS_ISLAND_E = Object.assign(new DungeonLocation(), { __enumName: "MOS_LE_HARMLESS_ISLAND_E" });
  static MOS_LE_HARMLESS_ISLAND_W = Object.assign(new DungeonLocation(), { __enumName: "MOS_LE_HARMLESS_ISLAND_W" });
  static MOTHERLODE_MINE = Object.assign(new DungeonLocation(), { __enumName: "MOTHERLODE_MINE" });
  static MOTHERLODE_MINE_GUILD = Object.assign(new DungeonLocation(), { __enumName: "MOTHERLODE_MINE_GUILD" });
  static MYREQUE_HIDEOUT_CANIFIS = Object.assign(new DungeonLocation(), { __enumName: "MYREQUE_HIDEOUT_CANIFIS" });
  static MYREQUE_HIDEOUT_BURGH_DU_ROTT = Object.assign(new DungeonLocation(), { __enumName: "MYREQUE_HIDEOUT_BURGH_DU_ROTT" });
  static MYREQUE_HIDEOUT_SWAMP = Object.assign(new DungeonLocation(), { __enumName: "MYREQUE_HIDEOUT_SWAMP" });
  static MYTH_GUILD = Object.assign(new DungeonLocation(), { __enumName: "MYTH_GUILD" });
  static MYTH_GUILD_WRATH = Object.assign(new DungeonLocation(), { __enumName: "MYTH_GUILD_WRATH" });
  static OBSERVATORY_NE = Object.assign(new DungeonLocation(), { __enumName: "OBSERVATORY_NE" });
  static OBSERVATORY_SW = Object.assign(new DungeonLocation(), { __enumName: "OBSERVATORY_SW" });
  static OGRE_ENCLAVE = Object.assign(new DungeonLocation(), { __enumName: "OGRE_ENCLAVE" });
  static OURANIA_CAVE = Object.assign(new DungeonLocation(), { __enumName: "OURANIA_CAVE" });
  static PATERDOMUS = Object.assign(new DungeonLocation(), { __enumName: "PATERDOMUS" });
  static PATERDOMUS_MORYTANIA = Object.assign(new DungeonLocation(), { __enumName: "PATERDOMUS_MORYTANIA" });
  static PORT_PHASMATYS_BREWERY = Object.assign(new DungeonLocation(), { __enumName: "PORT_PHASMATYS_BREWERY" });
  static PORT_SARIM_RAT_PITS = Object.assign(new DungeonLocation(), { __enumName: "PORT_SARIM_RAT_PITS" });
  static QUIDAMORTEM_CAVE = Object.assign(new DungeonLocation(), { __enumName: "QUIDAMORTEM_CAVE" });
  static RANIS_DRAKANS_CRYPT = Object.assign(new DungeonLocation(), { __enumName: "RANIS_DRAKANS_CRYPT" });
  static RED_CHIN_HUNTING = Object.assign(new DungeonLocation(), { __enumName: "RED_CHIN_HUNTING" });
  static REVENANT_CAVES_N = Object.assign(new DungeonLocation(), { __enumName: "REVENANT_CAVES_N" });
  static REVENANT_CAVES_S = Object.assign(new DungeonLocation(), { __enumName: "REVENANT_CAVES_S" });
  static REVENANT_CAVES_W = Object.assign(new DungeonLocation(), { __enumName: "REVENANT_CAVES_W" });
  static RIVER_ELID = Object.assign(new DungeonLocation(), { __enumName: "RIVER_ELID" });
  static RIVER_KELDA = Object.assign(new DungeonLocation(), { __enumName: "RIVER_KELDA" });
  static RUINS_OF_CAMDOZAAL = Object.assign(new DungeonLocation(), { __enumName: "RUINS_OF_CAMDOZAAL" });
  static SALT_MINE = Object.assign(new DungeonLocation(), { __enumName: "SALT_MINE" });
  static SCABARAS_DUNGEON = Object.assign(new DungeonLocation(), { __enumName: "SCABARAS_DUNGEON" });
  static SKAVID_CAVES_N = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_N" });
  static SKAVID_CAVES_NE = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_NE" });
  static SKAVID_CAVES_NEE = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_NEE" });
  static SKAVID_CAVES_E = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_E" });
  static SKAVID_CAVES_ISLAND_E = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_ISLAND_E" });
  static SKAVID_CAVES_ISLAND_W = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_ISLAND_W" });
  static SKAVID_CAVES_S = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_S" });
  static SKAVID_CAVES_SEE = Object.assign(new DungeonLocation(), { __enumName: "SKAVID_CAVES_SEE" });
  static SCORPIA_E = Object.assign(new DungeonLocation(), { __enumName: "SCORPIA_E" });
  static SCORPIA_N = Object.assign(new DungeonLocation(), { __enumName: "SCORPIA_N" });
  static SCORPIA_S = Object.assign(new DungeonLocation(), { __enumName: "SCORPIA_S" });
  static SCRUBFOOTS_CAVE = Object.assign(new DungeonLocation(), { __enumName: "SCRUBFOOTS_CAVE" });
  static SHADE_CATACOMBS = Object.assign(new DungeonLocation(), { __enumName: "SHADE_CATACOMBS" });
  static SHAYZIEN_CRYPTS = Object.assign(new DungeonLocation(), { __enumName: "SHAYZIEN_CRYPTS" });
  static SHAYZIEN_PRISON = Object.assign(new DungeonLocation(), { __enumName: "SHAYZIEN_PRISON" });
  static SHELLBANE_GRYPHON_CAVE = Object.assign(new DungeonLocation(), { __enumName: "SHELLBANE_GRYPHON_CAVE" });
  static SHILO_VILLAGE_MINE = Object.assign(new DungeonLocation(), { __enumName: "SHILO_VILLAGE_MINE" });
  static SILK_CHASM = Object.assign(new DungeonLocation(), { __enumName: "SILK_CHASM" });
  static SISTERHOOD_SANCTUARY = Object.assign(new DungeonLocation(), { __enumName: "SISTERHOOD_SANCTUARY" });
  static SISTERHOOD_SANCTUARY_LAB = Object.assign(new DungeonLocation(), { __enumName: "SISTERHOOD_SANCTUARY_LAB" });
  static SKELETAL_TOMB = Object.assign(new DungeonLocation(), { __enumName: "SKELETAL_TOMB" });
  static SLAYER_TOWER = Object.assign(new DungeonLocation(), { __enumName: "SLAYER_TOWER" });
  static SLEPE_BASEMENT = Object.assign(new DungeonLocation(), { __enumName: "SLEPE_BASEMENT" });
  static SMOKE_DEVIL = Object.assign(new DungeonLocation(), { __enumName: "SMOKE_DEVIL" });
  static SMOKE_DEVIL_BOSS = Object.assign(new DungeonLocation(), { __enumName: "SMOKE_DEVIL_BOSS" });
  static SMOKE_DUNGEON = Object.assign(new DungeonLocation(), { __enumName: "SMOKE_DUNGEON" });
  static SOPHANEM = Object.assign(new DungeonLocation(), { __enumName: "SOPHANEM" });
  static SOURHOG_CAVE = Object.assign(new DungeonLocation(), { __enumName: "SOURHOG_CAVE" });
  static STALKER_DEN_W = Object.assign(new DungeonLocation(), { __enumName: "STALKER_DEN_W" });
  static STALKER_DEN_E = Object.assign(new DungeonLocation(), { __enumName: "STALKER_DEN_E" });
  static STRONGHOLD_OF_SECURITY = Object.assign(new DungeonLocation(), { __enumName: "STRONGHOLD_OF_SECURITY" });
  static STRONGHOLD_SLAYER = Object.assign(new DungeonLocation(), { __enumName: "STRONGHOLD_SLAYER" });
  static TAVERLEY = Object.assign(new DungeonLocation(), { __enumName: "TAVERLEY" });
  static TAVERLEY_ISLAND = Object.assign(new DungeonLocation(), { __enumName: "TAVERLEY_ISLAND" });
  static TEMPLE_DESERT_TREASURE_2 = Object.assign(new DungeonLocation(), { __enumName: "TEMPLE_DESERT_TREASURE_2" });
  static TEMPLE_OF_IKOV = Object.assign(new DungeonLocation(), { __enumName: "TEMPLE_OF_IKOV" });
  static THEATRE_OF_BLOOD = Object.assign(new DungeonLocation(), { __enumName: "THEATRE_OF_BLOOD" });
  static TLATI_RAINFOREST_DRAGON_NEST = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_DRAGON_NEST" });
  static TLATI_RAINFOREST_NORTH = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_NORTH" });
  static TLATI_RAINFOREST_EAST = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_EAST" });
  static TLATI_RAINFOREST_SOUTH = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_SOUTH" });
  static TLATI_RAINFOREST_PIT = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_PIT" });
  static TLATI_RAINFOREST_TREE = Object.assign(new DungeonLocation(), { __enumName: "TLATI_RAINFOREST_TREE" });
  static TOLNAS_RIFT = Object.assign(new DungeonLocation(), { __enumName: "TOLNAS_RIFT" });
  static TOMBS_OF_AMASCUT_LOBBY = Object.assign(new DungeonLocation(), { __enumName: "TOMBS_OF_AMASCUT_LOBBY" });
  static TOMBS_OF_AMASCUT = Object.assign(new DungeonLocation(), { __enumName: "TOMBS_OF_AMASCUT" });
  static TOWER_OF_LIFE = Object.assign(new DungeonLocation(), { __enumName: "TOWER_OF_LIFE" });
  static TRAHAEARN_MINE = Object.assign(new DungeonLocation(), { __enumName: "TRAHAEARN_MINE" });
  static TREE_GNOME_VILLAGE = Object.assign(new DungeonLocation(), { __enumName: "TREE_GNOME_VILLAGE" });
  static TROLL_STRONGHOLD = Object.assign(new DungeonLocation(), { __enumName: "TROLL_STRONGHOLD" });
  static TROLL_STRONGHOLD_ROOF = Object.assign(new DungeonLocation(), { __enumName: "TROLL_STRONGHOLD_ROOF" });
  static TROLL_STRONGHOLD_MOUNTAIN = Object.assign(new DungeonLocation(), { __enumName: "TROLL_STRONGHOLD_MOUNTAIN" });
  static TUTORIAL_ISLAND_E = Object.assign(new DungeonLocation(), { __enumName: "TUTORIAL_ISLAND_E" });
  static TUTORIAL_ISLAND_W = Object.assign(new DungeonLocation(), { __enumName: "TUTORIAL_ISLAND_W" });
  static TWILIGHT_TEMPLE_S = Object.assign(new DungeonLocation(), { __enumName: "TWILIGHT_TEMPLE_S" });
  static TWILIGHT_TEMPLE_SW = Object.assign(new DungeonLocation(), { __enumName: "TWILIGHT_TEMPLE_SW" });
  static TZHAAR_CITY = Object.assign(new DungeonLocation(), { __enumName: "TZHAAR_CITY" });
  static UNDERGROUND_PASS_KANDARIN = Object.assign(new DungeonLocation(), { __enumName: "UNDERGROUND_PASS_KANDARIN" });
  static UNDERGROUND_PASS_TIRANNWN = Object.assign(new DungeonLocation(), { __enumName: "UNDERGROUND_PASS_TIRANNWN" });
  static UNDERGROUND_PASS_TIRANNWN_PRIF = Object.assign(new DungeonLocation(), { __enumName: "UNDERGROUND_PASS_TIRANNWN_PRIF" });
  static UNDERWATER = Object.assign(new DungeonLocation(), { __enumName: "UNDERWATER" });
  static UZER = Object.assign(new DungeonLocation(), { __enumName: "UZER" });
  static VARLAMORE_WOLF_DEN = Object.assign(new DungeonLocation(), { __enumName: "VARLAMORE_WOLF_DEN" });
  static VARROCK_SEWERS = Object.assign(new DungeonLocation(), { __enumName: "VARROCK_SEWERS" });
  static VARROCK_SEWERS_ZOO = Object.assign(new DungeonLocation(), { __enumName: "VARROCK_SEWERS_ZOO" });
  static VETIONS_REST = Object.assign(new DungeonLocation(), { __enumName: "VETIONS_REST" });
  static VOLCANIC_MINE = Object.assign(new DungeonLocation(), { __enumName: "VOLCANIC_MINE" });
  static VTAM_CORP = Object.assign(new DungeonLocation(), { __enumName: "VTAM_CORP" });
  static WARRENS = Object.assign(new DungeonLocation(), { __enumName: "WARRENS" });
  static WARRIORS_GUILD = Object.assign(new DungeonLocation(), { __enumName: "WARRIORS_GUILD" });
  static WATERBIRTH = Object.assign(new DungeonLocation(), { __enumName: "WATERBIRTH" });
  static WATERBIRTH_MOUNTAIN = Object.assign(new DungeonLocation(), { __enumName: "WATERBIRTH_MOUNTAIN" });
  static WATERBIRTH_SUBLEVELS = Object.assign(new DungeonLocation(), { __enumName: "WATERBIRTH_SUBLEVELS" });
  static WEB_CHASM = Object.assign(new DungeonLocation(), { __enumName: "WEB_CHASM" });
  static WEISS_HOLE = Object.assign(new DungeonLocation(), { __enumName: "WEISS_HOLE" });
  static WEREWOLF_AGILITY = Object.assign(new DungeonLocation(), { __enumName: "WEREWOLF_AGILITY" });
  static WHITE_KNIGHTS_CASTLE_CRYPT = Object.assign(new DungeonLocation(), { __enumName: "WHITE_KNIGHTS_CASTLE_CRYPT" });
  static WHITE_WOLF_TUNNEL_E = Object.assign(new DungeonLocation(), { __enumName: "WHITE_WOLF_TUNNEL_E" });
  static WHITE_WOLF_TUNNEL_W = Object.assign(new DungeonLocation(), { __enumName: "WHITE_WOLF_TUNNEL_W" });
  static WILDERNESS_AGILITY = Object.assign(new DungeonLocation(), { __enumName: "WILDERNESS_AGILITY" });
  static WILDERNESS_GOD_WARS = Object.assign(new DungeonLocation(), { __enumName: "WILDERNESS_GOD_WARS" });
  static WILDERNESS_SLAYER_CAVE_NORTH = Object.assign(new DungeonLocation(), { __enumName: "WILDERNESS_SLAYER_CAVE_NORTH" });
  static WILDERNESS_SLAYER_CAVE_SOUTH = Object.assign(new DungeonLocation(), { __enumName: "WILDERNESS_SLAYER_CAVE_SOUTH" });
  static WITCHAVEN = Object.assign(new DungeonLocation(), { __enumName: "WITCHAVEN" });
  static WIZARDS_GUILD = Object.assign(new DungeonLocation(), { __enumName: "WIZARDS_GUILD" });
  static WIZARDS_TOWER = Object.assign(new DungeonLocation(), { __enumName: "WIZARDS_TOWER" });
  static WOODCUTTING_GUILD = Object.assign(new DungeonLocation(), { __enumName: "WOODCUTTING_GUILD" });
  static WYRMSCRAIG_CAVERN_E = Object.assign(new DungeonLocation(), { __enumName: "WYRMSCRAIG_CAVERN_E" });
  static WYRMSCRAIG_CAVERN_C = Object.assign(new DungeonLocation(), { __enumName: "WYRMSCRAIG_CAVERN_C" });
  static WYRMSCRAIG_CAVERN_W = Object.assign(new DungeonLocation(), { __enumName: "WYRMSCRAIG_CAVERN_W" });
  static WYVERN_CAVE = Object.assign(new DungeonLocation(), { __enumName: "WYVERN_CAVE" });
  static WYVERN_CAVE_TASK = Object.assign(new DungeonLocation(), { __enumName: "WYVERN_CAVE_TASK" });
  static XERICS_LOOKOUT_BASEMENT = Object.assign(new DungeonLocation(), { __enumName: "XERICS_LOOKOUT_BASEMENT" });
  static YANILLE_AGILITY = Object.assign(new DungeonLocation(), { __enumName: "YANILLE_AGILITY" });
  static YANILLE_AGILITY_CITY = Object.assign(new DungeonLocation(), { __enumName: "YANILLE_AGILITY_CITY" });
  static ZALCANO = Object.assign(new DungeonLocation(), { __enumName: "ZALCANO" });
  static ZOGRE_CAVE = Object.assign(new DungeonLocation(), { __enumName: "ZOGRE_CAVE" });
  name() { return this.__enumName; }
  static values() { return [DungeonLocation.ABANDONED_MINE, DungeonLocation.ABANDONED_MINE_SECRET, DungeonLocation.ALDARIN_WINE_CELLAR, DungeonLocation.ALDARIN_BACKSTAGE, DungeonLocation.ALDARIN_ALCHEMICAL_SOCIETY, DungeonLocation.ALDARIN_MOONRISE, DungeonLocation.ANCIENT_CAVERN, DungeonLocation.APE_ATOLL, DungeonLocation.ARDOUGNE_CASTLE, DungeonLocation.ARDOUGNE_RAT_PITS, DungeonLocation.ARDOUGNE_SEWERS_N, DungeonLocation.ARDOUGNE_SEWERS_S, DungeonLocation.ARDOUGNE_SEWERS_W, DungeonLocation.ASGARNIAN_ICE, DungeonLocation.BARBARIAN_CAMP_JAIL, DungeonLocation.BRIMHAVEN_AGILITY, DungeonLocation.BRIMHAVEN_N, DungeonLocation.BRIMHAVEN_S, DungeonLocation.BRIMSTAILS_CAVE, DungeonLocation.CALLISTOS_DEN, DungeonLocation.CAM_TORUM, DungeonLocation.CIVITAS_ILLA_FORTIS_BARRACKS, DungeonLocation.CIVITAS_ILLA_FORTIS_CRYPT_NORTH, DungeonLocation.CIVITAS_ILLA_FORTIS_CRYPT_SOUTH, DungeonLocation.CIVITAS_ILLA_FORTIS_WALL_TUNNEL_OUTSIDE, DungeonLocation.CIVITAS_ILLA_FORTIS_WALL_TUNNEL_INSIDE, DungeonLocation.CATACOMBS_OF_KOUREND, DungeonLocation.CHAMBERS_OF_XERIC, DungeonLocation.CHAMPIONS_CHALLENGE, DungeonLocation.CHAOS_DRUID_TOWER, DungeonLocation.CHASM_OF_FIRE, DungeonLocation.CLOCK_TOWER, DungeonLocation.CORPOREAL_BEAST, DungeonLocation.CORSAIR_COVE_E, DungeonLocation.CORSAIR_COVE_N, DungeonLocation.CRABCLAW_CAVES, DungeonLocation.CRABCLAW_CAVES_TUNNEL, DungeonLocation.CRANDOR, DungeonLocation.CRASH_ISLAND, DungeonLocation.CRUMBLING_TOWER, DungeonLocation.CUSTODIA_PASS_NORTH_CAVE_IN, DungeonLocation.CUSTODIA_PASS_NORTH_CAVE_OUT, DungeonLocation.DEEP_WILDERNESS, DungeonLocation.DRAYNOR_MANOR_E, DungeonLocation.DRAYNOR_MANOR_W, DungeonLocation.DRAYNOR_SEWERS_NW, DungeonLocation.DRAYNOR_SEWERS_SE, DungeonLocation.DWARVEN_MINE, DungeonLocation.DWARVEN_MINE_STAIRS, DungeonLocation.ECTOFUNTUS, DungeonLocation.EDGEVILLE, DungeonLocation.EDGEVILLE_SHED, DungeonLocation.EDGEVILLE_WILDERNESS, DungeonLocation.ENTRANA, DungeonLocation.ESCAPE_CAVES_NW, DungeonLocation.ESCAPE_CAVES_NE, DungeonLocation.ESCAPE_CAVES_C, DungeonLocation.ESCAPE_CAVES_S, DungeonLocation.ETCETERIA, DungeonLocation.FALADOR_MOLE_NW, DungeonLocation.FALADOR_MOLE_SE, DungeonLocation.FEROX_ENCLAVE_DUNGEON, DungeonLocation.FORSAKEN_TOWER, DungeonLocation.FORTHOS_E, DungeonLocation.FORTHOS_W, DungeonLocation.FORTIS_COLOSSEUM, DungeonLocation.FREMENNIK_SLAYER, DungeonLocation.GAUNTLET, DungeonLocation.GIANTS_DEN, DungeonLocation.GIANTS_FOUNDRY, DungeonLocation.GOBLIN_CAVE, DungeonLocation.GOD_WARS, DungeonLocation.GRAND_TREE, DungeonLocation.GRYPHON_NORTH, DungeonLocation.GRYPHON_SOUTH, DungeonLocation.HAM_HIDEOUT, DungeonLocation.HEADLESS_BEAST_CAVE, DungeonLocation.HEROES_GUILD, DungeonLocation.HESPORI, DungeonLocation.HUNTERS_END, DungeonLocation.HUNTER_GUILD_CAVERNS, DungeonLocation.ICE_QUEEN, DungeonLocation.ICE_QUEEN_E, DungeonLocation.ICE_QUEEN_W, DungeonLocation.ICE_TROLL_E, DungeonLocation.ICE_TROLL_W, DungeonLocation.ISLE_OF_SOULS_DUNGEON, DungeonLocation.IORWERTH, DungeonLocation.IORWERTH_CAMP_CAVE, DungeonLocation.IORWERTH_CAMP_CAVE_PRIF, DungeonLocation.JOGRE, DungeonLocation.JORMUNGANDS_PRISON, DungeonLocation.KALPHITE_CAVE, DungeonLocation.KALPHITE_LAIR, DungeonLocation.KARAMJA_VOLCANO, DungeonLocation.KARUULM_SLAYER, DungeonLocation.KASONDE_SHAWS_HIDEOUT, DungeonLocation.KING_BLACK_DRAGON, DungeonLocation.KELDAGRIM, DungeonLocation.KELDAGRIM_ENTRANCE_MOUNTAIN, DungeonLocation.KLENTERS_PYRAMID, DungeonLocation.KRAKEN_BOSS, DungeonLocation.KRAKEN_COVE, DungeonLocation.LAVA_MAZE, DungeonLocation.LEGENDS_GUILD, DungeonLocation.LIGHTHOUSE, DungeonLocation.LIZARDMAN_CAVES, DungeonLocation.LIZARDMAN_TEMPLE_E, DungeonLocation.LIZARDMAN_TEMPLE_N, DungeonLocation.LIZARDMAN_TEMPLE_S, DungeonLocation.LIZARDMAN_TEMPLE_W, DungeonLocation.LUMBRIDGE_CASTLE, DungeonLocation.LUMBRIDGE_SWAMP, DungeonLocation.LUNAR_ISLE, DungeonLocation.MAGE_ARENA, DungeonLocation.NEYPOTZLI, DungeonLocation.MELZARS_MAZE, DungeonLocation.MINING_GUILD, DungeonLocation.MISCELLANIA, DungeonLocation.MORYTANIA_SPIDER_NEST, DungeonLocation.MOS_LE_HARMLESS, DungeonLocation.MOS_LE_HARMLESS_ISLAND_E, DungeonLocation.MOS_LE_HARMLESS_ISLAND_W, DungeonLocation.MOTHERLODE_MINE, DungeonLocation.MOTHERLODE_MINE_GUILD, DungeonLocation.MYREQUE_HIDEOUT_CANIFIS, DungeonLocation.MYREQUE_HIDEOUT_BURGH_DU_ROTT, DungeonLocation.MYREQUE_HIDEOUT_SWAMP, DungeonLocation.MYTH_GUILD, DungeonLocation.MYTH_GUILD_WRATH, DungeonLocation.OBSERVATORY_NE, DungeonLocation.OBSERVATORY_SW, DungeonLocation.OGRE_ENCLAVE, DungeonLocation.OURANIA_CAVE, DungeonLocation.PATERDOMUS, DungeonLocation.PATERDOMUS_MORYTANIA, DungeonLocation.PORT_PHASMATYS_BREWERY, DungeonLocation.PORT_SARIM_RAT_PITS, DungeonLocation.QUIDAMORTEM_CAVE, DungeonLocation.RANIS_DRAKANS_CRYPT, DungeonLocation.RED_CHIN_HUNTING, DungeonLocation.REVENANT_CAVES_N, DungeonLocation.REVENANT_CAVES_S, DungeonLocation.REVENANT_CAVES_W, DungeonLocation.RIVER_ELID, DungeonLocation.RIVER_KELDA, DungeonLocation.RUINS_OF_CAMDOZAAL, DungeonLocation.SALT_MINE, DungeonLocation.SCABARAS_DUNGEON, DungeonLocation.SKAVID_CAVES_N, DungeonLocation.SKAVID_CAVES_NE, DungeonLocation.SKAVID_CAVES_NEE, DungeonLocation.SKAVID_CAVES_E, DungeonLocation.SKAVID_CAVES_ISLAND_E, DungeonLocation.SKAVID_CAVES_ISLAND_W, DungeonLocation.SKAVID_CAVES_S, DungeonLocation.SKAVID_CAVES_SEE, DungeonLocation.SCORPIA_E, DungeonLocation.SCORPIA_N, DungeonLocation.SCORPIA_S, DungeonLocation.SCRUBFOOTS_CAVE, DungeonLocation.SHADE_CATACOMBS, DungeonLocation.SHAYZIEN_CRYPTS, DungeonLocation.SHAYZIEN_PRISON, DungeonLocation.SHELLBANE_GRYPHON_CAVE, DungeonLocation.SHILO_VILLAGE_MINE, DungeonLocation.SILK_CHASM, DungeonLocation.SISTERHOOD_SANCTUARY, DungeonLocation.SISTERHOOD_SANCTUARY_LAB, DungeonLocation.SKELETAL_TOMB, DungeonLocation.SLAYER_TOWER, DungeonLocation.SLEPE_BASEMENT, DungeonLocation.SMOKE_DEVIL, DungeonLocation.SMOKE_DEVIL_BOSS, DungeonLocation.SMOKE_DUNGEON, DungeonLocation.SOPHANEM, DungeonLocation.SOURHOG_CAVE, DungeonLocation.STALKER_DEN_W, DungeonLocation.STALKER_DEN_E, DungeonLocation.STRONGHOLD_OF_SECURITY, DungeonLocation.STRONGHOLD_SLAYER, DungeonLocation.TAVERLEY, DungeonLocation.TAVERLEY_ISLAND, DungeonLocation.TEMPLE_DESERT_TREASURE_2, DungeonLocation.TEMPLE_OF_IKOV, DungeonLocation.THEATRE_OF_BLOOD, DungeonLocation.TLATI_RAINFOREST_DRAGON_NEST, DungeonLocation.TLATI_RAINFOREST_NORTH, DungeonLocation.TLATI_RAINFOREST_EAST, DungeonLocation.TLATI_RAINFOREST_SOUTH, DungeonLocation.TLATI_RAINFOREST_PIT, DungeonLocation.TLATI_RAINFOREST_TREE, DungeonLocation.TOLNAS_RIFT, DungeonLocation.TOMBS_OF_AMASCUT_LOBBY, DungeonLocation.TOMBS_OF_AMASCUT, DungeonLocation.TOWER_OF_LIFE, DungeonLocation.TRAHAEARN_MINE, DungeonLocation.TREE_GNOME_VILLAGE, DungeonLocation.TROLL_STRONGHOLD, DungeonLocation.TROLL_STRONGHOLD_ROOF, DungeonLocation.TROLL_STRONGHOLD_MOUNTAIN, DungeonLocation.TUTORIAL_ISLAND_E, DungeonLocation.TUTORIAL_ISLAND_W, DungeonLocation.TWILIGHT_TEMPLE_S, DungeonLocation.TWILIGHT_TEMPLE_SW, DungeonLocation.TZHAAR_CITY, DungeonLocation.UNDERGROUND_PASS_KANDARIN, DungeonLocation.UNDERGROUND_PASS_TIRANNWN, DungeonLocation.UNDERGROUND_PASS_TIRANNWN_PRIF, DungeonLocation.UNDERWATER, DungeonLocation.UZER, DungeonLocation.VARLAMORE_WOLF_DEN, DungeonLocation.VARROCK_SEWERS, DungeonLocation.VARROCK_SEWERS_ZOO, DungeonLocation.VETIONS_REST, DungeonLocation.VOLCANIC_MINE, DungeonLocation.VTAM_CORP, DungeonLocation.WARRENS, DungeonLocation.WARRIORS_GUILD, DungeonLocation.WATERBIRTH, DungeonLocation.WATERBIRTH_MOUNTAIN, DungeonLocation.WATERBIRTH_SUBLEVELS, DungeonLocation.WEB_CHASM, DungeonLocation.WEISS_HOLE, DungeonLocation.WEREWOLF_AGILITY, DungeonLocation.WHITE_KNIGHTS_CASTLE_CRYPT, DungeonLocation.WHITE_WOLF_TUNNEL_E, DungeonLocation.WHITE_WOLF_TUNNEL_W, DungeonLocation.WILDERNESS_AGILITY, DungeonLocation.WILDERNESS_GOD_WARS, DungeonLocation.WILDERNESS_SLAYER_CAVE_NORTH, DungeonLocation.WILDERNESS_SLAYER_CAVE_SOUTH, DungeonLocation.WITCHAVEN, DungeonLocation.WIZARDS_GUILD, DungeonLocation.WIZARDS_TOWER, DungeonLocation.WOODCUTTING_GUILD, DungeonLocation.WYRMSCRAIG_CAVERN_E, DungeonLocation.WYRMSCRAIG_CAVERN_C, DungeonLocation.WYRMSCRAIG_CAVERN_W, DungeonLocation.WYVERN_CAVE, DungeonLocation.WYVERN_CAVE_TASK, DungeonLocation.XERICS_LOOKOUT_BASEMENT, DungeonLocation.YANILLE_AGILITY, DungeonLocation.YANILLE_AGILITY_CITY, DungeonLocation.ZALCANO, DungeonLocation.ZOGRE_CAVE]; }

  tooltip;
  location;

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

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(tooltip, location) {
    (this.tooltip = tooltip);
    (this.location = location);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DungeonLocation.__clinitDone) return;
    DungeonLocation.__clinitDone = true;
  }

}

