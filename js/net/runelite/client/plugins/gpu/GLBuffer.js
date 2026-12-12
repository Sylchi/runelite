import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GLBuffer {
  name;
  glBufferId = (-1);
  size = (-1);

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GLBuffer.__clinitDone) return;
    GLBuffer.__clinitDone = true;
  }

}

