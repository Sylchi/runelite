import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class FletchingAction {
  static ARROW_SHAFT = Object.assign(new FletchingAction(), { __enumName: "ARROW_SHAFT" });
  static HEADLESS_ARROW = Object.assign(new FletchingAction(), { __enumName: "HEADLESS_ARROW" });
  static BRONZE_ARROW = Object.assign(new FletchingAction(), { __enumName: "BRONZE_ARROW" });
  static BRONZE_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "BRONZE_JAVELIN" });
  static OGRE_ARROW = Object.assign(new FletchingAction(), { __enumName: "OGRE_ARROW" });
  static SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "SHORTBOW" });
  static SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "SHORTBOW_U" });
  static BRONZE_BOLTS = Object.assign(new FletchingAction(), { __enumName: "BRONZE_BOLTS" });
  static BRONZE_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "BRONZE_CROSSBOW" });
  static WOODEN_STOCK = Object.assign(new FletchingAction(), { __enumName: "WOODEN_STOCK" });
  static BRONZE_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "BRONZE_CROSSBOW_U" });
  static BRONZE_DART = Object.assign(new FletchingAction(), { __enumName: "BRONZE_DART" });
  static LONGBOW = Object.assign(new FletchingAction(), { __enumName: "LONGBOW" });
  static LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "LONGBOW_U" });
  static OPAL_BOLTS = Object.assign(new FletchingAction(), { __enumName: "OPAL_BOLTS" });
  static IRON_ARROW = Object.assign(new FletchingAction(), { __enumName: "IRON_ARROW" });
  static IRON_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "IRON_JAVELIN" });
  static OAK_SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "OAK_SHORTBOW" });
  static OAK_SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "OAK_SHORTBOW_U" });
  static OAK_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "OAK_VALE_TOTEM" });
  static IRON_DART = Object.assign(new FletchingAction(), { __enumName: "IRON_DART" });
  static BLURITE_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "BLURITE_CROSSBOW" });
  static OAK_STOCK = Object.assign(new FletchingAction(), { __enumName: "OAK_STOCK" });
  static BLURITE_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "BLURITE_CROSSBOW_U" });
  static OAK_LONGBOW = Object.assign(new FletchingAction(), { __enumName: "OAK_LONGBOW" });
  static OAK_LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "OAK_LONGBOW_U" });
  static OAK_SHIELD = Object.assign(new FletchingAction(), { __enumName: "OAK_SHIELD" });
  static STEEL_ARROW = Object.assign(new FletchingAction(), { __enumName: "STEEL_ARROW" });
  static KEBBIT_BOLTS = Object.assign(new FletchingAction(), { __enumName: "KEBBIT_BOLTS" });
  static STEEL_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "STEEL_JAVELIN" });
  static WILLOW_SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "WILLOW_SHORTBOW" });
  static WILLOW_SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "WILLOW_SHORTBOW_U" });
  static WILLOW_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "WILLOW_VALE_TOTEM" });
  static STEEL_DART = Object.assign(new FletchingAction(), { __enumName: "STEEL_DART" });
  static IRON_BOLTS = Object.assign(new FletchingAction(), { __enumName: "IRON_BOLTS" });
  static IRON_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "IRON_CROSSBOW" });
  static WILLOW_STOCK = Object.assign(new FletchingAction(), { __enumName: "WILLOW_STOCK" });
  static IRON_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "IRON_CROSSBOW_U" });
  static WILLOW_LONGBOW = Object.assign(new FletchingAction(), { __enumName: "WILLOW_LONGBOW" });
  static WILLOW_LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "WILLOW_LONGBOW_U" });
  static BATTLESTAFF = Object.assign(new FletchingAction(), { __enumName: "BATTLESTAFF" });
  static PEARL_BOLTS = Object.assign(new FletchingAction(), { __enumName: "PEARL_BOLTS" });
  static LONG_KEBBIT_BOLTS = Object.assign(new FletchingAction(), { __enumName: "LONG_KEBBIT_BOLTS" });
  static WILLOW_SHIELD = Object.assign(new FletchingAction(), { __enumName: "WILLOW_SHIELD" });
  static SILVER_BOLTS = Object.assign(new FletchingAction(), { __enumName: "SILVER_BOLTS" });
  static MITHRIL_ARROW = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_ARROW" });
  static STEEL_BOLTS = Object.assign(new FletchingAction(), { __enumName: "STEEL_BOLTS" });
  static STEEL_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "STEEL_CROSSBOW" });
  static TEAK_STOCK = Object.assign(new FletchingAction(), { __enumName: "TEAK_STOCK" });
  static STEEL_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "STEEL_CROSSBOW_U" });
  static MITHRIL_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_JAVELIN" });
  static MAPLE_SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "MAPLE_SHORTBOW" });
  static MAPLE_SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "MAPLE_SHORTBOW_U" });
  static MAPLE_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "MAPLE_VALE_TOTEM" });
  static BARBED_BOLTS = Object.assign(new FletchingAction(), { __enumName: "BARBED_BOLTS" });
  static BROAD_ARROWS = Object.assign(new FletchingAction(), { __enumName: "BROAD_ARROWS" });
  static MITHRIL_DART = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_DART" });
  static GREENMAN_STATUE = Object.assign(new FletchingAction(), { __enumName: "GREENMAN_STATUE" });
  static MITHRIL_BOLTS = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_BOLTS" });
  static MAPLE_STOCK = Object.assign(new FletchingAction(), { __enumName: "MAPLE_STOCK" });
  static MITHRIL_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_CROSSBOW" });
  static MITHRIL_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "MITHRIL_CROSSBOW_U" });
  static BROAD_BOLTS = Object.assign(new FletchingAction(), { __enumName: "BROAD_BOLTS" });
  static MAPLE_LONGBOW = Object.assign(new FletchingAction(), { __enumName: "MAPLE_LONGBOW" });
  static MAPLE_LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "MAPLE_LONGBOW_U" });
  static SAPPHIRE_BOLTS = Object.assign(new FletchingAction(), { __enumName: "SAPPHIRE_BOLTS" });
  static MAPLE_SHIELD = Object.assign(new FletchingAction(), { __enumName: "MAPLE_SHIELD" });
  static EMERALD_BOLTS = Object.assign(new FletchingAction(), { __enumName: "EMERALD_BOLTS" });
  static CAMPHOR_BLOWPIPE = Object.assign(new FletchingAction(), { __enumName: "CAMPHOR_BLOWPIPE" });
  static HUNTERS_SPEAR = Object.assign(new FletchingAction(), { __enumName: "HUNTERS_SPEAR" });
  static ADAMANT_ARROW = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_ARROW" });
  static ADAMANT_BOLTS = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_BOLTS" });
  static ADAMANT_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_CROSSBOW" });
  static MAHOGANY_STOCK = Object.assign(new FletchingAction(), { __enumName: "MAHOGANY_STOCK" });
  static ADAMANT_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_CROSSBOW_U" });
  static ADAMANT_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_JAVELIN" });
  static RUBY_BOLTS = Object.assign(new FletchingAction(), { __enumName: "RUBY_BOLTS" });
  static DIAMOND_BOLTS = Object.assign(new FletchingAction(), { __enumName: "DIAMOND_BOLTS" });
  static YEW_SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "YEW_SHORTBOW" });
  static YEW_SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "YEW_SHORTBOW_U" });
  static YEW_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "YEW_VALE_TOTEM" });
  static ADAMANT_DART = Object.assign(new FletchingAction(), { __enumName: "ADAMANT_DART" });
  static RUNITE_BOLTS = Object.assign(new FletchingAction(), { __enumName: "RUNITE_BOLTS" });
  static RUNE_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "RUNE_CROSSBOW" });
  static YEW_STOCK = Object.assign(new FletchingAction(), { __enumName: "YEW_STOCK" });
  static RUNITE_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "RUNITE_CROSSBOW_U" });
  static YEW_LONGBOW = Object.assign(new FletchingAction(), { __enumName: "YEW_LONGBOW" });
  static YEW_LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "YEW_LONGBOW_U" });
  static DRAGONSTONE_BOLTS = Object.assign(new FletchingAction(), { __enumName: "DRAGONSTONE_BOLTS" });
  static YEW_SHIELD = Object.assign(new FletchingAction(), { __enumName: "YEW_SHIELD" });
  static IRONWOOD_BLOWPIPE = Object.assign(new FletchingAction(), { __enumName: "IRONWOOD_BLOWPIPE" });
  static ONYX_BOLTS = Object.assign(new FletchingAction(), { __enumName: "ONYX_BOLTS" });
  static ATLATL_DART_TIPS = Object.assign(new FletchingAction(), { __enumName: "ATLATL_DART_TIPS" });
  static ATLATL_DART_SHAFT = Object.assign(new FletchingAction(), { __enumName: "ATLATL_DART_SHAFT" });
  static HEADLESS_ATLATL_DART = Object.assign(new FletchingAction(), { __enumName: "HEADLESS_ATLATL_DART" });
  static ATLATL_DART = Object.assign(new FletchingAction(), { __enumName: "ATLATL_DART" });
  static RUNE_ARROW = Object.assign(new FletchingAction(), { __enumName: "RUNE_ARROW" });
  static AMETHYST_BROAD_BOLTS = Object.assign(new FletchingAction(), { __enumName: "AMETHYST_BROAD_BOLTS" });
  static RUNE_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "RUNE_JAVELIN" });
  static DRAGON_CROSSBOW = Object.assign(new FletchingAction(), { __enumName: "DRAGON_CROSSBOW" });
  static MAGIC_STOCK = Object.assign(new FletchingAction(), { __enumName: "MAGIC_STOCK" });
  static TOXIC_BLOWPIPE = Object.assign(new FletchingAction(), { __enumName: "TOXIC_BLOWPIPE" });
  static DRAGON_CROSSBOW_U = Object.assign(new FletchingAction(), { __enumName: "DRAGON_CROSSBOW_U" });
  static GREENMAN_CARVING = Object.assign(new FletchingAction(), { __enumName: "GREENMAN_CARVING" });
  static MAGIC_SHORTBOW = Object.assign(new FletchingAction(), { __enumName: "MAGIC_SHORTBOW" });
  static MAGIC_SHORTBOW_U = Object.assign(new FletchingAction(), { __enumName: "MAGIC_SHORTBOW_U" });
  static MAGIC_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "MAGIC_VALE_TOTEM" });
  static RUNE_DART = Object.assign(new FletchingAction(), { __enumName: "RUNE_DART" });
  static AMETHYST_ARROW = Object.assign(new FletchingAction(), { __enumName: "AMETHYST_ARROW" });
  static DRAGON_BOLTS = Object.assign(new FletchingAction(), { __enumName: "DRAGON_BOLTS" });
  static AMETHYST_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "AMETHYST_JAVELIN" });
  static ROSEWOOD_BLOWPIPE = Object.assign(new FletchingAction(), { __enumName: "ROSEWOOD_BLOWPIPE" });
  static MAGIC_LONGBOW = Object.assign(new FletchingAction(), { __enumName: "MAGIC_LONGBOW" });
  static MAGIC_LONGBOW_U = Object.assign(new FletchingAction(), { __enumName: "MAGIC_LONGBOW_U" });
  static MAGIC_SHIELD = Object.assign(new FletchingAction(), { __enumName: "MAGIC_SHIELD" });
  static REDWOOD_HIKING_STAFF = Object.assign(new FletchingAction(), { __enumName: "REDWOOD_HIKING_STAFF" });
  static DRAGON_ARROW = Object.assign(new FletchingAction(), { __enumName: "DRAGON_ARROW" });
  static AMETHYST_DART = Object.assign(new FletchingAction(), { __enumName: "AMETHYST_DART" });
  static REDWOOD_VALE_TOTEM = Object.assign(new FletchingAction(), { __enumName: "REDWOOD_VALE_TOTEM" });
  static DRAGON_JAVELIN = Object.assign(new FletchingAction(), { __enumName: "DRAGON_JAVELIN" });
  static REDWOOD_SHIELD = Object.assign(new FletchingAction(), { __enumName: "REDWOOD_SHIELD" });
  static DRAGON_DART = Object.assign(new FletchingAction(), { __enumName: "DRAGON_DART" });
  name() { return this.__enumName; }
  static values() { return [FletchingAction.ARROW_SHAFT, FletchingAction.HEADLESS_ARROW, FletchingAction.BRONZE_ARROW, FletchingAction.BRONZE_JAVELIN, FletchingAction.OGRE_ARROW, FletchingAction.SHORTBOW, FletchingAction.SHORTBOW_U, FletchingAction.BRONZE_BOLTS, FletchingAction.BRONZE_CROSSBOW, FletchingAction.WOODEN_STOCK, FletchingAction.BRONZE_CROSSBOW_U, FletchingAction.BRONZE_DART, FletchingAction.LONGBOW, FletchingAction.LONGBOW_U, FletchingAction.OPAL_BOLTS, FletchingAction.IRON_ARROW, FletchingAction.IRON_JAVELIN, FletchingAction.OAK_SHORTBOW, FletchingAction.OAK_SHORTBOW_U, FletchingAction.OAK_VALE_TOTEM, FletchingAction.IRON_DART, FletchingAction.BLURITE_CROSSBOW, FletchingAction.OAK_STOCK, FletchingAction.BLURITE_CROSSBOW_U, FletchingAction.OAK_LONGBOW, FletchingAction.OAK_LONGBOW_U, FletchingAction.OAK_SHIELD, FletchingAction.STEEL_ARROW, FletchingAction.KEBBIT_BOLTS, FletchingAction.STEEL_JAVELIN, FletchingAction.WILLOW_SHORTBOW, FletchingAction.WILLOW_SHORTBOW_U, FletchingAction.WILLOW_VALE_TOTEM, FletchingAction.STEEL_DART, FletchingAction.IRON_BOLTS, FletchingAction.IRON_CROSSBOW, FletchingAction.WILLOW_STOCK, FletchingAction.IRON_CROSSBOW_U, FletchingAction.WILLOW_LONGBOW, FletchingAction.WILLOW_LONGBOW_U, FletchingAction.BATTLESTAFF, FletchingAction.PEARL_BOLTS, FletchingAction.LONG_KEBBIT_BOLTS, FletchingAction.WILLOW_SHIELD, FletchingAction.SILVER_BOLTS, FletchingAction.MITHRIL_ARROW, FletchingAction.STEEL_BOLTS, FletchingAction.STEEL_CROSSBOW, FletchingAction.TEAK_STOCK, FletchingAction.STEEL_CROSSBOW_U, FletchingAction.MITHRIL_JAVELIN, FletchingAction.MAPLE_SHORTBOW, FletchingAction.MAPLE_SHORTBOW_U, FletchingAction.MAPLE_VALE_TOTEM, FletchingAction.BARBED_BOLTS, FletchingAction.BROAD_ARROWS, FletchingAction.MITHRIL_DART, FletchingAction.GREENMAN_STATUE, FletchingAction.MITHRIL_BOLTS, FletchingAction.MAPLE_STOCK, FletchingAction.MITHRIL_CROSSBOW, FletchingAction.MITHRIL_CROSSBOW_U, FletchingAction.BROAD_BOLTS, FletchingAction.MAPLE_LONGBOW, FletchingAction.MAPLE_LONGBOW_U, FletchingAction.SAPPHIRE_BOLTS, FletchingAction.MAPLE_SHIELD, FletchingAction.EMERALD_BOLTS, FletchingAction.CAMPHOR_BLOWPIPE, FletchingAction.HUNTERS_SPEAR, FletchingAction.ADAMANT_ARROW, FletchingAction.ADAMANT_BOLTS, FletchingAction.ADAMANT_CROSSBOW, FletchingAction.MAHOGANY_STOCK, FletchingAction.ADAMANT_CROSSBOW_U, FletchingAction.ADAMANT_JAVELIN, FletchingAction.RUBY_BOLTS, FletchingAction.DIAMOND_BOLTS, FletchingAction.YEW_SHORTBOW, FletchingAction.YEW_SHORTBOW_U, FletchingAction.YEW_VALE_TOTEM, FletchingAction.ADAMANT_DART, FletchingAction.RUNITE_BOLTS, FletchingAction.RUNE_CROSSBOW, FletchingAction.YEW_STOCK, FletchingAction.RUNITE_CROSSBOW_U, FletchingAction.YEW_LONGBOW, FletchingAction.YEW_LONGBOW_U, FletchingAction.DRAGONSTONE_BOLTS, FletchingAction.YEW_SHIELD, FletchingAction.IRONWOOD_BLOWPIPE, FletchingAction.ONYX_BOLTS, FletchingAction.ATLATL_DART_TIPS, FletchingAction.ATLATL_DART_SHAFT, FletchingAction.HEADLESS_ATLATL_DART, FletchingAction.ATLATL_DART, FletchingAction.RUNE_ARROW, FletchingAction.AMETHYST_BROAD_BOLTS, FletchingAction.RUNE_JAVELIN, FletchingAction.DRAGON_CROSSBOW, FletchingAction.MAGIC_STOCK, FletchingAction.TOXIC_BLOWPIPE, FletchingAction.DRAGON_CROSSBOW_U, FletchingAction.GREENMAN_CARVING, FletchingAction.MAGIC_SHORTBOW, FletchingAction.MAGIC_SHORTBOW_U, FletchingAction.MAGIC_VALE_TOTEM, FletchingAction.RUNE_DART, FletchingAction.AMETHYST_ARROW, FletchingAction.DRAGON_BOLTS, FletchingAction.AMETHYST_JAVELIN, FletchingAction.ROSEWOOD_BLOWPIPE, FletchingAction.MAGIC_LONGBOW, FletchingAction.MAGIC_LONGBOW_U, FletchingAction.MAGIC_SHIELD, FletchingAction.REDWOOD_HIKING_STAFF, FletchingAction.DRAGON_ARROW, FletchingAction.AMETHYST_DART, FletchingAction.REDWOOD_VALE_TOTEM, FletchingAction.DRAGON_JAVELIN, FletchingAction.REDWOOD_SHIELD, FletchingAction.DRAGON_DART]; }

  itemId = 0;
  level = 0;
  xp;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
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

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FletchingAction.__clinitDone) return;
    FletchingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

