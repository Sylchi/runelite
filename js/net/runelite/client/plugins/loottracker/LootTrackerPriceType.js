import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class LootTrackerPriceType {
  static GRAND_EXCHANGE = Object.assign(new LootTrackerPriceType(), { __enumName: "GRAND_EXCHANGE" });
  static HIGH_ALCHEMY = Object.assign(new LootTrackerPriceType(), { __enumName: "HIGH_ALCHEMY" });
  name() { return this.__enumName; }
  static values() { return [LootTrackerPriceType.GRAND_EXCHANGE, LootTrackerPriceType.HIGH_ALCHEMY]; }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerPriceType.__clinitDone) return;
    LootTrackerPriceType.__clinitDone = true;
  }

}

