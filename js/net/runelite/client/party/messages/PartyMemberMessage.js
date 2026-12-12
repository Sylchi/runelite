import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMessage } from './PartyMessage.js';

export class PartyMemberMessage extends PartyMessage {
  memberId;

  getMemberId() {
    return this.memberId;
  }

  setMemberId(v) {
    this.memberId = v;
  }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyMemberMessage.__clinitDone) return;
    PartyMemberMessage.__clinitDone = true;
  }

}

