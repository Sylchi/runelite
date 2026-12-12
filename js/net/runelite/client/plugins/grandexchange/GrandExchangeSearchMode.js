import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class GrandExchangeSearchMode {
  static DEFAULT = Object.assign(new GrandExchangeSearchMode(), { __enumName: "DEFAULT" });
  static FUZZY_FALLBACK = Object.assign(new GrandExchangeSearchMode(), { __enumName: "FUZZY_FALLBACK" });
  static FUZZY_ONLY = Object.assign(new GrandExchangeSearchMode(), { __enumName: "FUZZY_ONLY" });
  name() { return this.__enumName; }
  static values() { return [GrandExchangeSearchMode.DEFAULT, GrandExchangeSearchMode.FUZZY_FALLBACK, GrandExchangeSearchMode.FUZZY_ONLY]; }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeSearchMode.__clinitDone) return;
    GrandExchangeSearchMode.__clinitDone = true;
  }

}

