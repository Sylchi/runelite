import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';

export class Profiles {
  profiles;

  getProfiles() {
    return this.profiles;
  }

  setProfiles(v) {
    this.profiles = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Profiles.__clinitDone) return;
    Profiles.__clinitDone = true;
  }

}

