import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Overlay } from '../ui/overlay/Overlay.js';
import { OverlayMenuEntry } from '../ui/overlay/OverlayMenuEntry.js';

export class OverlayMenuClicked {
  entry;
  overlay;

  static __clinitDone = false;
  static __clinit() {
    if (OverlayMenuClicked.__clinitDone) return;
    OverlayMenuClicked.__clinitDone = true;
  }

}

