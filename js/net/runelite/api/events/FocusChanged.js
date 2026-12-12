import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class FocusChanged {
  focused;

  isFocused() {
    return this.focused;
  }

  setFocused(v) {
    this.focused = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FocusChanged.__clinitDone) return;
    FocusChanged.__clinitDone = true;
  }

}

