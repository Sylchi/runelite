import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class NpcInfo {
  hitpoints = 0;

  getHitpoints() {
    return this.hitpoints;
  }

  setHitpoints(v) {
    this.hitpoints = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcInfo.__clinitDone) return;
    NpcInfo.__clinitDone = true;
  }

}

