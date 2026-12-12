import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ChatInput } from './ChatInput.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PrivateMessageInput extends ChatInput {
  target;
  message;

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "Runnable", ctor: () => Runnable }],
  };

  constructor(target, message, resume) {
    super(resume);
    (this.target = target);
    (this.message = message);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrivateMessageInput.__clinitDone) return;
    PrivateMessageInput.__clinitDone = true;
  }

}

