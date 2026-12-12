import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClanChannel } from '../clan/ClanChannel.js';
import { ClanChannelMember } from '../clan/ClanChannelMember.js';

export class ClanMemberLeft {
  clanChannel;
  clanMember;

  static __clinitDone = false;
  static __clinit() {
    if (ClanMemberLeft.__clinitDone) return;
    ClanMemberLeft.__clinitDone = true;
  }

}

