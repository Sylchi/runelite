import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../Actor.js';
import { Hitsplat } from '../Hitsplat.js';

export class HitsplatApplied {
  actor;
  hitsplat;

  getActor() {
    return this.actor;
  }

  setActor(v) {
    this.actor = v;
  }

  getHitsplat() {
    return this.hitsplat;
  }

  setHitsplat(v) {
    this.hitsplat = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (HitsplatApplied.__clinitDone) return;
    HitsplatApplied.__clinitDone = true;
  }

}

