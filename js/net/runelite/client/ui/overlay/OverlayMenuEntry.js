import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class OverlayMenuEntry {
  menuAction;
  option;
  target;
  callback;

  static __fieldAnns = {
    menuAction: { type: "MenuAction", anns: ["Getter"], ctor: () => MenuAction },
    option: { type: "String", anns: ["Getter"], ctor: () => String },
    target: { type: "String", anns: ["Getter"], ctor: () => String },
    callback: { type: "Consumer", anns: ["Nullable"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (OverlayMenuEntry.__clinitDone) return;
    OverlayMenuEntry.__clinitDone = true;
  }

}

