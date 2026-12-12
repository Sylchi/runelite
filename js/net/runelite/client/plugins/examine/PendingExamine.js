import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';

export class PendingExamine {
  responseType;
  id = 0;
  quantity = 0;

  getResponseType() {
    return this.responseType;
  }

  setResponseType(v) {
    this.responseType = v;
  }

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getQuantity() {
    return this.quantity;
  }

  setQuantity(v) {
    this.quantity = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PendingExamine.__clinitDone) return;
    PendingExamine.__clinitDone = true;
  }

}

