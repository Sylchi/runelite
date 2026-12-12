import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ColorTileMarker {
  worldPoint;
  color;
  label;

  static __fieldAnns = {
    color: { type: "Color", anns: ["Nullable"], ctor: () => Color },
    label: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ColorTileMarker.__clinitDone) return;
    ColorTileMarker.__clinitDone = true;
  }

}

