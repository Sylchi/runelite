import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberMessage } from '../../party/messages/PartyMemberMessage.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DiscordUserInfo extends PartyMemberMessage {
  userId;
  username;
  discriminator;
  avatarId;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordUserInfo.__clinitDone) return;
    DiscordUserInfo.__clinitDone = true;
  }

}

