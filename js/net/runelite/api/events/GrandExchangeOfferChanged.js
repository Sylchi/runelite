import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GrandExchangeOffer } from '../GrandExchangeOffer.js';

export class GrandExchangeOfferChanged {
  offer;
  slot = 0;

  getOffer() {
    return this.offer;
  }

  setOffer(v) {
    this.offer = v;
  }

  getSlot() {
    return this.slot;
  }

  setSlot(v) {
    this.slot = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeOfferChanged.__clinitDone) return;
    GrandExchangeOfferChanged.__clinitDone = true;
  }

}

