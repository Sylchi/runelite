import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class FriendNotesConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FriendNotesConfig.__clinitDone) return;
    FriendNotesConfig.__clinitDone = true;
  }

  showIcons() {
    return true;
  }

}

