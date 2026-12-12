import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LootTrackerItem {
  id = 0;
  name;
  quantity = 0;
  gePrice;
  haPrice = 0;
  ignored;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  getGePrice() {
    return this.gePrice;
  }

  setGePrice(v) {
    this.gePrice = v;
  }

  getHaPrice() {
    return this.haPrice;
  }

  setHaPrice(v) {
    this.haPrice = v;
  }

  isIgnored() {
    return this.ignored;
  }

  setIgnored(v) {
    this.ignored = v;
  }

  static __fieldAnns = {
    ignored: { type: "boolean", anns: ["Setter"] },
  };

  constructor(a0, a1, a2, a3, a4, a5) {
    this.id = a0;
    this.name = a1;
    this.quantity = a2;
    this.gePrice = a3;
    this.haPrice = a4;
    this.ignored = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerItem.__clinitDone) return;
    LootTrackerItem.__clinitDone = true;
  }

  getTotalGePrice() {
    return (this.gePrice * this.quantity);
  }

  getTotalHaPrice() {
    return (this.haPrice * this.quantity);
  }

}

