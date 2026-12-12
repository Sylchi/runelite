import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ConstructionAction {
  static PLANK = Object.assign(new ConstructionAction(), { __enumName: "PLANK" });
  static DOCK_LEAF = Object.assign(new ConstructionAction(), { __enumName: "DOCK_LEAF" });
  static FERN_BIG_PLANT = Object.assign(new ConstructionAction(), { __enumName: "FERN_BIG_PLANT" });
  static PLANT = Object.assign(new ConstructionAction(), { __enumName: "PLANT" });
  static SHORT_PLANT = Object.assign(new ConstructionAction(), { __enumName: "SHORT_PLANT" });
  static REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "REPAIR_KIT" });
  static CRUDE_WOODEN_CHAIR = Object.assign(new ConstructionAction(), { __enumName: "CRUDE_WOODEN_CHAIR" });
  static WOODEN_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_HULL_PARTS" });
  static EXIT_PORTAL = Object.assign(new ConstructionAction(), { __enumName: "EXIT_PORTAL" });
  static BROWN_RUG = Object.assign(new ConstructionAction(), { __enumName: "BROWN_RUG" });
  static TORN_CURTAINS = Object.assign(new ConstructionAction(), { __enumName: "TORN_CURTAINS" });
  static CLAY_FIREPLACE = Object.assign(new ConstructionAction(), { __enumName: "CLAY_FIREPLACE" });
  static WOODEN_BOOKCASE = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_BOOKCASE" });
  static CAT_BLANKET = Object.assign(new ConstructionAction(), { __enumName: "CAT_BLANKET" });
  static TREE = Object.assign(new ConstructionAction(), { __enumName: "TREE" });
  static FIREPIT = Object.assign(new ConstructionAction(), { __enumName: "FIREPIT" });
  static DECORATIVE_ROCK = Object.assign(new ConstructionAction(), { __enumName: "DECORATIVE_ROCK" });
  static BUSH = Object.assign(new ConstructionAction(), { __enumName: "BUSH" });
  static LARGE_LEAF_BUSH = Object.assign(new ConstructionAction(), { __enumName: "LARGE_LEAF_BUSH" });
  static SMALL_FERN = Object.assign(new ConstructionAction(), { __enumName: "SMALL_FERN" });
  static THISTLE = Object.assign(new ConstructionAction(), { __enumName: "THISTLE" });
  static WOODEN_SHELVES_1 = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_SHELVES_1" });
  static BEER_BARREL = Object.assign(new ConstructionAction(), { __enumName: "BEER_BARREL" });
  static PUMP_AND_DRAIN = Object.assign(new ConstructionAction(), { __enumName: "PUMP_AND_DRAIN" });
  static WOODEN_CHAIR = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_CHAIR" });
  static OAK_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "OAK_HULL_PARTS" });
  static WOODEN_LARDER = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_LARDER" });
  static NICE_TREE = Object.assign(new ConstructionAction(), { __enumName: "NICE_TREE" });
  static POND = Object.assign(new ConstructionAction(), { __enumName: "POND" });
  static WOODEN_BENCH = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_BENCH" });
  static WOOD_DINING_TABLE = Object.assign(new ConstructionAction(), { __enumName: "WOOD_DINING_TABLE" });
  static FIREPIT_WITH_HOOK = Object.assign(new ConstructionAction(), { __enumName: "FIREPIT_WITH_HOOK" });
  static WOOD_TABLE = Object.assign(new ConstructionAction(), { __enumName: "WOOD_TABLE" });
  static CIDER_BARREL = Object.assign(new ConstructionAction(), { __enumName: "CIDER_BARREL" });
  static FERN_SMALL_PLANT = Object.assign(new ConstructionAction(), { __enumName: "FERN_SMALL_PLANT" });
  static HUGE_PLANT = Object.assign(new ConstructionAction(), { __enumName: "HUGE_PLANT" });
  static REEDS = Object.assign(new ConstructionAction(), { __enumName: "REEDS" });
  static TALL_PLANT = Object.assign(new ConstructionAction(), { __enumName: "TALL_PLANT" });
  static WOODEN_SHELVES_2 = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_SHELVES_2" });
  static RUG = Object.assign(new ConstructionAction(), { __enumName: "RUG" });
  static ROCKING_CHAIR = Object.assign(new ConstructionAction(), { __enumName: "ROCKING_CHAIR" });
  static OAK_PLANK = Object.assign(new ConstructionAction(), { __enumName: "OAK_PLANK" });
  static OAK_TREE = Object.assign(new ConstructionAction(), { __enumName: "OAK_TREE" });
  static IMP_STATUE = Object.assign(new ConstructionAction(), { __enumName: "IMP_STATUE" });
  static OAK_DECORATION = Object.assign(new ConstructionAction(), { __enumName: "OAK_DECORATION" });
  static FIREPIT_WITH_POT = Object.assign(new ConstructionAction(), { __enumName: "FIREPIT_WITH_POT" });
  static ASGARNIAN_ALE = Object.assign(new ConstructionAction(), { __enumName: "ASGARNIAN_ALE" });
  static CURTAINS = Object.assign(new ConstructionAction(), { __enumName: "CURTAINS" });
  static CAT_BASKET = Object.assign(new ConstructionAction(), { __enumName: "CAT_BASKET" });
  static OAK_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "OAK_REPAIR_KIT" });
  static OAK_CHAIR = Object.assign(new ConstructionAction(), { __enumName: "OAK_CHAIR" });
  static SHOE_BOX = Object.assign(new ConstructionAction(), { __enumName: "SHOE_BOX" });
  static WOODEN_BED = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_BED" });
  static SHAVING_STAND = Object.assign(new ConstructionAction(), { __enumName: "SHAVING_STAND" });
  static OAK_BENCH = Object.assign(new ConstructionAction(), { __enumName: "OAK_BENCH" });
  static OAK_DINING_TABLE = Object.assign(new ConstructionAction(), { __enumName: "OAK_DINING_TABLE" });
  static WOODEN_SHELVES_3 = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_SHELVES_3" });
  static TEAK_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "TEAK_HULL_PARTS" });
  static SMALL_OVEN = Object.assign(new ConstructionAction(), { __enumName: "SMALL_OVEN" });
  static OAK_CLOCK = Object.assign(new ConstructionAction(), { __enumName: "OAK_CLOCK" });
  static ROPE_BELL_PULL = Object.assign(new ConstructionAction(), { __enumName: "ROPE_BELL_PULL" });
  static OAK_ARMCHAIR = Object.assign(new ConstructionAction(), { __enumName: "OAK_ARMCHAIR" });
  static GREENMANS_ALE = Object.assign(new ConstructionAction(), { __enumName: "GREENMANS_ALE" });
  static OAK_DRAWERS = Object.assign(new ConstructionAction(), { __enumName: "OAK_DRAWERS" });
  static PUMP_AND_TUB = Object.assign(new ConstructionAction(), { __enumName: "PUMP_AND_TUB" });
  static DEADMAN_RUG = Object.assign(new ConstructionAction(), { __enumName: "DEADMAN_RUG" });
  static OAK_SHAVING_STAND = Object.assign(new ConstructionAction(), { __enumName: "OAK_SHAVING_STAND" });
  static LARGE_OVEN = Object.assign(new ConstructionAction(), { __enumName: "LARGE_OVEN" });
  static OAK_BOOKCASE = Object.assign(new ConstructionAction(), { __enumName: "OAK_BOOKCASE" });
  static WILLOW_TREE = Object.assign(new ConstructionAction(), { __enumName: "WILLOW_TREE" });
  static TEAK_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "TEAK_REPAIR_KIT" });
  static OAK_BED = Object.assign(new ConstructionAction(), { __enumName: "OAK_BED" });
  static LONG_BONE = Object.assign(new ConstructionAction(), { __enumName: "LONG_BONE" });
  static CURVED_BONE = Object.assign(new ConstructionAction(), { __enumName: "CURVED_BONE" });
  static CARVED_OAK_BENCH = Object.assign(new ConstructionAction(), { __enumName: "CARVED_OAK_BENCH" });
  static CARVED_OAK_TABLE = Object.assign(new ConstructionAction(), { __enumName: "CARVED_OAK_TABLE" });
  static OAK_KITCHEN_TABLE = Object.assign(new ConstructionAction(), { __enumName: "OAK_KITCHEN_TABLE" });
  static BOXING_RING = Object.assign(new ConstructionAction(), { __enumName: "BOXING_RING" });
  static STONE_FIREPLACE = Object.assign(new ConstructionAction(), { __enumName: "STONE_FIREPLACE" });
  static CUSHIONED_BASKET = Object.assign(new ConstructionAction(), { __enumName: "CUSHIONED_BASKET" });
  static OAK_LARDER = Object.assign(new ConstructionAction(), { __enumName: "OAK_LARDER" });
  static GLOVE_RACK = Object.assign(new ConstructionAction(), { __enumName: "GLOVE_RACK" });
  static STEEL_RANGE = Object.assign(new ConstructionAction(), { __enumName: "STEEL_RANGE" });
  static OAK_SHELVES_1 = Object.assign(new ConstructionAction(), { __enumName: "OAK_SHELVES_1" });
  static LARGE_OAK_BED = Object.assign(new ConstructionAction(), { __enumName: "LARGE_OAK_BED" });
  static TEAK_PLANK = Object.assign(new ConstructionAction(), { __enumName: "TEAK_PLANK" });
  static TEAK_ARMCHAIR = Object.assign(new ConstructionAction(), { __enumName: "TEAK_ARMCHAIR" });
  static TEAK_DECORATION = Object.assign(new ConstructionAction(), { __enumName: "TEAK_DECORATION" });
  static DRAGON_BITTER = Object.assign(new ConstructionAction(), { __enumName: "DRAGON_BITTER" });
  static BELL_PULL = Object.assign(new ConstructionAction(), { __enumName: "BELL_PULL" });
  static OAK_DRESSER = Object.assign(new ConstructionAction(), { __enumName: "OAK_DRESSER" });
  static TEAK_BENCH = Object.assign(new ConstructionAction(), { __enumName: "TEAK_BENCH" });
  static TEAK_TABLE = Object.assign(new ConstructionAction(), { __enumName: "TEAK_TABLE" });
  static OAK_WARDROBE = Object.assign(new ConstructionAction(), { __enumName: "OAK_WARDROBE" });
  static OAK_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "OAK_LECTERN" });
  static MAHOGANY_PLANK = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_PLANK" });
  static TEAK_BED = Object.assign(new ConstructionAction(), { __enumName: "TEAK_BED" });
  static OPULENT_CURTAINS = Object.assign(new ConstructionAction(), { __enumName: "OPULENT_CURTAINS" });
  static MAHOGANY_BOOKCASE = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_BOOKCASE" });
  static GLOBE = Object.assign(new ConstructionAction(), { __enumName: "GLOBE" });
  static MAHOGANY_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_HULL_PARTS" });
  static FENCING_RING = Object.assign(new ConstructionAction(), { __enumName: "FENCING_RING" });
  static FANCY_RANGE = Object.assign(new ConstructionAction(), { __enumName: "FANCY_RANGE" });
  static CRYSTAL_BALL = Object.assign(new ConstructionAction(), { __enumName: "CRYSTAL_BALL" });
  static ALCHEMICAL_CHART = Object.assign(new ConstructionAction(), { __enumName: "ALCHEMICAL_CHART" });
  static TEAK_LARDER = Object.assign(new ConstructionAction(), { __enumName: "TEAK_LARDER" });
  static WOODEN_TELESCOPE = Object.assign(new ConstructionAction(), { __enumName: "WOODEN_TELESCOPE" });
  static WEAPONS_RACK = Object.assign(new ConstructionAction(), { __enumName: "WEAPONS_RACK" });
  static CARVED_TEAK_BENCH = Object.assign(new ConstructionAction(), { __enumName: "CARVED_TEAK_BENCH" });
  static MAPLE_TREE = Object.assign(new ConstructionAction(), { __enumName: "MAPLE_TREE" });
  static OAK_SHELVES_2 = Object.assign(new ConstructionAction(), { __enumName: "OAK_SHELVES_2" });
  static LARGE_TEAK_BED = Object.assign(new ConstructionAction(), { __enumName: "LARGE_TEAK_BED" });
  static CARVED_TEAK_TABLE = Object.assign(new ConstructionAction(), { __enumName: "CARVED_TEAK_TABLE" });
  static TEAK_DRESSER = Object.assign(new ConstructionAction(), { __enumName: "TEAK_DRESSER" });
  static DEMON_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "DEMON_LECTERN" });
  static EAGLE_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "EAGLE_LECTERN" });
  static MAHOGANY_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_REPAIR_KIT" });
  static SINK = Object.assign(new ConstructionAction(), { __enumName: "SINK" });
  static MOUNTED_MYTHICAL_CAPE = Object.assign(new ConstructionAction(), { __enumName: "MOUNTED_MYTHICAL_CAPE" });
  static GOLD_SINK = Object.assign(new ConstructionAction(), { __enumName: "GOLD_SINK" });
  static CHEFS_DELIGHT = Object.assign(new ConstructionAction(), { __enumName: "CHEFS_DELIGHT" });
  static TELEPORT_FOCUS = Object.assign(new ConstructionAction(), { __enumName: "TELEPORT_FOCUS" });
  static ORNAMENTAL_GLOBE = Object.assign(new ConstructionAction(), { __enumName: "ORNAMENTAL_GLOBE" });
  static TEAK_PORTAL = Object.assign(new ConstructionAction(), { __enumName: "TEAK_PORTAL" });
  static MAHOGANY_ARMCHAIR = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_ARMCHAIR" });
  static TEAK_DRAWERS = Object.assign(new ConstructionAction(), { __enumName: "TEAK_DRAWERS" });
  static COMBAT_RING = Object.assign(new ConstructionAction(), { __enumName: "COMBAT_RING" });
  static TEAK_KITCHEN_TABLE = Object.assign(new ConstructionAction(), { __enumName: "TEAK_KITCHEN_TABLE" });
  static MAHOGANY_BENCH = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_BENCH" });
  static MAHOGANY_TABLE = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_TABLE" });
  static CAMPHOR_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "CAMPHOR_HULL_PARTS" });
  static FOUR_POSTER_BED = Object.assign(new ConstructionAction(), { __enumName: "FOUR_POSTER_BED" });
  static EXTRA_WEAPONS_RACK = Object.assign(new ConstructionAction(), { __enumName: "EXTRA_WEAPONS_RACK" });
  static ELEMENTAL_SPHERE = Object.assign(new ConstructionAction(), { __enumName: "ELEMENTAL_SPHERE" });
  static TEAK_CLOCK = Object.assign(new ConstructionAction(), { __enumName: "TEAK_CLOCK" });
  static FANCY_TEAK_DRESSER = Object.assign(new ConstructionAction(), { __enumName: "FANCY_TEAK_DRESSER" });
  static TEAK_SHELVES_1 = Object.assign(new ConstructionAction(), { __enumName: "TEAK_SHELVES_1" });
  static GILDED_DECORATION = Object.assign(new ConstructionAction(), { __enumName: "GILDED_DECORATION" });
  static TEAK_DEMON_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "TEAK_DEMON_LECTERN" });
  static TEAK_EAGLE_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "TEAK_EAGLE_LECTERN" });
  static LIMESTONE_ATTACK_STONE = Object.assign(new ConstructionAction(), { __enumName: "LIMESTONE_ATTACK_STONE" });
  static LUNAR_GLOBE = Object.assign(new ConstructionAction(), { __enumName: "LUNAR_GLOBE" });
  static YEW_TREE = Object.assign(new ConstructionAction(), { __enumName: "YEW_TREE" });
  static SPICE_RACK = Object.assign(new ConstructionAction(), { __enumName: "SPICE_RACK" });
  static POSH_BELL_PULL = Object.assign(new ConstructionAction(), { __enumName: "POSH_BELL_PULL" });
  static GILDED_FOUR_POSTER_BED = Object.assign(new ConstructionAction(), { __enumName: "GILDED_FOUR_POSTER_BED" });
  static GILDED_BENCH = Object.assign(new ConstructionAction(), { __enumName: "GILDED_BENCH" });
  static ASTRONOMICAL_CHART = Object.assign(new ConstructionAction(), { __enumName: "ASTRONOMICAL_CHART" });
  static TEAK_WARDROBE = Object.assign(new ConstructionAction(), { __enumName: "TEAK_WARDROBE" });
  static MARBLE_FIREPLACE = Object.assign(new ConstructionAction(), { __enumName: "MARBLE_FIREPLACE" });
  static TEAK_TELESCOPE = Object.assign(new ConstructionAction(), { __enumName: "TEAK_TELESCOPE" });
  static MAHOGANY_DRESSER = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_DRESSER" });
  static OPULENT_RUG = Object.assign(new ConstructionAction(), { __enumName: "OPULENT_RUG" });
  static MAHOGANY_PORTAL = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_PORTAL" });
  static GREATER_FOCUS = Object.assign(new ConstructionAction(), { __enumName: "GREATER_FOCUS" });
  static CAMPHOR_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "CAMPHOR_REPAIR_KIT" });
  static TEAK_GARDEN_BENCH = Object.assign(new ConstructionAction(), { __enumName: "TEAK_GARDEN_BENCH" });
  static CRYSTAL_OF_POWER = Object.assign(new ConstructionAction(), { __enumName: "CRYSTAL_OF_POWER" });
  static MAHOGANY_DEMON_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_DEMON_LECTERN" });
  static MAHOGANY_EAGLE_LECTERN = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_EAGLE_LECTERN" });
  static TEAK_SHELVES_2 = Object.assign(new ConstructionAction(), { __enumName: "TEAK_SHELVES_2" });
  static CELESTIAL_GLOBE = Object.assign(new ConstructionAction(), { __enumName: "CELESTIAL_GLOBE" });
  static DUNGEON_ENTRANCE = Object.assign(new ConstructionAction(), { __enumName: "DUNGEON_ENTRANCE" });
  static RANGING_PEDESTALS = Object.assign(new ConstructionAction(), { __enumName: "RANGING_PEDESTALS" });
  static OPULENT_TABLE = Object.assign(new ConstructionAction(), { __enumName: "OPULENT_TABLE" });
  static GILDED_DRESSER = Object.assign(new ConstructionAction(), { __enumName: "GILDED_DRESSER" });
  static OAK_DOOR = Object.assign(new ConstructionAction(), { __enumName: "OAK_DOOR" });
  static MAGIC_TREE = Object.assign(new ConstructionAction(), { __enumName: "MAGIC_TREE" });
  static MAHOGANY_WARDROBE = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_WARDROBE" });
  static IRONWOOD_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "IRONWOOD_HULL_PARTS" });
  static GNOME_BENCH = Object.assign(new ConstructionAction(), { __enumName: "GNOME_BENCH" });
  static ARMILLARY_GLOBE = Object.assign(new ConstructionAction(), { __enumName: "ARMILLARY_GLOBE" });
  static MARBLE_WALL = Object.assign(new ConstructionAction(), { __enumName: "MARBLE_WALL" });
  static IRONWOOD_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "IRONWOOD_REPAIR_KIT" });
  static MARBLE_PORTAL = Object.assign(new ConstructionAction(), { __enumName: "MARBLE_PORTAL" });
  static SCRYING_POOL = Object.assign(new ConstructionAction(), { __enumName: "SCRYING_POOL" });
  static BALANCE_BEAM = Object.assign(new ConstructionAction(), { __enumName: "BALANCE_BEAM" });
  static INFERNAL_CHART = Object.assign(new ConstructionAction(), { __enumName: "INFERNAL_CHART" });
  static MAHOGANY_TELESCOPE = Object.assign(new ConstructionAction(), { __enumName: "MAHOGANY_TELESCOPE" });
  static ROSEWOOD_HULL_PARTS = Object.assign(new ConstructionAction(), { __enumName: "ROSEWOOD_HULL_PARTS" });
  static GILDED_CLOCK = Object.assign(new ConstructionAction(), { __enumName: "GILDED_CLOCK" });
  static SMALL_ORRERY = Object.assign(new ConstructionAction(), { __enumName: "SMALL_ORRERY" });
  static GILDED_WARDROBE = Object.assign(new ConstructionAction(), { __enumName: "GILDED_WARDROBE" });
  static ROSEWOOD_REPAIR_KIT = Object.assign(new ConstructionAction(), { __enumName: "ROSEWOOD_REPAIR_KIT" });
  static LARGE_ORRERY = Object.assign(new ConstructionAction(), { __enumName: "LARGE_ORRERY" });
  static CRYSTAL_THRONE = Object.assign(new ConstructionAction(), { __enumName: "CRYSTAL_THRONE" });
  static DEMONIC_THRONE = Object.assign(new ConstructionAction(), { __enumName: "DEMONIC_THRONE" });
  name() { return this.__enumName; }
  static values() { return [ConstructionAction.PLANK, ConstructionAction.DOCK_LEAF, ConstructionAction.FERN_BIG_PLANT, ConstructionAction.PLANT, ConstructionAction.SHORT_PLANT, ConstructionAction.REPAIR_KIT, ConstructionAction.CRUDE_WOODEN_CHAIR, ConstructionAction.WOODEN_HULL_PARTS, ConstructionAction.EXIT_PORTAL, ConstructionAction.BROWN_RUG, ConstructionAction.TORN_CURTAINS, ConstructionAction.CLAY_FIREPLACE, ConstructionAction.WOODEN_BOOKCASE, ConstructionAction.CAT_BLANKET, ConstructionAction.TREE, ConstructionAction.FIREPIT, ConstructionAction.DECORATIVE_ROCK, ConstructionAction.BUSH, ConstructionAction.LARGE_LEAF_BUSH, ConstructionAction.SMALL_FERN, ConstructionAction.THISTLE, ConstructionAction.WOODEN_SHELVES_1, ConstructionAction.BEER_BARREL, ConstructionAction.PUMP_AND_DRAIN, ConstructionAction.WOODEN_CHAIR, ConstructionAction.OAK_HULL_PARTS, ConstructionAction.WOODEN_LARDER, ConstructionAction.NICE_TREE, ConstructionAction.POND, ConstructionAction.WOODEN_BENCH, ConstructionAction.WOOD_DINING_TABLE, ConstructionAction.FIREPIT_WITH_HOOK, ConstructionAction.WOOD_TABLE, ConstructionAction.CIDER_BARREL, ConstructionAction.FERN_SMALL_PLANT, ConstructionAction.HUGE_PLANT, ConstructionAction.REEDS, ConstructionAction.TALL_PLANT, ConstructionAction.WOODEN_SHELVES_2, ConstructionAction.RUG, ConstructionAction.ROCKING_CHAIR, ConstructionAction.OAK_PLANK, ConstructionAction.OAK_TREE, ConstructionAction.IMP_STATUE, ConstructionAction.OAK_DECORATION, ConstructionAction.FIREPIT_WITH_POT, ConstructionAction.ASGARNIAN_ALE, ConstructionAction.CURTAINS, ConstructionAction.CAT_BASKET, ConstructionAction.OAK_REPAIR_KIT, ConstructionAction.OAK_CHAIR, ConstructionAction.SHOE_BOX, ConstructionAction.WOODEN_BED, ConstructionAction.SHAVING_STAND, ConstructionAction.OAK_BENCH, ConstructionAction.OAK_DINING_TABLE, ConstructionAction.WOODEN_SHELVES_3, ConstructionAction.TEAK_HULL_PARTS, ConstructionAction.SMALL_OVEN, ConstructionAction.OAK_CLOCK, ConstructionAction.ROPE_BELL_PULL, ConstructionAction.OAK_ARMCHAIR, ConstructionAction.GREENMANS_ALE, ConstructionAction.OAK_DRAWERS, ConstructionAction.PUMP_AND_TUB, ConstructionAction.DEADMAN_RUG, ConstructionAction.OAK_SHAVING_STAND, ConstructionAction.LARGE_OVEN, ConstructionAction.OAK_BOOKCASE, ConstructionAction.WILLOW_TREE, ConstructionAction.TEAK_REPAIR_KIT, ConstructionAction.OAK_BED, ConstructionAction.LONG_BONE, ConstructionAction.CURVED_BONE, ConstructionAction.CARVED_OAK_BENCH, ConstructionAction.CARVED_OAK_TABLE, ConstructionAction.OAK_KITCHEN_TABLE, ConstructionAction.BOXING_RING, ConstructionAction.STONE_FIREPLACE, ConstructionAction.CUSHIONED_BASKET, ConstructionAction.OAK_LARDER, ConstructionAction.GLOVE_RACK, ConstructionAction.STEEL_RANGE, ConstructionAction.OAK_SHELVES_1, ConstructionAction.LARGE_OAK_BED, ConstructionAction.TEAK_PLANK, ConstructionAction.TEAK_ARMCHAIR, ConstructionAction.TEAK_DECORATION, ConstructionAction.DRAGON_BITTER, ConstructionAction.BELL_PULL, ConstructionAction.OAK_DRESSER, ConstructionAction.TEAK_BENCH, ConstructionAction.TEAK_TABLE, ConstructionAction.OAK_WARDROBE, ConstructionAction.OAK_LECTERN, ConstructionAction.MAHOGANY_PLANK, ConstructionAction.TEAK_BED, ConstructionAction.OPULENT_CURTAINS, ConstructionAction.MAHOGANY_BOOKCASE, ConstructionAction.GLOBE, ConstructionAction.MAHOGANY_HULL_PARTS, ConstructionAction.FENCING_RING, ConstructionAction.FANCY_RANGE, ConstructionAction.CRYSTAL_BALL, ConstructionAction.ALCHEMICAL_CHART, ConstructionAction.TEAK_LARDER, ConstructionAction.WOODEN_TELESCOPE, ConstructionAction.WEAPONS_RACK, ConstructionAction.CARVED_TEAK_BENCH, ConstructionAction.MAPLE_TREE, ConstructionAction.OAK_SHELVES_2, ConstructionAction.LARGE_TEAK_BED, ConstructionAction.CARVED_TEAK_TABLE, ConstructionAction.TEAK_DRESSER, ConstructionAction.DEMON_LECTERN, ConstructionAction.EAGLE_LECTERN, ConstructionAction.MAHOGANY_REPAIR_KIT, ConstructionAction.SINK, ConstructionAction.MOUNTED_MYTHICAL_CAPE, ConstructionAction.GOLD_SINK, ConstructionAction.CHEFS_DELIGHT, ConstructionAction.TELEPORT_FOCUS, ConstructionAction.ORNAMENTAL_GLOBE, ConstructionAction.TEAK_PORTAL, ConstructionAction.MAHOGANY_ARMCHAIR, ConstructionAction.TEAK_DRAWERS, ConstructionAction.COMBAT_RING, ConstructionAction.TEAK_KITCHEN_TABLE, ConstructionAction.MAHOGANY_BENCH, ConstructionAction.MAHOGANY_TABLE, ConstructionAction.CAMPHOR_HULL_PARTS, ConstructionAction.FOUR_POSTER_BED, ConstructionAction.EXTRA_WEAPONS_RACK, ConstructionAction.ELEMENTAL_SPHERE, ConstructionAction.TEAK_CLOCK, ConstructionAction.FANCY_TEAK_DRESSER, ConstructionAction.TEAK_SHELVES_1, ConstructionAction.GILDED_DECORATION, ConstructionAction.TEAK_DEMON_LECTERN, ConstructionAction.TEAK_EAGLE_LECTERN, ConstructionAction.LIMESTONE_ATTACK_STONE, ConstructionAction.LUNAR_GLOBE, ConstructionAction.YEW_TREE, ConstructionAction.SPICE_RACK, ConstructionAction.POSH_BELL_PULL, ConstructionAction.GILDED_FOUR_POSTER_BED, ConstructionAction.GILDED_BENCH, ConstructionAction.ASTRONOMICAL_CHART, ConstructionAction.TEAK_WARDROBE, ConstructionAction.MARBLE_FIREPLACE, ConstructionAction.TEAK_TELESCOPE, ConstructionAction.MAHOGANY_DRESSER, ConstructionAction.OPULENT_RUG, ConstructionAction.MAHOGANY_PORTAL, ConstructionAction.GREATER_FOCUS, ConstructionAction.CAMPHOR_REPAIR_KIT, ConstructionAction.TEAK_GARDEN_BENCH, ConstructionAction.CRYSTAL_OF_POWER, ConstructionAction.MAHOGANY_DEMON_LECTERN, ConstructionAction.MAHOGANY_EAGLE_LECTERN, ConstructionAction.TEAK_SHELVES_2, ConstructionAction.CELESTIAL_GLOBE, ConstructionAction.DUNGEON_ENTRANCE, ConstructionAction.RANGING_PEDESTALS, ConstructionAction.OPULENT_TABLE, ConstructionAction.GILDED_DRESSER, ConstructionAction.OAK_DOOR, ConstructionAction.MAGIC_TREE, ConstructionAction.MAHOGANY_WARDROBE, ConstructionAction.IRONWOOD_HULL_PARTS, ConstructionAction.GNOME_BENCH, ConstructionAction.ARMILLARY_GLOBE, ConstructionAction.MARBLE_WALL, ConstructionAction.IRONWOOD_REPAIR_KIT, ConstructionAction.MARBLE_PORTAL, ConstructionAction.SCRYING_POOL, ConstructionAction.BALANCE_BEAM, ConstructionAction.INFERNAL_CHART, ConstructionAction.MAHOGANY_TELESCOPE, ConstructionAction.ROSEWOOD_HULL_PARTS, ConstructionAction.GILDED_CLOCK, ConstructionAction.SMALL_ORRERY, ConstructionAction.GILDED_WARDROBE, ConstructionAction.ROSEWOOD_REPAIR_KIT, ConstructionAction.LARGE_ORRERY, ConstructionAction.CRYSTAL_THRONE, ConstructionAction.DEMONIC_THRONE]; }

  name;
  level = 0;
  xp;
  icon = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXp() {
    return this.xp;
  }

  setXp(v) {
    this.xp = v;
  }

  getIcon() {
    return this.icon;
  }

  setIcon(v) {
    this.icon = v;
  }

  constructor(a0, a1, a2, a3) {
    this.name = a0;
    this.level = a1;
    this.xp = a2;
    this.icon = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConstructionAction.__clinitDone) return;
    ConstructionAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

