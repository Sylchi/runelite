import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class XteaKey {
  region = 0;
  keys = 0;

  getRegion() {
    return this.region;
  }

  setRegion(v) {
    this.region = v;
  }

  getKeys() {
    return this.keys;
  }

  setKeys(v) {
    this.keys = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (XteaKey.__clinitDone) return;
    XteaKey.__clinitDone = true;
  }

}

