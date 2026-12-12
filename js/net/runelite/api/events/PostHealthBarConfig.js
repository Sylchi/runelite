import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HealthBarConfig } from '../HealthBarConfig.js';

export class PostHealthBarConfig {
  healthBarConfig;

  getHealthBarConfig() {
    return this.healthBarConfig;
  }

  setHealthBarConfig(v) {
    this.healthBarConfig = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PostHealthBarConfig.__clinitDone) return;
    PostHealthBarConfig.__clinitDone = true;
  }

}

