import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Djb2 {
  static __clinitDone = false;
  static __clinit() {
    if (Djb2.__clinitDone) return;
    Djb2.__clinitDone = true;
  }

  static hash(str) {
    Djb2.__clinit();
    let hash = 0;
    for (let i = 0; (i < str.length); (i++))
    {
      (hash = (str.charCodeAt(i) + ((hash << 5) - hash)));
    }
    return hash;
  }

}

