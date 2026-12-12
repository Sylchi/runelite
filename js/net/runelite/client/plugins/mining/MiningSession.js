import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class MiningSession {
  lastMined;

  static __fieldAnns = {
    lastMined: { type: "Instant", anns: ["Getter"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MiningSession.__clinitDone) return;
    MiningSession.__clinitDone = true;
  }

  setLastMined() {
    (this.lastMined = Instant.now());
  }

}

