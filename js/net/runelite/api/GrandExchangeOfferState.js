import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class GrandExchangeOfferState {
  static EMPTY = Object.assign(new GrandExchangeOfferState(), { __enumName: "EMPTY" });
  static CANCELLED_BUY = Object.assign(new GrandExchangeOfferState(), { __enumName: "CANCELLED_BUY" });
  static CANCELLED_SELL = Object.assign(new GrandExchangeOfferState(), { __enumName: "CANCELLED_SELL" });
  static BUYING = Object.assign(new GrandExchangeOfferState(), { __enumName: "BUYING" });
  static BOUGHT = Object.assign(new GrandExchangeOfferState(), { __enumName: "BOUGHT" });
  static SELLING = Object.assign(new GrandExchangeOfferState(), { __enumName: "SELLING" });
  static SOLD = Object.assign(new GrandExchangeOfferState(), { __enumName: "SOLD" });
  name() { return this.__enumName; }
  static values() { return [GrandExchangeOfferState.EMPTY, GrandExchangeOfferState.CANCELLED_BUY, GrandExchangeOfferState.CANCELLED_SELL, GrandExchangeOfferState.BUYING, GrandExchangeOfferState.BOUGHT, GrandExchangeOfferState.SELLING, GrandExchangeOfferState.SOLD]; }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeOfferState.__clinitDone) return;
    GrandExchangeOfferState.__clinitDone = true;
  }

}

export const BOUGHT = GrandExchangeOfferState.BOUGHT;
export const BUYING = GrandExchangeOfferState.BUYING;
export const CANCELLED_BUY = GrandExchangeOfferState.CANCELLED_BUY;
export const CANCELLED_SELL = GrandExchangeOfferState.CANCELLED_SELL;
export const EMPTY = GrandExchangeOfferState.EMPTY;

