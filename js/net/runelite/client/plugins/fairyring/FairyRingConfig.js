import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingConfig extends Config {
  CONFIG_GROUP = "fairyrings";
  CONFIG_GROUP_TAGS = "fairyringtags";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRingConfig.__clinitDone) return;
    FairyRingConfig.__clinitDone = true;
  }

}

