import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TimeFormat } from './TimeFormat.js';
import { TimeStyle } from './TimeStyle.js';
import { Config } from '../../config/Config.js';

export class ReportButtonConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ReportButtonConfig.__clinitDone) return;
    ReportButtonConfig.__clinitDone = true;
  }

  time() {
    return TimeStyle.LOGIN_TIME;
  }

  switchTimeFormat() {
    return TimeFormat.TIME_12H;
  }

}

