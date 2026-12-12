import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class GrandExchangeSearched {
  consumed;

  isConsumed() {
    return this.consumed;
  }

  setConsumed(v) {
    this.consumed = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeSearched.__clinitDone) return;
    GrandExchangeSearched.__clinitDone = true;
  }

  consume() {
    (this.consumed = true);
  }

}

