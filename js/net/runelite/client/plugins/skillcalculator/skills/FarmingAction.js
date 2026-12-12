import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FarmingAction {
  static POTATOES = Object.assign(new FarmingAction(), { __enumName: "POTATOES" });
  static WINTER_SQIRK = Object.assign(new FarmingAction(), { __enumName: "WINTER_SQIRK" });
  static DOCK_LEAF = Object.assign(new FarmingAction(), { __enumName: "DOCK_LEAF" });
  static FERN_BIG_PLANT = Object.assign(new FarmingAction(), { __enumName: "FERN_BIG_PLANT" });
  static PLANT = Object.assign(new FarmingAction(), { __enumName: "PLANT" });
  static SHORT_PLANT = Object.assign(new FarmingAction(), { __enumName: "SHORT_PLANT" });
  static SPRING_SQIRK = Object.assign(new FarmingAction(), { __enumName: "SPRING_SQIRK" });
  static AUTUMN_SQIRK = Object.assign(new FarmingAction(), { __enumName: "AUTUMN_SQIRK" });
  static SUMMER_SQIRK = Object.assign(new FarmingAction(), { __enumName: "SUMMER_SQIRK" });
  static BUSH = Object.assign(new FarmingAction(), { __enumName: "BUSH" });
  static LARGE_LEAF_BUSH = Object.assign(new FarmingAction(), { __enumName: "LARGE_LEAF_BUSH" });
  static SMALL_FERN = Object.assign(new FarmingAction(), { __enumName: "SMALL_FERN" });
  static THISTLE = Object.assign(new FarmingAction(), { __enumName: "THISTLE" });
  static FERN_SMALL_PLANT = Object.assign(new FarmingAction(), { __enumName: "FERN_SMALL_PLANT" });
  static HUGE_PLANT = Object.assign(new FarmingAction(), { __enumName: "HUGE_PLANT" });
  static REEDS = Object.assign(new FarmingAction(), { __enumName: "REEDS" });
  static TALL_PLANT = Object.assign(new FarmingAction(), { __enumName: "TALL_PLANT" });
  static ONIONS = Object.assign(new FarmingAction(), { __enumName: "ONIONS" });
  static CABBAGES = Object.assign(new FarmingAction(), { __enumName: "CABBAGES" });
  static GUAM_LEAF = Object.assign(new FarmingAction(), { __enumName: "GUAM_LEAF" });
  static TOMATOES = Object.assign(new FarmingAction(), { __enumName: "TOMATOES" });
  static MARRENTILL = Object.assign(new FarmingAction(), { __enumName: "MARRENTILL" });
  static OAK_TREE = Object.assign(new FarmingAction(), { __enumName: "OAK_TREE" });
  static FLAX = Object.assign(new FarmingAction(), { __enumName: "FLAX" });
  static TARROMIN = Object.assign(new FarmingAction(), { __enumName: "TARROMIN" });
  static SWEETCORN = Object.assign(new FarmingAction(), { __enumName: "SWEETCORN" });
  static GIANT_SEAWEED = Object.assign(new FarmingAction(), { __enumName: "GIANT_SEAWEED" });
  static HARRALANDER = Object.assign(new FarmingAction(), { __enumName: "HARRALANDER" });
  static LIMPWURT_PLANT = Object.assign(new FarmingAction(), { __enumName: "LIMPWURT_PLANT" });
  static APPLE_TREE = Object.assign(new FarmingAction(), { __enumName: "APPLE_TREE" });
  static ELKHRON_CORAL = Object.assign(new FarmingAction(), { __enumName: "ELKHRON_CORAL" });
  static GOUTWEED = Object.assign(new FarmingAction(), { __enumName: "GOUTWEED" });
  static WILLOW_TREE = Object.assign(new FarmingAction(), { __enumName: "WILLOW_TREE" });
  static STRAWBERRIES = Object.assign(new FarmingAction(), { __enumName: "STRAWBERRIES" });
  static RANARR_WEED = Object.assign(new FarmingAction(), { __enumName: "RANARR_WEED" });
  static BANANA_TREE = Object.assign(new FarmingAction(), { __enumName: "BANANA_TREE" });
  static TEAK_TREE = Object.assign(new FarmingAction(), { __enumName: "TEAK_TREE" });
  static HEMP = Object.assign(new FarmingAction(), { __enumName: "HEMP" });
  static TOADFLAX = Object.assign(new FarmingAction(), { __enumName: "TOADFLAX" });
  static ORANGE_TREE = Object.assign(new FarmingAction(), { __enumName: "ORANGE_TREE" });
  static CURRY_TREE = Object.assign(new FarmingAction(), { __enumName: "CURRY_TREE" });
  static IRIT_LEAF = Object.assign(new FarmingAction(), { __enumName: "IRIT_LEAF" });
  static MAPLE_TREE = Object.assign(new FarmingAction(), { __enumName: "MAPLE_TREE" });
  static WATERMELONS = Object.assign(new FarmingAction(), { __enumName: "WATERMELONS" });
  static AVANTOE = Object.assign(new FarmingAction(), { __enumName: "AVANTOE" });
  static PINEAPPLE_PLANT = Object.assign(new FarmingAction(), { __enumName: "PINEAPPLE_PLANT" });
  static PILLAR_CORAL = Object.assign(new FarmingAction(), { __enumName: "PILLAR_CORAL" });
  static MAHOGANY_TREE = Object.assign(new FarmingAction(), { __enumName: "MAHOGANY_TREE" });
  static KWUARM = Object.assign(new FarmingAction(), { __enumName: "KWUARM" });
  static PAPAYA_TREE = Object.assign(new FarmingAction(), { __enumName: "PAPAYA_TREE" });
  static WHITE_LILY = Object.assign(new FarmingAction(), { __enumName: "WHITE_LILY" });
  static YEW_TREE = Object.assign(new FarmingAction(), { __enumName: "YEW_TREE" });
  static SNAPE_GRASS = Object.assign(new FarmingAction(), { __enumName: "SNAPE_GRASS" });
  static SNAPDRAGON = Object.assign(new FarmingAction(), { __enumName: "SNAPDRAGON" });
  static HUASCA = Object.assign(new FarmingAction(), { __enumName: "HUASCA" });
  static HESPORI = Object.assign(new FarmingAction(), { __enumName: "HESPORI" });
  static CAMPHOR_TREE = Object.assign(new FarmingAction(), { __enumName: "CAMPHOR_TREE" });
  static CADANTINE = Object.assign(new FarmingAction(), { __enumName: "CADANTINE" });
  static PALM_TREE = Object.assign(new FarmingAction(), { __enumName: "PALM_TREE" });
  static COTTON_BOLL = Object.assign(new FarmingAction(), { __enumName: "COTTON_BOLL" });
  static CALQUAT_TREE = Object.assign(new FarmingAction(), { __enumName: "CALQUAT_TREE" });
  static LANTADYME = Object.assign(new FarmingAction(), { __enumName: "LANTADYME" });
  static CRYSTAL_TREE = Object.assign(new FarmingAction(), { __enumName: "CRYSTAL_TREE" });
  static MAGIC_TREE = Object.assign(new FarmingAction(), { __enumName: "MAGIC_TREE" });
  static UMBRAL_CORAL = Object.assign(new FarmingAction(), { __enumName: "UMBRAL_CORAL" });
  static DWARF_WEED = Object.assign(new FarmingAction(), { __enumName: "DWARF_WEED" });
  static IRONWOOD_TREE = Object.assign(new FarmingAction(), { __enumName: "IRONWOOD_TREE" });
  static DRAGONFRUIT_TREE = Object.assign(new FarmingAction(), { __enumName: "DRAGONFRUIT_TREE" });
  static SPIRIT_TREE = Object.assign(new FarmingAction(), { __enumName: "SPIRIT_TREE" });
  static TORSTOL = Object.assign(new FarmingAction(), { __enumName: "TORSTOL" });
  static CELASTRUS_TREE = Object.assign(new FarmingAction(), { __enumName: "CELASTRUS_TREE" });
  static REDWOOD_TREE = Object.assign(new FarmingAction(), { __enumName: "REDWOOD_TREE" });
  static ROSEWOOD_TREE = Object.assign(new FarmingAction(), { __enumName: "ROSEWOOD_TREE" });
  name() { return this.__enumName; }
  static values() { return [FarmingAction.POTATOES, FarmingAction.WINTER_SQIRK, FarmingAction.DOCK_LEAF, FarmingAction.FERN_BIG_PLANT, FarmingAction.PLANT, FarmingAction.SHORT_PLANT, FarmingAction.SPRING_SQIRK, FarmingAction.AUTUMN_SQIRK, FarmingAction.SUMMER_SQIRK, FarmingAction.BUSH, FarmingAction.LARGE_LEAF_BUSH, FarmingAction.SMALL_FERN, FarmingAction.THISTLE, FarmingAction.FERN_SMALL_PLANT, FarmingAction.HUGE_PLANT, FarmingAction.REEDS, FarmingAction.TALL_PLANT, FarmingAction.ONIONS, FarmingAction.CABBAGES, FarmingAction.GUAM_LEAF, FarmingAction.TOMATOES, FarmingAction.MARRENTILL, FarmingAction.OAK_TREE, FarmingAction.FLAX, FarmingAction.TARROMIN, FarmingAction.SWEETCORN, FarmingAction.GIANT_SEAWEED, FarmingAction.HARRALANDER, FarmingAction.LIMPWURT_PLANT, FarmingAction.APPLE_TREE, FarmingAction.ELKHRON_CORAL, FarmingAction.GOUTWEED, FarmingAction.WILLOW_TREE, FarmingAction.STRAWBERRIES, FarmingAction.RANARR_WEED, FarmingAction.BANANA_TREE, FarmingAction.TEAK_TREE, FarmingAction.HEMP, FarmingAction.TOADFLAX, FarmingAction.ORANGE_TREE, FarmingAction.CURRY_TREE, FarmingAction.IRIT_LEAF, FarmingAction.MAPLE_TREE, FarmingAction.WATERMELONS, FarmingAction.AVANTOE, FarmingAction.PINEAPPLE_PLANT, FarmingAction.PILLAR_CORAL, FarmingAction.MAHOGANY_TREE, FarmingAction.KWUARM, FarmingAction.PAPAYA_TREE, FarmingAction.WHITE_LILY, FarmingAction.YEW_TREE, FarmingAction.SNAPE_GRASS, FarmingAction.SNAPDRAGON, FarmingAction.HUASCA, FarmingAction.HESPORI, FarmingAction.CAMPHOR_TREE, FarmingAction.CADANTINE, FarmingAction.PALM_TREE, FarmingAction.COTTON_BOLL, FarmingAction.CALQUAT_TREE, FarmingAction.LANTADYME, FarmingAction.CRYSTAL_TREE, FarmingAction.MAGIC_TREE, FarmingAction.UMBRAL_CORAL, FarmingAction.DWARF_WEED, FarmingAction.IRONWOOD_TREE, FarmingAction.DRAGONFRUIT_TREE, FarmingAction.SPIRIT_TREE, FarmingAction.TORSTOL, FarmingAction.CELASTRUS_TREE, FarmingAction.REDWOOD_TREE, FarmingAction.ROSEWOOD_TREE]; }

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
    if (FarmingAction.__clinitDone) return;
    FarmingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

