import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class CraftingAction {
  static BALL_OF_WOOL = Object.assign(new CraftingAction(), { __enumName: "BALL_OF_WOOL" });
  static POT = Object.assign(new CraftingAction(), { __enumName: "POT" });
  static UNFIRED_POT = Object.assign(new CraftingAction(), { __enumName: "UNFIRED_POT" });
  static OPAL_RING = Object.assign(new CraftingAction(), { __enumName: "OPAL_RING" });
  static LEATHER_GLOVES = Object.assign(new CraftingAction(), { __enumName: "LEATHER_GLOVES" });
  static OPAL = Object.assign(new CraftingAction(), { __enumName: "OPAL" });
  static BEER_GLASS = Object.assign(new CraftingAction(), { __enumName: "BEER_GLASS" });
  static MOLTEN_GLASS = Object.assign(new CraftingAction(), { __enumName: "MOLTEN_GLASS" });
  static EMPTY_CANDLE_LANTERN = Object.assign(new CraftingAction(), { __enumName: "EMPTY_CANDLE_LANTERN" });
  static BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "BIRD_HOUSE" });
  static GOLD_RING = Object.assign(new CraftingAction(), { __enumName: "GOLD_RING" });
  static GOLD_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "GOLD_NECKLACE" });
  static PIE_DISH = Object.assign(new CraftingAction(), { __enumName: "PIE_DISH" });
  static UNFIRED_PIE_DISH = Object.assign(new CraftingAction(), { __enumName: "UNFIRED_PIE_DISH" });
  static LEATHER_BOOTS = Object.assign(new CraftingAction(), { __enumName: "LEATHER_BOOTS" });
  static GOLD_BRACELET = Object.assign(new CraftingAction(), { __enumName: "GOLD_BRACELET" });
  static BOWL = Object.assign(new CraftingAction(), { __enumName: "BOWL" });
  static UNFIRED_BOWL = Object.assign(new CraftingAction(), { __enumName: "UNFIRED_BOWL" });
  static GOLD_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "GOLD_AMULET_U" });
  static COWL = Object.assign(new CraftingAction(), { __enumName: "COWL" });
  static BOW_STRING = Object.assign(new CraftingAction(), { __enumName: "BOW_STRING" });
  static CROSSBOW_STRING = Object.assign(new CraftingAction(), { __enumName: "CROSSBOW_STRING" });
  static LEATHER_VAMBRACES = Object.assign(new CraftingAction(), { __enumName: "LEATHER_VAMBRACES" });
  static LINEN_YARN = Object.assign(new CraftingAction(), { __enumName: "LINEN_YARN" });
  static BOLT_OF_LINEN = Object.assign(new CraftingAction(), { __enumName: "BOLT_OF_LINEN" });
  static EMPTY_OIL_LAMP = Object.assign(new CraftingAction(), { __enumName: "EMPTY_OIL_LAMP" });
  static JADE = Object.assign(new CraftingAction(), { __enumName: "JADE" });
  static JADE_RING = Object.assign(new CraftingAction(), { __enumName: "JADE_RING" });
  static LEATHER_BODY = Object.assign(new CraftingAction(), { __enumName: "LEATHER_BODY" });
  static OAK_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "OAK_BIRD_HOUSE" });
  static RED_TOPAZ = Object.assign(new CraftingAction(), { __enumName: "RED_TOPAZ" });
  static OPAL_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "OPAL_NECKLACE" });
  static TOPAZ_RING = Object.assign(new CraftingAction(), { __enumName: "TOPAZ_RING" });
  static HOLY_SYMBOL = Object.assign(new CraftingAction(), { __enumName: "HOLY_SYMBOL" });
  static UNHOLY_SYMBOL = Object.assign(new CraftingAction(), { __enumName: "UNHOLY_SYMBOL" });
  static LEATHER_CHAPS = Object.assign(new CraftingAction(), { __enumName: "LEATHER_CHAPS" });
  static EMPTY_PLANT_POT = Object.assign(new CraftingAction(), { __enumName: "EMPTY_PLANT_POT" });
  static UNFIRED_PLANT_POT = Object.assign(new CraftingAction(), { __enumName: "UNFIRED_PLANT_POT" });
  static MAGIC_STRING = Object.assign(new CraftingAction(), { __enumName: "MAGIC_STRING" });
  static SAPPHIRE_RING = Object.assign(new CraftingAction(), { __enumName: "SAPPHIRE_RING" });
  static SAPPHIRE = Object.assign(new CraftingAction(), { __enumName: "SAPPHIRE" });
  static EMPTY_SACK = Object.assign(new CraftingAction(), { __enumName: "EMPTY_SACK" });
  static OPAL_BRACELET = Object.assign(new CraftingAction(), { __enumName: "OPAL_BRACELET" });
  static SAPPHIRE_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "SAPPHIRE_NECKLACE" });
  static TIARA = Object.assign(new CraftingAction(), { __enumName: "TIARA" });
  static SAPPHIRE_BRACELET = Object.assign(new CraftingAction(), { __enumName: "SAPPHIRE_BRACELET" });
  static SAPPHIRE_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "SAPPHIRE_AMULET_U" });
  static POT_LID = Object.assign(new CraftingAction(), { __enumName: "POT_LID" });
  static UNFIRED_POT_LID = Object.assign(new CraftingAction(), { __enumName: "UNFIRED_POT_LID" });
  static WILLOW_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "WILLOW_BIRD_HOUSE" });
  static JADE_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "JADE_NECKLACE" });
  static DRIFT_NET = Object.assign(new CraftingAction(), { __enumName: "DRIFT_NET" });
  static EMERALD_RING = Object.assign(new CraftingAction(), { __enumName: "EMERALD_RING" });
  static OPAL_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "OPAL_AMULET_U" });
  static EMERALD = Object.assign(new CraftingAction(), { __enumName: "EMERALD" });
  static HARDLEATHER_BODY = Object.assign(new CraftingAction(), { __enumName: "HARDLEATHER_BODY" });
  static EMERALD_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "EMERALD_NECKLACE" });
  static JADE_BRACELET = Object.assign(new CraftingAction(), { __enumName: "JADE_BRACELET" });
  static ROPE = Object.assign(new CraftingAction(), { __enumName: "ROPE" });
  static EMERALD_BRACELET = Object.assign(new CraftingAction(), { __enumName: "EMERALD_BRACELET" });
  static EMERALD_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "EMERALD_AMULET_U" });
  static SPIKY_VAMBRACES = Object.assign(new CraftingAction(), { __enumName: "SPIKY_VAMBRACES" });
  static TOPAZ_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "TOPAZ_NECKLACE" });
  static VIAL = Object.assign(new CraftingAction(), { __enumName: "VIAL" });
  static JADE_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "JADE_AMULET_U" });
  static RUBY_RING = Object.assign(new CraftingAction(), { __enumName: "RUBY_RING" });
  static RUBY = Object.assign(new CraftingAction(), { __enumName: "RUBY" });
  static TEAK_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "TEAK_BIRD_HOUSE" });
  static BROODOO_SHIELD = Object.assign(new CraftingAction(), { __enumName: "BROODOO_SHIELD" });
  static BASKET = Object.assign(new CraftingAction(), { __enumName: "BASKET" });
  static COIF = Object.assign(new CraftingAction(), { __enumName: "COIF" });
  static TOPAZ_BRACELET = Object.assign(new CraftingAction(), { __enumName: "TOPAZ_BRACELET" });
  static HEMP_YARN = Object.assign(new CraftingAction(), { __enumName: "HEMP_YARN" });
  static BOLT_OF_CANVAS = Object.assign(new CraftingAction(), { __enumName: "BOLT_OF_CANVAS" });
  static RUBY_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "RUBY_NECKLACE" });
  static HARD_LEATHER_SHIELD = Object.assign(new CraftingAction(), { __enumName: "HARD_LEATHER_SHIELD" });
  static GOLD_TIARA = Object.assign(new CraftingAction(), { __enumName: "GOLD_TIARA" });
  static FISHBOWL = Object.assign(new CraftingAction(), { __enumName: "FISHBOWL" });
  static RUBY_BRACELET = Object.assign(new CraftingAction(), { __enumName: "RUBY_BRACELET" });
  static DIAMOND_RING = Object.assign(new CraftingAction(), { __enumName: "DIAMOND_RING" });
  static DIAMOND = Object.assign(new CraftingAction(), { __enumName: "DIAMOND" });
  static SNAKESKIN_BOOTS = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_BOOTS" });
  static MAPLE_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "MAPLE_BIRD_HOUSE" });
  static TOPAZ_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "TOPAZ_AMULET_U" });
  static UNPOWERED_ORB = Object.assign(new CraftingAction(), { __enumName: "UNPOWERED_ORB" });
  static SNAKESKIN_VAMBRACES = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_VAMBRACES" });
  static SNAKESKIN_BANDANA = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_BANDANA" });
  static LANTERN_LENS = Object.assign(new CraftingAction(), { __enumName: "LANTERN_LENS" });
  static MAHOGANY_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "MAHOGANY_BIRD_HOUSE" });
  static RUBY_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "RUBY_AMULET_U" });
  static SNAKESKIN_CHAPS = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_CHAPS" });
  static SNAKESKIN_BODY = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_BODY" });
  static WATER_BATTLESTAFF = Object.assign(new CraftingAction(), { __enumName: "WATER_BATTLESTAFF" });
  static DRAGONSTONE_RING = Object.assign(new CraftingAction(), { __enumName: "DRAGONSTONE_RING" });
  static DRAGONSTONE = Object.assign(new CraftingAction(), { __enumName: "DRAGONSTONE" });
  static DIAMOND_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "DIAMOND_NECKLACE" });
  static SNAKESKIN_SHIELD = Object.assign(new CraftingAction(), { __enumName: "SNAKESKIN_SHIELD" });
  static GREEN_DHIDE_VAMB = Object.assign(new CraftingAction(), { __enumName: "GREEN_DHIDE_VAMB" });
  static DIAMOND_BRACELET = Object.assign(new CraftingAction(), { __enumName: "DIAMOND_BRACELET" });
  static EARTH_BATTLESTAFF = Object.assign(new CraftingAction(), { __enumName: "EARTH_BATTLESTAFF" });
  static YEW_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "YEW_BIRD_HOUSE" });
  static GREEN_DHIDE_CHAPS = Object.assign(new CraftingAction(), { __enumName: "GREEN_DHIDE_CHAPS" });
  static CAMPHOR_CRATE = Object.assign(new CraftingAction(), { __enumName: "CAMPHOR_CRATE" });
  static GREEN_DHIDE_SHIELD = Object.assign(new CraftingAction(), { __enumName: "GREEN_DHIDE_SHIELD" });
  static FIRE_BATTLESTAFF = Object.assign(new CraftingAction(), { __enumName: "FIRE_BATTLESTAFF" });
  static GREEN_DHIDE_BODY = Object.assign(new CraftingAction(), { __enumName: "GREEN_DHIDE_BODY" });
  static BLUE_DHIDE_VAMB = Object.assign(new CraftingAction(), { __enumName: "BLUE_DHIDE_VAMB" });
  static AIR_BATTLESTAFF = Object.assign(new CraftingAction(), { __enumName: "AIR_BATTLESTAFF" });
  static ONYX_RING = Object.assign(new CraftingAction(), { __enumName: "ONYX_RING" });
  static ONYX = Object.assign(new CraftingAction(), { __enumName: "ONYX" });
  static BLUE_DHIDE_CHAPS = Object.assign(new CraftingAction(), { __enumName: "BLUE_DHIDE_CHAPS" });
  static BLUE_DHIDE_SHIELD = Object.assign(new CraftingAction(), { __enumName: "BLUE_DHIDE_SHIELD" });
  static DIAMOND_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "DIAMOND_AMULET_U" });
  static BLUE_DHIDE_BODY = Object.assign(new CraftingAction(), { __enumName: "BLUE_DHIDE_BODY" });
  static DRAGONSTONE_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "DRAGONSTONE_NECKLACE" });
  static RED_DHIDE_VAMB = Object.assign(new CraftingAction(), { __enumName: "RED_DHIDE_VAMB" });
  static COTTON_YARN = Object.assign(new CraftingAction(), { __enumName: "COTTON_YARN" });
  static BOLT_OF_COTTON = Object.assign(new CraftingAction(), { __enumName: "BOLT_OF_COTTON" });
  static DRAGONSTONE_BRACELET = Object.assign(new CraftingAction(), { __enumName: "DRAGONSTONE_BRACELET" });
  static MAGIC_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "MAGIC_BIRD_HOUSE" });
  static RED_DHIDE_CHAPS = Object.assign(new CraftingAction(), { __enumName: "RED_DHIDE_CHAPS" });
  static RED_DHIDE_SHIELD = Object.assign(new CraftingAction(), { __enumName: "RED_DHIDE_SHIELD" });
  static RED_DHIDE_BODY = Object.assign(new CraftingAction(), { __enumName: "RED_DHIDE_BODY" });
  static BLACK_DHIDE_VAMB = Object.assign(new CraftingAction(), { __enumName: "BLACK_DHIDE_VAMB" });
  static DRAGONSTONE_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "DRAGONSTONE_AMULET_U" });
  static ONYX_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "ONYX_NECKLACE" });
  static BLACK_DHIDE_CHAPS = Object.assign(new CraftingAction(), { __enumName: "BLACK_DHIDE_CHAPS" });
  static AMETHYST_BOLT_TIPS = Object.assign(new CraftingAction(), { __enumName: "AMETHYST_BOLT_TIPS" });
  static BLACK_DHIDE_SHIELD = Object.assign(new CraftingAction(), { __enumName: "BLACK_DHIDE_SHIELD" });
  static ONYX_BRACELET = Object.assign(new CraftingAction(), { __enumName: "ONYX_BRACELET" });
  static BLACK_DHIDE_BODY = Object.assign(new CraftingAction(), { __enumName: "BLACK_DHIDE_BODY" });
  static AMETHYST_ARROWTIPS = Object.assign(new CraftingAction(), { __enumName: "AMETHYST_ARROWTIPS" });
  static AMETHYST_JAVELIN_HEADS = Object.assign(new CraftingAction(), { __enumName: "AMETHYST_JAVELIN_HEADS" });
  static LIGHT_ORB = Object.assign(new CraftingAction(), { __enumName: "LIGHT_ORB" });
  static AMETHYST_DART_TIP = Object.assign(new CraftingAction(), { __enumName: "AMETHYST_DART_TIP" });
  static ZENYTE_RING = Object.assign(new CraftingAction(), { __enumName: "ZENYTE_RING" });
  static ZENYTE = Object.assign(new CraftingAction(), { __enumName: "ZENYTE" });
  static REDWOOD_BIRD_HOUSE = Object.assign(new CraftingAction(), { __enumName: "REDWOOD_BIRD_HOUSE" });
  static ONYX_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "ONYX_AMULET_U" });
  static ZENYTE_NECKLACE = Object.assign(new CraftingAction(), { __enumName: "ZENYTE_NECKLACE" });
  static ZENYTE_BRACELET = Object.assign(new CraftingAction(), { __enumName: "ZENYTE_BRACELET" });
  static ZENYTE_AMULET_U = Object.assign(new CraftingAction(), { __enumName: "ZENYTE_AMULET_U" });
  name() { return this.__enumName; }
  static values() { return [CraftingAction.BALL_OF_WOOL, CraftingAction.POT, CraftingAction.UNFIRED_POT, CraftingAction.OPAL_RING, CraftingAction.LEATHER_GLOVES, CraftingAction.OPAL, CraftingAction.BEER_GLASS, CraftingAction.MOLTEN_GLASS, CraftingAction.EMPTY_CANDLE_LANTERN, CraftingAction.BIRD_HOUSE, CraftingAction.GOLD_RING, CraftingAction.GOLD_NECKLACE, CraftingAction.PIE_DISH, CraftingAction.UNFIRED_PIE_DISH, CraftingAction.LEATHER_BOOTS, CraftingAction.GOLD_BRACELET, CraftingAction.BOWL, CraftingAction.UNFIRED_BOWL, CraftingAction.GOLD_AMULET_U, CraftingAction.COWL, CraftingAction.BOW_STRING, CraftingAction.CROSSBOW_STRING, CraftingAction.LEATHER_VAMBRACES, CraftingAction.LINEN_YARN, CraftingAction.BOLT_OF_LINEN, CraftingAction.EMPTY_OIL_LAMP, CraftingAction.JADE, CraftingAction.JADE_RING, CraftingAction.LEATHER_BODY, CraftingAction.OAK_BIRD_HOUSE, CraftingAction.RED_TOPAZ, CraftingAction.OPAL_NECKLACE, CraftingAction.TOPAZ_RING, CraftingAction.HOLY_SYMBOL, CraftingAction.UNHOLY_SYMBOL, CraftingAction.LEATHER_CHAPS, CraftingAction.EMPTY_PLANT_POT, CraftingAction.UNFIRED_PLANT_POT, CraftingAction.MAGIC_STRING, CraftingAction.SAPPHIRE_RING, CraftingAction.SAPPHIRE, CraftingAction.EMPTY_SACK, CraftingAction.OPAL_BRACELET, CraftingAction.SAPPHIRE_NECKLACE, CraftingAction.TIARA, CraftingAction.SAPPHIRE_BRACELET, CraftingAction.SAPPHIRE_AMULET_U, CraftingAction.POT_LID, CraftingAction.UNFIRED_POT_LID, CraftingAction.WILLOW_BIRD_HOUSE, CraftingAction.JADE_NECKLACE, CraftingAction.DRIFT_NET, CraftingAction.EMERALD_RING, CraftingAction.OPAL_AMULET_U, CraftingAction.EMERALD, CraftingAction.HARDLEATHER_BODY, CraftingAction.EMERALD_NECKLACE, CraftingAction.JADE_BRACELET, CraftingAction.ROPE, CraftingAction.EMERALD_BRACELET, CraftingAction.EMERALD_AMULET_U, CraftingAction.SPIKY_VAMBRACES, CraftingAction.TOPAZ_NECKLACE, CraftingAction.VIAL, CraftingAction.JADE_AMULET_U, CraftingAction.RUBY_RING, CraftingAction.RUBY, CraftingAction.TEAK_BIRD_HOUSE, CraftingAction.BROODOO_SHIELD, CraftingAction.BASKET, CraftingAction.COIF, CraftingAction.TOPAZ_BRACELET, CraftingAction.HEMP_YARN, CraftingAction.BOLT_OF_CANVAS, CraftingAction.RUBY_NECKLACE, CraftingAction.HARD_LEATHER_SHIELD, CraftingAction.GOLD_TIARA, CraftingAction.FISHBOWL, CraftingAction.RUBY_BRACELET, CraftingAction.DIAMOND_RING, CraftingAction.DIAMOND, CraftingAction.SNAKESKIN_BOOTS, CraftingAction.MAPLE_BIRD_HOUSE, CraftingAction.TOPAZ_AMULET_U, CraftingAction.UNPOWERED_ORB, CraftingAction.SNAKESKIN_VAMBRACES, CraftingAction.SNAKESKIN_BANDANA, CraftingAction.LANTERN_LENS, CraftingAction.MAHOGANY_BIRD_HOUSE, CraftingAction.RUBY_AMULET_U, CraftingAction.SNAKESKIN_CHAPS, CraftingAction.SNAKESKIN_BODY, CraftingAction.WATER_BATTLESTAFF, CraftingAction.DRAGONSTONE_RING, CraftingAction.DRAGONSTONE, CraftingAction.DIAMOND_NECKLACE, CraftingAction.SNAKESKIN_SHIELD, CraftingAction.GREEN_DHIDE_VAMB, CraftingAction.DIAMOND_BRACELET, CraftingAction.EARTH_BATTLESTAFF, CraftingAction.YEW_BIRD_HOUSE, CraftingAction.GREEN_DHIDE_CHAPS, CraftingAction.CAMPHOR_CRATE, CraftingAction.GREEN_DHIDE_SHIELD, CraftingAction.FIRE_BATTLESTAFF, CraftingAction.GREEN_DHIDE_BODY, CraftingAction.BLUE_DHIDE_VAMB, CraftingAction.AIR_BATTLESTAFF, CraftingAction.ONYX_RING, CraftingAction.ONYX, CraftingAction.BLUE_DHIDE_CHAPS, CraftingAction.BLUE_DHIDE_SHIELD, CraftingAction.DIAMOND_AMULET_U, CraftingAction.BLUE_DHIDE_BODY, CraftingAction.DRAGONSTONE_NECKLACE, CraftingAction.RED_DHIDE_VAMB, CraftingAction.COTTON_YARN, CraftingAction.BOLT_OF_COTTON, CraftingAction.DRAGONSTONE_BRACELET, CraftingAction.MAGIC_BIRD_HOUSE, CraftingAction.RED_DHIDE_CHAPS, CraftingAction.RED_DHIDE_SHIELD, CraftingAction.RED_DHIDE_BODY, CraftingAction.BLACK_DHIDE_VAMB, CraftingAction.DRAGONSTONE_AMULET_U, CraftingAction.ONYX_NECKLACE, CraftingAction.BLACK_DHIDE_CHAPS, CraftingAction.AMETHYST_BOLT_TIPS, CraftingAction.BLACK_DHIDE_SHIELD, CraftingAction.ONYX_BRACELET, CraftingAction.BLACK_DHIDE_BODY, CraftingAction.AMETHYST_ARROWTIPS, CraftingAction.AMETHYST_JAVELIN_HEADS, CraftingAction.LIGHT_ORB, CraftingAction.AMETHYST_DART_TIP, CraftingAction.ZENYTE_RING, CraftingAction.ZENYTE, CraftingAction.REDWOOD_BIRD_HOUSE, CraftingAction.ONYX_AMULET_U, CraftingAction.ZENYTE_NECKLACE, CraftingAction.ZENYTE_BRACELET, CraftingAction.ZENYTE_AMULET_U]; }

  itemId = 0;
  level = 0;
  xp;
  isMembersOverride;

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

  isIsMembersOverride() {
    return this.isMembersOverride;
  }

  setIsMembersOverride(v) {
    this.isMembersOverride = v;
  }

  static __ctorParams = {
    3: [{ type: "int" }, { type: "int" }, { type: "float" }],
  };

  __chain4(a0, a1, a2, a3) {
    this.itemId = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.level = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.xp = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.isMembersOverride = a3;
    if (typeof a3 === 'function') a3.test = a3;
  }

  constructor(itemId, level, xp) {
    this.__chain4(itemId, level, xp, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CraftingAction.__clinitDone) return;
    CraftingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return (this.isMembersOverride() || ItemSkillAction.super_.isMembers(itemManager));
  }

}

