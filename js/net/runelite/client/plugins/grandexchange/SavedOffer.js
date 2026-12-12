import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeOfferState } from '../../../api/GrandExchangeOfferState.js';

export class SavedOffer {
  itemId = 0;
  quantitySold = 0;
  totalQuantity = 0;
  price;
  spent;
  state;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getQuantitySold() {
    return this.quantitySold;
  }

  setQuantitySold(v) {
    this.quantitySold = v;
  }

  getTotalQuantity() {
    return this.totalQuantity;
  }

  setTotalQuantity(v) {
    this.totalQuantity = v;
  }

  getPrice() {
    return this.price;
  }

  setPrice(v) {
    this.price = v;
  }

  getSpent() {
    return this.spent;
  }

  setSpent(v) {
    this.spent = v;
  }

  getState() {
    return this.state;
  }

  setState(v) {
    this.state = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SavedOffer.__clinitDone) return;
    SavedOffer.__clinitDone = true;
  }

}

