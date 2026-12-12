import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';

export class MiningAction {
  static CLAY = Object.assign(new MiningAction(), { __enumName: "CLAY" });
  static RUNE_ESSENCE = Object.assign(new MiningAction(), { __enumName: "RUNE_ESSENCE" });
  static COPPER_ORE = Object.assign(new MiningAction(), { __enumName: "COPPER_ORE" });
  static TIN_ORE = Object.assign(new MiningAction(), { __enumName: "TIN_ORE" });
  static LIMESTONE = Object.assign(new MiningAction(), { __enumName: "LIMESTONE" });
  static BARRONITE_SHARDS = Object.assign(new MiningAction(), { __enumName: "BARRONITE_SHARDS" });
  static BARRONITE_DEPOSIT = Object.assign(new MiningAction(), { __enumName: "BARRONITE_DEPOSIT" });
  static IRON_ORE = Object.assign(new MiningAction(), { __enumName: "IRON_ORE" });
  static SILVER_ORE = Object.assign(new MiningAction(), { __enumName: "SILVER_ORE" });
  static LEAD_ORE = Object.assign(new MiningAction(), { __enumName: "LEAD_ORE" });
  static PURE_ESSENCE = Object.assign(new MiningAction(), { __enumName: "PURE_ESSENCE" });
  static COAL = Object.assign(new MiningAction(), { __enumName: "COAL" });
  static SANDSTONE_1KG = Object.assign(new MiningAction(), { __enumName: "SANDSTONE_1KG" });
  static SANDSTONE_2KG = Object.assign(new MiningAction(), { __enumName: "SANDSTONE_2KG" });
  static SANDSTONE_5KG = Object.assign(new MiningAction(), { __enumName: "SANDSTONE_5KG" });
  static SANDSTONE_10KG = Object.assign(new MiningAction(), { __enumName: "SANDSTONE_10KG" });
  static DENSE_ESSENCE_BLOCK = Object.assign(new MiningAction(), { __enumName: "DENSE_ESSENCE_BLOCK" });
  static GEM_ROCKS = Object.assign(new MiningAction(), { __enumName: "GEM_ROCKS" });
  static GOLD_ORE = Object.assign(new MiningAction(), { __enumName: "GOLD_ORE" });
  static CALCIFIED_ROCKS = Object.assign(new MiningAction(), { __enumName: "CALCIFIED_ROCKS" });
  static GRANITE_500G = Object.assign(new MiningAction(), { __enumName: "GRANITE_500G" });
  static GRANITE_2KG = Object.assign(new MiningAction(), { __enumName: "GRANITE_2KG" });
  static GRANITE_5KG = Object.assign(new MiningAction(), { __enumName: "GRANITE_5KG" });
  static RUBIUM_SPLINTERS = Object.assign(new MiningAction(), { __enumName: "RUBIUM_SPLINTERS" });
  static MITHRIL_ORE = Object.assign(new MiningAction(), { __enumName: "MITHRIL_ORE" });
  static SOFT_CLAY = Object.assign(new MiningAction(), { __enumName: "SOFT_CLAY" });
  static ADAMANTITE_ORE = Object.assign(new MiningAction(), { __enumName: "ADAMANTITE_ORE" });
  static NICKEL_ORE = Object.assign(new MiningAction(), { __enumName: "NICKEL_ORE" });
  static RUNITE_ORE = Object.assign(new MiningAction(), { __enumName: "RUNITE_ORE" });
  static AMETHYST = Object.assign(new MiningAction(), { __enumName: "AMETHYST" });
  name() { return this.__enumName; }
  static values() { return [MiningAction.CLAY, MiningAction.RUNE_ESSENCE, MiningAction.COPPER_ORE, MiningAction.TIN_ORE, MiningAction.LIMESTONE, MiningAction.BARRONITE_SHARDS, MiningAction.BARRONITE_DEPOSIT, MiningAction.IRON_ORE, MiningAction.SILVER_ORE, MiningAction.LEAD_ORE, MiningAction.PURE_ESSENCE, MiningAction.COAL, MiningAction.SANDSTONE_1KG, MiningAction.SANDSTONE_2KG, MiningAction.SANDSTONE_5KG, MiningAction.SANDSTONE_10KG, MiningAction.DENSE_ESSENCE_BLOCK, MiningAction.GEM_ROCKS, MiningAction.GOLD_ORE, MiningAction.CALCIFIED_ROCKS, MiningAction.GRANITE_500G, MiningAction.GRANITE_2KG, MiningAction.GRANITE_5KG, MiningAction.RUBIUM_SPLINTERS, MiningAction.MITHRIL_ORE, MiningAction.SOFT_CLAY, MiningAction.ADAMANTITE_ORE, MiningAction.NICKEL_ORE, MiningAction.RUNITE_ORE, MiningAction.AMETHYST]; }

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
    if (MiningAction.__clinitDone) return;
    MiningAction.__clinitDone = true;
  }

}

