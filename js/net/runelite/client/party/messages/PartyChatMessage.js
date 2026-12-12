import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberMessage } from './PartyMemberMessage.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PartyChatMessage extends PartyMemberMessage {
  value_;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyChatMessage.__clinitDone) return;
    PartyChatMessage.__clinitDone = true;
  }

}

