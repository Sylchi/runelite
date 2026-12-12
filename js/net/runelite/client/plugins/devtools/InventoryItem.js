import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Item } from '../../../api/Item.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InventoryItem {
  slot = 0;
  item;
  name;
  stackable;

  getSlot() {
    return this.slot;
  }

  setSlot(v) {
    this.slot = v;
  }

  getItem() {
    return this.item;
  }

  setItem(v) {
    this.item = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  isStackable() {
    return this.stackable;
  }

  setStackable(v) {
    this.stackable = v;
  }

  constructor(a0, a1, a2, a3) {
    this.slot = a0;
    this.item = a1;
    this.name = a2;
    this.stackable = a3;
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryItem.__clinitDone) return;
    InventoryItem.__clinitDone = true;
  }

}

