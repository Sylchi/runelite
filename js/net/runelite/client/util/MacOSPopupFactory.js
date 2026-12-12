import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';

export class MacOSPopupFactory extends PopupFactory {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MacOSPopupFactory.__clinitDone) return;
    MacOSPopupFactory.__clinitDone = true;
  }

  getPopup(owner, contents, x, y, isHeavyWeightPopup) {
    return super.getPopup(owner, contents, x, y, true);
  }

}

