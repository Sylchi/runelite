import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
export class ZMIData {
  tickDelta = 0;
  ardougneMedium;
  level = 0;
  xpGained = 0;
  itemsReceived;
  itemsRemoved;

  getTickDelta() {
    return this.tickDelta;
  }

  setTickDelta(v) {
    this.tickDelta = v;
  }

  isArdougneMedium() {
    return this.ardougneMedium;
  }

  setArdougneMedium(v) {
    this.ardougneMedium = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXpGained() {
    return this.xpGained;
  }

  setXpGained(v) {
    this.xpGained = v;
  }

  getItemsReceived() {
    return this.itemsReceived;
  }

  setItemsReceived(v) {
    this.itemsReceived = v;
  }

  getItemsRemoved() {
    return this.itemsRemoved;
  }

  setItemsRemoved(v) {
    this.itemsRemoved = v;
  }

  constructor(a0, a1, a2, a3, a4, a5) {
    this.tickDelta = a0;
    this.ardougneMedium = a1;
    this.level = a2;
    this.xpGained = a3;
    this.itemsReceived = a4;
    this.itemsRemoved = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ZMIData.__clinitDone) return;
    ZMIData.__clinitDone = true;
  }

}

