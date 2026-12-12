import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { PartyMemberMessage } from '../../../party/messages/PartyMemberMessage.js';

export class TilePing extends PartyMemberMessage {
  point;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TilePing.__clinitDone) return;
    TilePing.__clinitDone = true;
  }

}

