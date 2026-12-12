import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MessageNode } from '../../../api/MessageNode.js';

export class MemberJoinMessage {
  messageNode;
  getMessageId = 0;
  tick = 0;

  static __clinitDone = false;
  static __clinit() {
    if (MemberJoinMessage.__clinitDone) return;
    MemberJoinMessage.__clinitDone = true;
  }

}

