import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Structure } from '../../../../../../../tools/runtime/com/sun/jna/Structure.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';

export class Timeval extends Structure {
  tv_sec;
  tv_usec;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Timeval.__clinitDone) return;
    Timeval.__clinitDone = true;
  }

  getFieldOrder() {
    return Arrays.asList("tv_sec", "tv_usec");
  }

}

