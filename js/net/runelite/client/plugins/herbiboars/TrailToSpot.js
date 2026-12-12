import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';

export class TrailToSpot {
  varbitId = 0;
  value_ = 0;
  footprint = 0;

  static __fieldAnns = {
    varbitId: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TrailToSpot.__clinitDone) return;
    TrailToSpot.__clinitDone = true;
  }

  getFootprintIds() {
    return ImmutableSet.of_(this.footprint, (this.footprint + 1));
  }

}

