import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { CharMatcher } from '../../../../../tools/runtime/com/google/common/base/CharMatcher.js';

export class JagexPrintableCharMatcher extends CharMatcher {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (JagexPrintableCharMatcher.__clinitDone) return;
    JagexPrintableCharMatcher.__clinitDone = true;
  }

  matches(c) {
    return ((((c >= 32) && (c <= 126)) || (c == 128)) || ((c >= 160) && (c <= 255)));
  }

}

