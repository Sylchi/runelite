import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ChatMessageData {
  message;
  type;

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  constructor(a0, a1) {
    this.message = a0;
    this.type = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessageData.__clinitDone) return;
    ChatMessageData.__clinitDone = true;
  }

}

