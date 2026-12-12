import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class Trade {
  buy;
  itemId = 0;
  quantity = 0;
  price;
  time;

  isBuy() {
    return this.buy;
  }

  setBuy(v) {
    this.buy = v;
  }

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  getPrice() {
    return this.price;
  }

  setPrice(v) {
    this.price = v;
  }

  getTime() {
    return this.time;
  }

  setTime(v) {
    this.time = v;
  }

  static __fieldAnns = {
    buy: { type: "boolean", anns: ["SerializedName(b)"] },
    itemId: { type: "int", anns: ["SerializedName(i)"] },
    quantity: { type: "int", anns: ["SerializedName(q)"] },
    price: { type: "long", anns: ["SerializedName(p)"] },
    time: { type: "Instant", anns: ["SerializedName(t)"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Trade.__clinitDone) return;
    Trade.__clinitDone = true;
  }

}

