import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ScriptEvent } from '../ScriptEvent.js';

export class ScriptPreFired {
  scriptId = 0;
  scriptEvent;

  getScriptId() {
    return this.scriptId;
  }

  setScriptId(v) {
    this.scriptId = v;
  }

  getScriptEvent() {
    return this.scriptEvent;
  }

  setScriptEvent(v) {
    this.scriptEvent = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptPreFired.__clinitDone) return;
    ScriptPreFired.__clinitDone = true;
  }

}

