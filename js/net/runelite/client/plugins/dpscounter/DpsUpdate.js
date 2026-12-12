import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberMessage } from '../../party/messages/PartyMemberMessage.js';

export class DpsUpdate extends PartyMemberMessage {
  hit = 0;
  isBoss;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DpsUpdate.__clinitDone) return;
    DpsUpdate.__clinitDone = true;
  }

}

