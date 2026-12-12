import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class VerificationException extends Exception {
  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
    1: [{ type: "Throwable" }],
    2: [{ type: "String", ctor: () => String }, { type: "Throwable" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      super(message);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 1) {
      super(cause);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'string') {
      super(message, cause);
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(message) {
  }

  __ctor1(cause) {
  }

  __ctor2(message, cause) {
  }

  static __clinitDone = false;
  static __clinit() {
    if (VerificationException.__clinitDone) return;
    VerificationException.__clinitDone = true;
  }

}

