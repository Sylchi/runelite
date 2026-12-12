import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class BarsOres {
  static COPPER_ORE = Object.assign(new BarsOres(), { __enumName: "COPPER_ORE" });
  static TIN_ORE = Object.assign(new BarsOres(), { __enumName: "TIN_ORE" });
  static IRON_ORE = Object.assign(new BarsOres(), { __enumName: "IRON_ORE" });
  static COAL = Object.assign(new BarsOres(), { __enumName: "COAL" });
  static MITHRIL_ORE = Object.assign(new BarsOres(), { __enumName: "MITHRIL_ORE" });
  static ADAMANTITE_ORE = Object.assign(new BarsOres(), { __enumName: "ADAMANTITE_ORE" });
  static RUNITE_ORE = Object.assign(new BarsOres(), { __enumName: "RUNITE_ORE" });
  static SILVER_ORE = Object.assign(new BarsOres(), { __enumName: "SILVER_ORE" });
  static GOLD_ORE = Object.assign(new BarsOres(), { __enumName: "GOLD_ORE" });
  static LEAD_ORE = Object.assign(new BarsOres(), { __enumName: "LEAD_ORE" });
  static NICKEL_ORE = Object.assign(new BarsOres(), { __enumName: "NICKEL_ORE" });
  static BRONZE_BAR = Object.assign(new BarsOres(), { __enumName: "BRONZE_BAR" });
  static IRON_BAR = Object.assign(new BarsOres(), { __enumName: "IRON_BAR" });
  static STEEL_BAR = Object.assign(new BarsOres(), { __enumName: "STEEL_BAR" });
  static MITHRIL_BAR = Object.assign(new BarsOres(), { __enumName: "MITHRIL_BAR" });
  static ADAMANTITE_BAR = Object.assign(new BarsOres(), { __enumName: "ADAMANTITE_BAR" });
  static RUNITE_BAR = Object.assign(new BarsOres(), { __enumName: "RUNITE_BAR" });
  static SILVER_BAR = Object.assign(new BarsOres(), { __enumName: "SILVER_BAR" });
  static GOLD_BAR = Object.assign(new BarsOres(), { __enumName: "GOLD_BAR" });
  static LEAD_BAR = Object.assign(new BarsOres(), { __enumName: "LEAD_BAR" });
  static CUPRONICKEL_BAR = Object.assign(new BarsOres(), { __enumName: "CUPRONICKEL_BAR" });
  name() { return this.__enumName; }
  static values() { return [BarsOres.COPPER_ORE, BarsOres.TIN_ORE, BarsOres.IRON_ORE, BarsOres.COAL, BarsOres.MITHRIL_ORE, BarsOres.ADAMANTITE_ORE, BarsOres.RUNITE_ORE, BarsOres.SILVER_ORE, BarsOres.GOLD_ORE, BarsOres.LEAD_ORE, BarsOres.NICKEL_ORE, BarsOres.BRONZE_BAR, BarsOres.IRON_BAR, BarsOres.STEEL_BAR, BarsOres.MITHRIL_BAR, BarsOres.ADAMANTITE_BAR, BarsOres.RUNITE_BAR, BarsOres.SILVER_BAR, BarsOres.GOLD_BAR, BarsOres.LEAD_BAR, BarsOres.CUPRONICKEL_BAR]; }

  varbit = 0;
  itemID = 0;

  getVarbit() {
    return this.varbit;
  }

  setVarbit(v) {
    this.varbit = v;
  }

  getItemID() {
    return this.itemID;
  }

  setItemID(v) {
    this.itemID = v;
  }

  static __fieldAnns = {
    varbit: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
  };

  constructor(a0, a1) {
    this.varbit = a0;
    this.itemID = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarsOres.__clinitDone) return;
    BarsOres.__clinitDone = true;
  }

}

