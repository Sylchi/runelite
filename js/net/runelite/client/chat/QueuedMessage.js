import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatMessageType } from '../../api/ChatMessageType.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class QueuedMessage {
  type;
  value_;
  name;
  sender;
  runeLiteFormattedMessage;
  timestamp = 0;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  getValue() {
    return this.value_;
  }

  setValue(v) {
    this.value_ = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getSender() {
    return this.sender;
  }

  setSender(v) {
    this.sender = v;
  }

  getRuneLiteFormattedMessage() {
    return this.runeLiteFormattedMessage;
  }

  setRuneLiteFormattedMessage(v) {
    this.runeLiteFormattedMessage = v;
  }

  getTimestamp() {
    return this.timestamp;
  }

  setTimestamp(v) {
    this.timestamp = v;
  }

  static __fieldAnns = {
    type: { type: "ChatMessageType", anns: ["NonNull"], ctor: () => ChatMessageType },
  };

  static __clinitDone = false;
  static __clinit() {
    if (QueuedMessage.__clinitDone) return;
    QueuedMessage.__clinitDone = true;
  }

}

