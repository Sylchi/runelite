import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { FishingSpot } from '../../game/FishingSpot.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FishingSpotLocation {
  static ALDARIN_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "ALDARIN_NORTH" });
  static ALDARIN_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "ALDARIN_WEST" });
  static AL_KHARID = Object.assign(new FishingSpotLocation(), { __enumName: "AL_KHARID" });
  static ANGLERS_RETREAT_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "ANGLERS_RETREAT_SOUTH" });
  static ANGLERS_RETREAT_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "ANGLERS_RETREAT_WEST" });
  static APE_ATOLL_SOUTH_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "APE_ATOLL_SOUTH_WEST" });
  static AVIUM_SAVANNAH_EAST_1 = Object.assign(new FishingSpotLocation(), { __enumName: "AVIUM_SAVANNAH_EAST_1" });
  static AVIUM_SAVANNAH_EAST_2 = Object.assign(new FishingSpotLocation(), { __enumName: "AVIUM_SAVANNAH_EAST_2" });
  static AVIUM_SAVANNAH_SOUTH_WEST_1 = Object.assign(new FishingSpotLocation(), { __enumName: "AVIUM_SAVANNAH_SOUTH_WEST_1" });
  static AVIUM_SAVANNAH_SOUTH_WEST_2 = Object.assign(new FishingSpotLocation(), { __enumName: "AVIUM_SAVANNAH_SOUTH_WEST_2" });
  static AUBURNVALE = Object.assign(new FishingSpotLocation(), { __enumName: "AUBURNVALE" });
  static BARBARIAN_OUTPOST = Object.assign(new FishingSpotLocation(), { __enumName: "BARBARIAN_OUTPOST" });
  static BARBARIAN_VILLAGE = Object.assign(new FishingSpotLocation(), { __enumName: "BARBARIAN_VILLAGE" });
  static BAY_OF_SARIM = Object.assign(new FishingSpotLocation(), { __enumName: "BAY_OF_SARIM" });
  static BRAINDEATH_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "BRAINDEATH_ISLAND" });
  static BRIMHAVEN_QUEST = Object.assign(new FishingSpotLocation(), { __enumName: "BRIMHAVEN_QUEST" });
  static BUCCANEERS_HAVEN = Object.assign(new FishingSpotLocation(), { __enumName: "BUCCANEERS_HAVEN" });
  static BURGH_DE_ROTT_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "BURGH_DE_ROTT_SOUTH" });
  static CATHERBY = Object.assign(new FishingSpotLocation(), { __enumName: "CATHERBY" });
  static CATHERBY_BAY = Object.assign(new FishingSpotLocation(), { __enumName: "CATHERBY_BAY" });
  static CAMDOZAAL_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "CAMDOZAAL_NORTH" });
  static CAMDOZAAL_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "CAMDOZAAL_SOUTH" });
  static CHARRED_DUNGEON = Object.assign(new FishingSpotLocation(), { __enumName: "CHARRED_DUNGEON" });
  static CHINCHOMPA_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "CHINCHOMPA_ISLAND" });
  static CIVITAS_ILLA_FORTIS_PARK = Object.assign(new FishingSpotLocation(), { __enumName: "CIVITAS_ILLA_FORTIS_PARK" });
  static CUSTODIA = Object.assign(new FishingSpotLocation(), { __enumName: "CUSTODIA" });
  static DOGNOSE_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "DOGNOSE_ISLAND" });
  static DRAYNOR_VILLAGE = Object.assign(new FishingSpotLocation(), { __enumName: "DRAYNOR_VILLAGE" });
  static DRUMSTICK_ISLE_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "DRUMSTICK_ISLE_WEST" });
  static DRUMSTICK_ISLE_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "DRUMSTICK_ISLE_EAST" });
  static ENTRANA_CENTER = Object.assign(new FishingSpotLocation(), { __enumName: "ENTRANA_CENTER" });
  static ENTRANA_DOCK = Object.assign(new FishingSpotLocation(), { __enumName: "ENTRANA_DOCK" });
  static ETCETERIA_DOCK = Object.assign(new FishingSpotLocation(), { __enumName: "ETCETERIA_DOCK" });
  static FAIRY_RING_CKR = Object.assign(new FishingSpotLocation(), { __enumName: "FAIRY_RING_CKR" });
  static FAIRY_RING_DKP = Object.assign(new FishingSpotLocation(), { __enumName: "FAIRY_RING_DKP" });
  static FARMING_GUILD_SOUTH_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "FARMING_GUILD_SOUTH_EAST" });
  static FARMING_GUILD_SOUTH_WEST1 = Object.assign(new FishingSpotLocation(), { __enumName: "FARMING_GUILD_SOUTH_WEST1" });
  static FARMING_GUILD_SOUTH_WEST2 = Object.assign(new FishingSpotLocation(), { __enumName: "FARMING_GUILD_SOUTH_WEST2" });
  static FARMING_GUILD_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "FARMING_GUILD_WEST" });
  static FELDIP_HILLS_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "FELDIP_HILLS_SOUTH" });
  static FISHING_CONTEST = Object.assign(new FishingSpotLocation(), { __enumName: "FISHING_CONTEST" });
  static FISHING_GUILD = Object.assign(new FishingSpotLocation(), { __enumName: "FISHING_GUILD" });
  static FISHING_GUILD_PLATFORM = Object.assign(new FishingSpotLocation(), { __enumName: "FISHING_GUILD_PLATFORM" });
  static FISHING_PLATFORM = Object.assign(new FishingSpotLocation(), { __enumName: "FISHING_PLATFORM" });
  static FREMENNIK_STRAIT = Object.assign(new FishingSpotLocation(), { __enumName: "FREMENNIK_STRAIT" });
  static GREAT_CONCH_CENTER = Object.assign(new FishingSpotLocation(), { __enumName: "GREAT_CONCH_CENTER" });
  static GREAT_CONCH_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "GREAT_CONCH_NORTH" });
  static GREAT_CONCH_NORTH_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "GREAT_CONCH_NORTH_EAST" });
  static GREAT_CONCH_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "GREAT_CONCH_SOUTH" });
  static GREAT_CONCH_SOUTH_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "GREAT_CONCH_SOUTH_EAST" });
  static GULF_OF_KOUREND = Object.assign(new FishingSpotLocation(), { __enumName: "GULF_OF_KOUREND" });
  static HOSIDIUS_CENTER = Object.assign(new FishingSpotLocation(), { __enumName: "HOSIDIUS_CENTER" });
  static HOSIDIUS_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "HOSIDIUS_EAST" });
  static INFIRMARY_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "INFIRMARY_SOUTH" });
  static IORWERTH_CAMP_INSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "IORWERTH_CAMP_INSIDE" });
  static IORWERTH_CAMP_NORTH_INSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "IORWERTH_CAMP_NORTH_INSIDE" });
  static IORWERTH_CAMP_NORTH_OUTSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "IORWERTH_CAMP_NORTH_OUTSIDE" });
  static IORWERTH_CAMP_OUTSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "IORWERTH_CAMP_OUTSIDE" });
  static ISAFDAR_NORTH_EAST_INSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "ISAFDAR_NORTH_EAST_INSIDE" });
  static ISAFDAR_NORTH_EAST_OUTSIDE = Object.assign(new FishingSpotLocation(), { __enumName: "ISAFDAR_NORTH_EAST_OUTSIDE" });
  static ISLE_OF_SOULS_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "ISLE_OF_SOULS_EAST" });
  static ISLE_OF_SOULS_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "ISLE_OF_SOULS_NORTH" });
  static ISLE_OF_SOULS_SOUTH_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "ISLE_OF_SOULS_SOUTH_WEST" });
  static JATISZO = Object.assign(new FishingSpotLocation(), { __enumName: "JATISZO" });
  static KASTORI = Object.assign(new FishingSpotLocation(), { __enumName: "KASTORI" });
  static KHARIDIAN_DESERT_SOUTH_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "KHARIDIAN_DESERT_SOUTH_WEST" });
  static KINGSTOWN_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "KINGSTOWN_EAST" });
  static LAGUNA_AURORAE_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "LAGUNA_AURORAE_SOUTH" });
  static LAGUNA_AURORAE_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "LAGUNA_AURORAE_NORTH" });
  static LANDS_END_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "LANDS_END_EAST" });
  static LANDS_END_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "LANDS_END_WEST" });
  static LLEDRITH_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "LLEDRITH_ISLAND" });
  static LUMBRIDGE_RIVER = Object.assign(new FishingSpotLocation(), { __enumName: "LUMBRIDGE_RIVER" });
  static LUMBRIDGE_SWAMP_CAVE_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "LUMBRIDGE_SWAMP_CAVE_EAST" });
  static LUMBRIDGE_SWAMP_CAVE_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "LUMBRIDGE_SWAMP_CAVE_WEST" });
  static LUMBRIDGE_SWAMP_SOUTH_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "LUMBRIDGE_SWAMP_SOUTH_EAST" });
  static MARIM = Object.assign(new FishingSpotLocation(), { __enumName: "MARIM" });
  static MISTROCK = Object.assign(new FishingSpotLocation(), { __enumName: "MISTROCK" });
  static MOLCH_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "MOLCH_ISLAND" });
  static MORTTON = Object.assign(new FishingSpotLocation(), { __enumName: "MORTTON" });
  static MORT_MYRE_SWAMP_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "MORT_MYRE_SWAMP_NORTH" });
  static MORT_MYRE_SWAMP_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "MORT_MYRE_SWAMP_WEST" });
  static MOR_UL_REK = Object.assign(new FishingSpotLocation(), { __enumName: "MOR_UL_REK" });
  static MOUNT_QUIDAMORTEM = Object.assign(new FishingSpotLocation(), { __enumName: "MOUNT_QUIDAMORTEM" });
  static MUDSKIPPER_POINT = Object.assign(new FishingSpotLocation(), { __enumName: "MUDSKIPPER_POINT" });
  static MUDSKIPPER_SOUND = Object.assign(new FishingSpotLocation(), { __enumName: "MUDSKIPPER_SOUND" });
  static MUSA_POINT = Object.assign(new FishingSpotLocation(), { __enumName: "MUSA_POINT" });
  static MYTHS_GUILD_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "MYTHS_GUILD_NORTH" });
  static OBSERVATORY_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "OBSERVATORY_EAST" });
  static ONYX_CREST = Object.assign(new FishingSpotLocation(), { __enumName: "ONYX_CREST" });
  static OTTOS_GROTTO = Object.assign(new FishingSpotLocation(), { __enumName: "OTTOS_GROTTO" });
  static PANDEMONIUM = Object.assign(new FishingSpotLocation(), { __enumName: "PANDEMONIUM" });
  static PISCATORIS = Object.assign(new FishingSpotLocation(), { __enumName: "PISCATORIS" });
  static PORT_PISCARILIUS_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "PORT_PISCARILIUS_EAST" });
  static PORT_PISCARILIUS_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "PORT_PISCARILIUS_WEST" });
  static PRIFDDINAS_INSIDE_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "PRIFDDINAS_INSIDE_EAST" });
  static PRIFDDINAS_INSIDE_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "PRIFDDINAS_INSIDE_NORTH" });
  static PRIFDDINAS_OUTSIDE_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "PRIFDDINAS_OUTSIDE_EAST" });
  static PRIFDDINAS_OUTSIDE_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "PRIFDDINAS_OUTSIDE_NORTH" });
  static RELLEKKA_CENTER = Object.assign(new FishingSpotLocation(), { __enumName: "RELLEKKA_CENTER" });
  static RELLEKKA_NORTH_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "RELLEKKA_NORTH_EAST" });
  static RELLEKKA_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "RELLEKKA_WEST" });
  static RIMMINGTON_STRAIT = Object.assign(new FishingSpotLocation(), { __enumName: "RIMMINGTON_STRAIT" });
  static RIVER_ARDOUGNE = Object.assign(new FishingSpotLocation(), { __enumName: "RIVER_ARDOUGNE" });
  static RIVER_ORTUS = Object.assign(new FishingSpotLocation(), { __enumName: "RIVER_ORTUS" });
  static SAND_CRAB_PENINSULA_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "SAND_CRAB_PENINSULA_NORTH" });
  static SAND_CRAB_PENINSULA_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "SAND_CRAB_PENINSULA_SOUTH" });
  static SAND_CRAB_PENINSULA_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "SAND_CRAB_PENINSULA_WEST" });
  static SEERS_VILLAGE = Object.assign(new FishingSpotLocation(), { __enumName: "SEERS_VILLAGE" });
  static SHIMMERING_ATOLL_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "SHIMMERING_ATOLL_NORTH" });
  static SHIMMERING_ATOLL_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "SHIMMERING_ATOLL_EAST" });
  static SHIPWRECK_COVE_NORTH = Object.assign(new FishingSpotLocation(), { __enumName: "SHIPWRECK_COVE_NORTH" });
  static SHIPWRECK_COVE_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "SHIPWRECK_COVE_SOUTH" });
  static SHILO_VILLAGE = Object.assign(new FishingSpotLocation(), { __enumName: "SHILO_VILLAGE" });
  static TAL_TEKLAN_WEST = Object.assign(new FishingSpotLocation(), { __enumName: "TAL_TEKLAN_WEST" });
  static TAL_TEKLAN_EAST = Object.assign(new FishingSpotLocation(), { __enumName: "TAL_TEKLAN_EAST" });
  static TAVERLEY_DUNGEON = Object.assign(new FishingSpotLocation(), { __enumName: "TAVERLEY_DUNGEON" });
  static TEMPOROSS = Object.assign(new FishingSpotLocation(), { __enumName: "TEMPOROSS" });
  static TOWER_OF_ASCENSION = Object.assign(new FishingSpotLocation(), { __enumName: "TOWER_OF_ASCENSION" });
  static TREE_GNOME_STRONGHOLD = Object.assign(new FishingSpotLocation(), { __enumName: "TREE_GNOME_STRONGHOLD" });
  static TUTORIAL_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "TUTORIAL_ISLAND" });
  static VATRACHOS_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "VATRACHOS_ISLAND" });
  static WATSON_HOUSE_SOUTH = Object.assign(new FishingSpotLocation(), { __enumName: "WATSON_HOUSE_SOUTH" });
  static WILDERNESS_BANDIT_CAMP = Object.assign(new FishingSpotLocation(), { __enumName: "WILDERNESS_BANDIT_CAMP" });
  static WILDERNESS_DARK_CRABS = Object.assign(new FishingSpotLocation(), { __enumName: "WILDERNESS_DARK_CRABS" });
  static WILDERNESS_LAVA_MAZE = Object.assign(new FishingSpotLocation(), { __enumName: "WILDERNESS_LAVA_MAZE" });
  static WILDERNESS_RESOURCE_AREA = Object.assign(new FishingSpotLocation(), { __enumName: "WILDERNESS_RESOURCE_AREA" });
  static WINTUMBER_ISLAND = Object.assign(new FishingSpotLocation(), { __enumName: "WINTUMBER_ISLAND" });
  static WYRMSCRAIG = Object.assign(new FishingSpotLocation(), { __enumName: "WYRMSCRAIG" });
  static WYRMSCRAIG_CAVERN = Object.assign(new FishingSpotLocation(), { __enumName: "WYRMSCRAIG_CAVERN" });
  static ZUL_ANDRA = Object.assign(new FishingSpotLocation(), { __enumName: "ZUL_ANDRA" });
  name() { return this.__enumName; }
  static values() { return [FishingSpotLocation.ALDARIN_NORTH, FishingSpotLocation.ALDARIN_WEST, FishingSpotLocation.AL_KHARID, FishingSpotLocation.ANGLERS_RETREAT_SOUTH, FishingSpotLocation.ANGLERS_RETREAT_WEST, FishingSpotLocation.APE_ATOLL_SOUTH_WEST, FishingSpotLocation.AVIUM_SAVANNAH_EAST_1, FishingSpotLocation.AVIUM_SAVANNAH_EAST_2, FishingSpotLocation.AVIUM_SAVANNAH_SOUTH_WEST_1, FishingSpotLocation.AVIUM_SAVANNAH_SOUTH_WEST_2, FishingSpotLocation.AUBURNVALE, FishingSpotLocation.BARBARIAN_OUTPOST, FishingSpotLocation.BARBARIAN_VILLAGE, FishingSpotLocation.BAY_OF_SARIM, FishingSpotLocation.BRAINDEATH_ISLAND, FishingSpotLocation.BRIMHAVEN_QUEST, FishingSpotLocation.BUCCANEERS_HAVEN, FishingSpotLocation.BURGH_DE_ROTT_SOUTH, FishingSpotLocation.CATHERBY, FishingSpotLocation.CATHERBY_BAY, FishingSpotLocation.CAMDOZAAL_NORTH, FishingSpotLocation.CAMDOZAAL_SOUTH, FishingSpotLocation.CHARRED_DUNGEON, FishingSpotLocation.CHINCHOMPA_ISLAND, FishingSpotLocation.CIVITAS_ILLA_FORTIS_PARK, FishingSpotLocation.CUSTODIA, FishingSpotLocation.DOGNOSE_ISLAND, FishingSpotLocation.DRAYNOR_VILLAGE, FishingSpotLocation.DRUMSTICK_ISLE_WEST, FishingSpotLocation.DRUMSTICK_ISLE_EAST, FishingSpotLocation.ENTRANA_CENTER, FishingSpotLocation.ENTRANA_DOCK, FishingSpotLocation.ETCETERIA_DOCK, FishingSpotLocation.FAIRY_RING_CKR, FishingSpotLocation.FAIRY_RING_DKP, FishingSpotLocation.FARMING_GUILD_SOUTH_EAST, FishingSpotLocation.FARMING_GUILD_SOUTH_WEST1, FishingSpotLocation.FARMING_GUILD_SOUTH_WEST2, FishingSpotLocation.FARMING_GUILD_WEST, FishingSpotLocation.FELDIP_HILLS_SOUTH, FishingSpotLocation.FISHING_CONTEST, FishingSpotLocation.FISHING_GUILD, FishingSpotLocation.FISHING_GUILD_PLATFORM, FishingSpotLocation.FISHING_PLATFORM, FishingSpotLocation.FREMENNIK_STRAIT, FishingSpotLocation.GREAT_CONCH_CENTER, FishingSpotLocation.GREAT_CONCH_NORTH, FishingSpotLocation.GREAT_CONCH_NORTH_EAST, FishingSpotLocation.GREAT_CONCH_SOUTH, FishingSpotLocation.GREAT_CONCH_SOUTH_EAST, FishingSpotLocation.GULF_OF_KOUREND, FishingSpotLocation.HOSIDIUS_CENTER, FishingSpotLocation.HOSIDIUS_EAST, FishingSpotLocation.INFIRMARY_SOUTH, FishingSpotLocation.IORWERTH_CAMP_INSIDE, FishingSpotLocation.IORWERTH_CAMP_NORTH_INSIDE, FishingSpotLocation.IORWERTH_CAMP_NORTH_OUTSIDE, FishingSpotLocation.IORWERTH_CAMP_OUTSIDE, FishingSpotLocation.ISAFDAR_NORTH_EAST_INSIDE, FishingSpotLocation.ISAFDAR_NORTH_EAST_OUTSIDE, FishingSpotLocation.ISLE_OF_SOULS_EAST, FishingSpotLocation.ISLE_OF_SOULS_NORTH, FishingSpotLocation.ISLE_OF_SOULS_SOUTH_WEST, FishingSpotLocation.JATISZO, FishingSpotLocation.KASTORI, FishingSpotLocation.KHARIDIAN_DESERT_SOUTH_WEST, FishingSpotLocation.KINGSTOWN_EAST, FishingSpotLocation.LAGUNA_AURORAE_SOUTH, FishingSpotLocation.LAGUNA_AURORAE_NORTH, FishingSpotLocation.LANDS_END_EAST, FishingSpotLocation.LANDS_END_WEST, FishingSpotLocation.LLEDRITH_ISLAND, FishingSpotLocation.LUMBRIDGE_RIVER, FishingSpotLocation.LUMBRIDGE_SWAMP_CAVE_EAST, FishingSpotLocation.LUMBRIDGE_SWAMP_CAVE_WEST, FishingSpotLocation.LUMBRIDGE_SWAMP_SOUTH_EAST, FishingSpotLocation.MARIM, FishingSpotLocation.MISTROCK, FishingSpotLocation.MOLCH_ISLAND, FishingSpotLocation.MORTTON, FishingSpotLocation.MORT_MYRE_SWAMP_NORTH, FishingSpotLocation.MORT_MYRE_SWAMP_WEST, FishingSpotLocation.MOR_UL_REK, FishingSpotLocation.MOUNT_QUIDAMORTEM, FishingSpotLocation.MUDSKIPPER_POINT, FishingSpotLocation.MUDSKIPPER_SOUND, FishingSpotLocation.MUSA_POINT, FishingSpotLocation.MYTHS_GUILD_NORTH, FishingSpotLocation.OBSERVATORY_EAST, FishingSpotLocation.ONYX_CREST, FishingSpotLocation.OTTOS_GROTTO, FishingSpotLocation.PANDEMONIUM, FishingSpotLocation.PISCATORIS, FishingSpotLocation.PORT_PISCARILIUS_EAST, FishingSpotLocation.PORT_PISCARILIUS_WEST, FishingSpotLocation.PRIFDDINAS_INSIDE_EAST, FishingSpotLocation.PRIFDDINAS_INSIDE_NORTH, FishingSpotLocation.PRIFDDINAS_OUTSIDE_EAST, FishingSpotLocation.PRIFDDINAS_OUTSIDE_NORTH, FishingSpotLocation.RELLEKKA_CENTER, FishingSpotLocation.RELLEKKA_NORTH_EAST, FishingSpotLocation.RELLEKKA_WEST, FishingSpotLocation.RIMMINGTON_STRAIT, FishingSpotLocation.RIVER_ARDOUGNE, FishingSpotLocation.RIVER_ORTUS, FishingSpotLocation.SAND_CRAB_PENINSULA_NORTH, FishingSpotLocation.SAND_CRAB_PENINSULA_SOUTH, FishingSpotLocation.SAND_CRAB_PENINSULA_WEST, FishingSpotLocation.SEERS_VILLAGE, FishingSpotLocation.SHIMMERING_ATOLL_NORTH, FishingSpotLocation.SHIMMERING_ATOLL_EAST, FishingSpotLocation.SHIPWRECK_COVE_NORTH, FishingSpotLocation.SHIPWRECK_COVE_SOUTH, FishingSpotLocation.SHILO_VILLAGE, FishingSpotLocation.TAL_TEKLAN_WEST, FishingSpotLocation.TAL_TEKLAN_EAST, FishingSpotLocation.TAVERLEY_DUNGEON, FishingSpotLocation.TEMPOROSS, FishingSpotLocation.TOWER_OF_ASCENSION, FishingSpotLocation.TREE_GNOME_STRONGHOLD, FishingSpotLocation.TUTORIAL_ISLAND, FishingSpotLocation.VATRACHOS_ISLAND, FishingSpotLocation.WATSON_HOUSE_SOUTH, FishingSpotLocation.WILDERNESS_BANDIT_CAMP, FishingSpotLocation.WILDERNESS_DARK_CRABS, FishingSpotLocation.WILDERNESS_LAVA_MAZE, FishingSpotLocation.WILDERNESS_RESOURCE_AREA, FishingSpotLocation.WINTUMBER_ISLAND, FishingSpotLocation.WYRMSCRAIG, FishingSpotLocation.WYRMSCRAIG_CAVERN, FishingSpotLocation.ZUL_ANDRA]; }

  locations;
  tooltip;

  getLocations() {
    return this.locations;
  }

  setLocations(v) {
    this.locations = v;
  }

  getTooltip() {
    return this.tooltip;
  }

  setTooltip(v) {
    this.tooltip = v;
  }

  static __ctorParams = {
    2: [{ type: "FishingSpot", ctor: () => FishingSpot }, { type: "WorldPoint", ctor: () => WorldPoint }],
    2: [{ type: "FishingSpot", ctor: () => FishingSpot }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof FishingSpot && __args[1] instanceof WorldPoint) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof FishingSpot && __args[1] instanceof WorldPoint) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(fishingSpot, locations) {
    (this.tooltip = fishingSpot.getWorldMapTooltip());
    (this.locations = locations);
  }

  __ctor1(fishingSpot, locations) {
    (this.tooltip = Arrays.stream(fishingSpot).map(__mref(FishingSpot, "getWorldMapTooltip")).collect(Collectors.joining(" / ")));
    (this.locations = locations);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingSpotLocation.__clinitDone) return;
    FishingSpotLocation.__clinitDone = true;
  }

}

