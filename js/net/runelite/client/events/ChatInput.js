import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class ChatInput {
  resume;
  consumed;

  static __fieldAnns = {
    consumed: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "Runnable", ctor: () => Runnable }],
  };

  constructor(resume) {
    (this.resume = resume);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatInput.__clinitDone) return;
    ChatInput.__clinitDone = true;
  }

  resume() {
    this.resume.run();
  }

  consume() {
    (this.consumed = true);
  }

}

