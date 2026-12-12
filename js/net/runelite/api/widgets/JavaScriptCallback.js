import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ScriptEvent } from '../ScriptEvent.js';

export class JavaScriptCallback {
  static __clinitDone = false;
  static __clinit() {
    if (JavaScriptCallback.__clinitDone) return;
    JavaScriptCallback.__clinitDone = true;
  }

  run(event) {
  }

}

