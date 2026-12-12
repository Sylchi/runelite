import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { OverlayMenuEntry } from '../ui/overlay/OverlayMenuEntry.js';
import { InfoBox } from '../ui/overlay/infobox/InfoBox.js';

export class InfoBoxMenuClicked {
  entry;
  infoBox;

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxMenuClicked.__clinitDone) return;
    InfoBoxMenuClicked.__clinitDone = true;
  }

}

