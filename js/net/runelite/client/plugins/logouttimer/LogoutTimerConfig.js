import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LogoutTimerConfig extends Config {
  GROUP = "logouttimer";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LogoutTimerConfig.__clinitDone) return;
    LogoutTimerConfig.__clinitDone = true;
  }

  getIdleTimeout() {
    return 5;
  }

}

