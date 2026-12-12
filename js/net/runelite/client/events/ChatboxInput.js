import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatInput } from './ChatInput.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ChatboxInput extends ChatInput {
  value_;
  chatType = 0;

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "Runnable", ctor: () => Runnable }],
  };

  constructor(value_, chatType, resume) {
    super(resume);
    (this.value_ = value_);
    (this.chatType = chatType);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatboxInput.__clinitDone) return;
    ChatboxInput.__clinitDone = true;
  }

}

