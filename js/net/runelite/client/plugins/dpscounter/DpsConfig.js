import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class DpsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DpsConfig.__clinitDone) return;
    DpsConfig.__clinitDone = true;
  }

  showDamage() {
    return false;
  }

  autopause() {
    return false;
  }

  autoreset() {
    return false;
  }

  bossDamage() {
    return false;
  }

}

