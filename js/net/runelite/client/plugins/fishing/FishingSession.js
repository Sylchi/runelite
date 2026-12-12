import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class FishingSession {
  lastFishCaught;

  getLastFishCaught() {
    return this.lastFishCaught;
  }

  setLastFishCaught(v) {
    this.lastFishCaught = v;
  }

  static __fieldAnns = {
    lastFishCaught: { type: "Instant", anns: ["Getter","Setter"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FishingSession.__clinitDone) return;
    FishingSession.__clinitDone = true;
  }

}

