import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ItemHighlightMode {
  static NONE = Object.assign(new ItemHighlightMode(), { __enumName: "NONE" });
  static OVERLAY = Object.assign(new ItemHighlightMode(), { __enumName: "OVERLAY" });
  static MENU = Object.assign(new ItemHighlightMode(), { __enumName: "MENU" });
  static BOTH = Object.assign(new ItemHighlightMode(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [ItemHighlightMode.NONE, ItemHighlightMode.OVERLAY, ItemHighlightMode.MENU, ItemHighlightMode.BOTH]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemHighlightMode.__clinitDone) return;
    ItemHighlightMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

export const MENU = ItemHighlightMode.MENU;
export const NONE = ItemHighlightMode.NONE;

