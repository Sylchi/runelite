import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class ItemQuantityMode {
  static __f_NEVER_done = false;
  static get NEVER() {
    if (!ItemQuantityMode.__f_NEVER_done) { ItemQuantityMode.__f_NEVER_done = true; ItemQuantityMode.__f_NEVER = 0; }
    return ItemQuantityMode.__f_NEVER;
  }
  static set NEVER(v) { ItemQuantityMode.__f_NEVER = v; ItemQuantityMode.__f_NEVER_done = true; }
  static __f_ALWAYS_done = false;
  static get ALWAYS() {
    if (!ItemQuantityMode.__f_ALWAYS_done) { ItemQuantityMode.__f_ALWAYS_done = true; ItemQuantityMode.__f_ALWAYS = 1; }
    return ItemQuantityMode.__f_ALWAYS;
  }
  static set ALWAYS(v) { ItemQuantityMode.__f_ALWAYS = v; ItemQuantityMode.__f_ALWAYS_done = true; }
  static __f_STACKABLE_done = false;
  static get STACKABLE() {
    if (!ItemQuantityMode.__f_STACKABLE_done) { ItemQuantityMode.__f_STACKABLE_done = true; ItemQuantityMode.__f_STACKABLE = 2; }
    return ItemQuantityMode.__f_STACKABLE;
  }
  static set STACKABLE(v) { ItemQuantityMode.__f_STACKABLE = v; ItemQuantityMode.__f_STACKABLE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ItemQuantityMode.__clinitDone) return;
    ItemQuantityMode.__clinitDone = true;
  }

}

