import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimestampConfig extends Config {
  GROUP = "timestamp";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimestampConfig.__clinitDone) return;
    TimestampConfig.__clinitDone = true;
  }

  opaqueTimestamp() {
  }

  transparentTimestamp() {
  }

  timestampFormat() {
    return "[HH:mm]";
  }

}

