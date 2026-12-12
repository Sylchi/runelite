import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LowMemoryConfig extends Config {
  GROUP = "lowmemory";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LowMemoryConfig.__clinitDone) return;
    LowMemoryConfig.__clinitDone = true;
  }

  lowDetail() {
    return true;
  }

  hideLowerPlanes() {
    return false;
  }

}

