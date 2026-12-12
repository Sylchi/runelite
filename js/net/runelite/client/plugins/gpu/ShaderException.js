import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ShaderException extends RuntimeException {
  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(message) {
    super(message);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShaderException.__clinitDone) return;
    ShaderException.__clinitDone = true;
  }

}

