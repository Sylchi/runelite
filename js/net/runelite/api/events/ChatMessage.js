import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatMessageType } from '../ChatMessageType.js';
import { MessageNode } from '../MessageNode.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatMessage {
  messageNode;
  type;
  name;
  message;
  sender;
  timestamp = 0;

  getMessageNode() {
    return this.messageNode;
  }

  setMessageNode(v) {
    this.messageNode = v;
  }

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  getSender() {
    return this.sender;
  }

  setSender(v) {
    this.sender = v;
  }

  getTimestamp() {
    return this.timestamp;
  }

  setTimestamp(v) {
    this.timestamp = v;
  }

  constructor(a0, a1, a2, a3, a4, a5) {
    this.messageNode = a0;
    this.type = a1;
    this.name = a2;
    this.message = a3;
    this.sender = a4;
    this.timestamp = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatMessage.__clinitDone) return;
    ChatMessage.__clinitDone = true;
  }

}

