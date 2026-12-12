import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { NamedSkillAction } from './NamedSkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ThievingAction {
  static MAN_OR_WOMAN = Object.assign(new ThievingAction(), { __enumName: "MAN_OR_WOMAN" });
  static WINTER_SQIRKJUICE = Object.assign(new ThievingAction(), { __enumName: "WINTER_SQIRKJUICE" });
  static VEGETABLE_STALL = Object.assign(new ThievingAction(), { __enumName: "VEGETABLE_STALL" });
  static CAKE_STALL = Object.assign(new ThievingAction(), { __enumName: "CAKE_STALL" });
  static MONKEY_FOOD_STALL = Object.assign(new ThievingAction(), { __enumName: "MONKEY_FOOD_STALL" });
  static TEA_STALL = Object.assign(new ThievingAction(), { __enumName: "TEA_STALL" });
  static CRAFTING_STALL = Object.assign(new ThievingAction(), { __enumName: "CRAFTING_STALL" });
  static MONKEY_GENERAL_STALL = Object.assign(new ThievingAction(), { __enumName: "MONKEY_GENERAL_STALL" });
  static FARMER = Object.assign(new ThievingAction(), { __enumName: "FARMER" });
  static CHEST_10_COINS = Object.assign(new ThievingAction(), { __enumName: "CHEST_10_COINS" });
  static HAM_MEMBER = Object.assign(new ThievingAction(), { __enumName: "HAM_MEMBER" });
  static SILK_STALL = Object.assign(new ThievingAction(), { __enumName: "SILK_STALL" });
  static WINE_STALL = Object.assign(new ThievingAction(), { __enumName: "WINE_STALL" });
  static WARRIOR_WOMEN_OR_AL_KHARID_WARRIOR = Object.assign(new ThievingAction(), { __enumName: "WARRIOR_WOMEN_OR_AL_KHARID_WARRIOR" });
  static FRUIT_STALL = Object.assign(new ThievingAction(), { __enumName: "FRUIT_STALL" });
  static SPRING_SQIRKJUICE = Object.assign(new ThievingAction(), { __enumName: "SPRING_SQIRKJUICE" });
  static SEED_STALL = Object.assign(new ThievingAction(), { __enumName: "SEED_STALL" });
  static NATURE_RUNE_CHEST = Object.assign(new ThievingAction(), { __enumName: "NATURE_RUNE_CHEST" });
  static ISLE_OF_SOULS_CHEST = Object.assign(new ThievingAction(), { __enumName: "ISLE_OF_SOULS_CHEST" });
  static ROGUE = Object.assign(new ThievingAction(), { __enumName: "ROGUE" });
  static RUSTY_CHEST = Object.assign(new ThievingAction(), { __enumName: "RUSTY_CHEST" });
  static FUR_STALL = Object.assign(new ThievingAction(), { __enumName: "FUR_STALL" });
  static CAVE_GOBLIN = Object.assign(new ThievingAction(), { __enumName: "CAVE_GOBLIN" });
  static MASTER_FARMER = Object.assign(new ThievingAction(), { __enumName: "MASTER_FARMER" });
  static GUARD = Object.assign(new ThievingAction(), { __enumName: "GUARD" });
  static FISH_STALL = Object.assign(new ThievingAction(), { __enumName: "FISH_STALL" });
  static CHEST_50_COINS = Object.assign(new ThievingAction(), { __enumName: "CHEST_50_COINS" });
  static BEARDED_POLLNIVNIAN_BANDIT = Object.assign(new ThievingAction(), { __enumName: "BEARDED_POLLNIVNIAN_BANDIT" });
  static FREMENNIK_CITIZEN = Object.assign(new ThievingAction(), { __enumName: "FREMENNIK_CITIZEN" });
  static AUTUMN_SQIRKJUICE = Object.assign(new ThievingAction(), { __enumName: "AUTUMN_SQIRKJUICE" });
  static CHEST_STEEL_ARROWTIPS = Object.assign(new ThievingAction(), { __enumName: "CHEST_STEEL_ARROWTIPS" });
  static CROSSBOW_STALL = Object.assign(new ThievingAction(), { __enumName: "CROSSBOW_STALL" });
  static WALL_SAFE = Object.assign(new ThievingAction(), { __enumName: "WALL_SAFE" });
  static WEALTHY_CITIZEN = Object.assign(new ThievingAction(), { __enumName: "WEALTHY_CITIZEN" });
  static SILVER_STALL = Object.assign(new ThievingAction(), { __enumName: "SILVER_STALL" });
  static DORGESH_KAAN_AVERAGE_CHEST = Object.assign(new ThievingAction(), { __enumName: "DORGESH_KAAN_AVERAGE_CHEST" });
  static DESERT_BANDIT = Object.assign(new ThievingAction(), { __enumName: "DESERT_BANDIT" });
  static TARNISHED_CHEST = Object.assign(new ThievingAction(), { __enumName: "TARNISHED_CHEST" });
  static KNIGHT = Object.assign(new ThievingAction(), { __enumName: "KNIGHT" });
  static POLLNIVNIAN_BANDIT = Object.assign(new ThievingAction(), { __enumName: "POLLNIVNIAN_BANDIT" });
  static PIRATE = Object.assign(new ThievingAction(), { __enumName: "PIRATE" });
  static STONE_CHEST = Object.assign(new ThievingAction(), { __enumName: "STONE_CHEST" });
  static MAGIC_STALL = Object.assign(new ThievingAction(), { __enumName: "MAGIC_STALL" });
  static SPICE_STALL = Object.assign(new ThievingAction(), { __enumName: "SPICE_STALL" });
  static MENAPHITE_THUG = Object.assign(new ThievingAction(), { __enumName: "MENAPHITE_THUG" });
  static YANILLE_WATCHMAN = Object.assign(new ThievingAction(), { __enumName: "YANILLE_WATCHMAN" });
  static SCIMITAR_STALL = Object.assign(new ThievingAction(), { __enumName: "SCIMITAR_STALL" });
  static SUMMER_SQIRKJUICE = Object.assign(new ThievingAction(), { __enumName: "SUMMER_SQIRKJUICE" });
  static PALADIN = Object.assign(new ThievingAction(), { __enumName: "PALADIN" });
  static GNOME = Object.assign(new ThievingAction(), { __enumName: "GNOME" });
  static GEM_STALL = Object.assign(new ThievingAction(), { __enumName: "GEM_STALL" });
  static REINFORCED_CHEST = Object.assign(new ThievingAction(), { __enumName: "REINFORCED_CHEST" });
  static DORGESH_KAAN_RICH_CHEST = Object.assign(new ThievingAction(), { __enumName: "DORGESH_KAAN_RICH_CHEST" });
  static HERO = Object.assign(new ThievingAction(), { __enumName: "HERO" });
  static VYRE = Object.assign(new ThievingAction(), { __enumName: "VYRE" });
  static ORE_STALL = Object.assign(new ThievingAction(), { __enumName: "ORE_STALL" });
  static ROGUES_CASTLE_CHEST = Object.assign(new ThievingAction(), { __enumName: "ROGUES_CASTLE_CHEST" });
  static ELF = Object.assign(new ThievingAction(), { __enumName: "ELF" });
  static CANNONBALL_STALL = Object.assign(new ThievingAction(), { __enumName: "CANNONBALL_STALL" });
  static TZHAAR_HUR = Object.assign(new ThievingAction(), { __enumName: "TZHAAR_HUR" });
  name() { return this.__enumName; }
  static values() { return [ThievingAction.MAN_OR_WOMAN, ThievingAction.WINTER_SQIRKJUICE, ThievingAction.VEGETABLE_STALL, ThievingAction.CAKE_STALL, ThievingAction.MONKEY_FOOD_STALL, ThievingAction.TEA_STALL, ThievingAction.CRAFTING_STALL, ThievingAction.MONKEY_GENERAL_STALL, ThievingAction.FARMER, ThievingAction.CHEST_10_COINS, ThievingAction.HAM_MEMBER, ThievingAction.SILK_STALL, ThievingAction.WINE_STALL, ThievingAction.WARRIOR_WOMEN_OR_AL_KHARID_WARRIOR, ThievingAction.FRUIT_STALL, ThievingAction.SPRING_SQIRKJUICE, ThievingAction.SEED_STALL, ThievingAction.NATURE_RUNE_CHEST, ThievingAction.ISLE_OF_SOULS_CHEST, ThievingAction.ROGUE, ThievingAction.RUSTY_CHEST, ThievingAction.FUR_STALL, ThievingAction.CAVE_GOBLIN, ThievingAction.MASTER_FARMER, ThievingAction.GUARD, ThievingAction.FISH_STALL, ThievingAction.CHEST_50_COINS, ThievingAction.BEARDED_POLLNIVNIAN_BANDIT, ThievingAction.FREMENNIK_CITIZEN, ThievingAction.AUTUMN_SQIRKJUICE, ThievingAction.CHEST_STEEL_ARROWTIPS, ThievingAction.CROSSBOW_STALL, ThievingAction.WALL_SAFE, ThievingAction.WEALTHY_CITIZEN, ThievingAction.SILVER_STALL, ThievingAction.DORGESH_KAAN_AVERAGE_CHEST, ThievingAction.DESERT_BANDIT, ThievingAction.TARNISHED_CHEST, ThievingAction.KNIGHT, ThievingAction.POLLNIVNIAN_BANDIT, ThievingAction.PIRATE, ThievingAction.STONE_CHEST, ThievingAction.MAGIC_STALL, ThievingAction.SPICE_STALL, ThievingAction.MENAPHITE_THUG, ThievingAction.YANILLE_WATCHMAN, ThievingAction.SCIMITAR_STALL, ThievingAction.SUMMER_SQIRKJUICE, ThievingAction.PALADIN, ThievingAction.GNOME, ThievingAction.GEM_STALL, ThievingAction.REINFORCED_CHEST, ThievingAction.DORGESH_KAAN_RICH_CHEST, ThievingAction.HERO, ThievingAction.VYRE, ThievingAction.ORE_STALL, ThievingAction.ROGUES_CASTLE_CHEST, ThievingAction.ELF, ThievingAction.CANNONBALL_STALL, ThievingAction.TZHAAR_HUR]; }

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
    if (ThievingAction.__clinitDone) return;
    ThievingAction.__clinitDone = true;
  }

  isMembers(itemManager) {
    return true;
  }

}

