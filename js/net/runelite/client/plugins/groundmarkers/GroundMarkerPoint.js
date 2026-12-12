import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GroundMarkerPoint {
  regionId = 0;
  regionX = 0;
  regionY = 0;
  z = 0;
  color;
  label;

  static __fieldAnns = {
    color: { type: "Color", anns: ["Nullable"], ctor: () => Color },
    label: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerPoint.__clinitDone) return;
    GroundMarkerPoint.__clinitDone = true;
  }

}

