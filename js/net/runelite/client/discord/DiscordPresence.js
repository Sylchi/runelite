import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class DiscordPresence {
  state;
  details;
  startTimestamp;
  endTimestamp;
  largeImageKey;
  largeImageText;
  smallImageKey;
  smallImageText;
  partyId;
  partySize = 0;
  partyMax = 0;
  matchSecret;
  joinSecret;
  spectateSecret;
  instance;

  static __clinitDone = false;
  static __clinit() {
    if (DiscordPresence.__clinitDone) return;
    DiscordPresence.__clinitDone = true;
  }

}

