import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DiscordJoinRequest {
  userId;
  username;
  discriminator;
  avatar;

  static __clinitDone = false;
  static __clinit() {
    if (DiscordJoinRequest.__clinitDone) return;
    DiscordJoinRequest.__clinitDone = true;
  }

}

