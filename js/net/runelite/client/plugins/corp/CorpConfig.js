import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class CorpConfig extends Config {
  GROUP = "corp";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CorpConfig.__clinitDone) return;
    CorpConfig.__clinitDone = true;
  }

  leftClickCore() {
    return true;
  }

  showDamage() {
    return true;
  }

  markDarkCore() {
    return true;
  }

}

