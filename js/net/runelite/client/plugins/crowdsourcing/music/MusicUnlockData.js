import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MusicUnlockData {
  location;
  isInInstance;
  message;

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  isIsInInstance() {
    return this.isInInstance;
  }

  setIsInInstance(v) {
    this.isInInstance = v;
  }

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  constructor(a0, a1, a2) {
    this.location = a0;
    this.isInInstance = a1;
    this.message = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MusicUnlockData.__clinitDone) return;
    MusicUnlockData.__clinitDone = true;
  }

}

