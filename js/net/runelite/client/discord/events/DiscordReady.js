import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DiscordReady {
  userId;
  username;
  discriminator;
  avatar;

  static __clinitDone = false;
  static __clinit() {
    if (DiscordReady.__clinitDone) return;
    DiscordReady.__clinitDone = true;
  }

}

