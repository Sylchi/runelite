import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ClanChannel } from '../clan/ClanChannel.js';

export class ClanChannelChanged {
  clanChannel;
  clanId = 0;
  guest;

  static __fieldAnns = {
    clanChannel: { type: "ClanChannel", anns: ["Nullable"] },
    clanId: { type: "int", anns: ["MagicConstant(valuesFromClass=ClanID.class)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClanChannelChanged.__clinitDone) return;
    ClanChannelChanged.__clinitDone = true;
  }

}

