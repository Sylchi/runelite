import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FriendListConfig extends Config {
  GROUP = "friendlist";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendListConfig.__clinitDone) return;
    FriendListConfig.__clinitDone = true;
  }

  showWorldOnLogin() {
    return false;
  }

}

