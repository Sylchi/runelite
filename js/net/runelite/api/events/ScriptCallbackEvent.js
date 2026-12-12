import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Script } from '../Script.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ScriptCallbackEvent {
  script;
  eventName;

  getScript() {
    return this.script;
  }

  setScript(v) {
    this.script = v;
  }

  getEventName() {
    return this.eventName;
  }

  setEventName(v) {
    this.eventName = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptCallbackEvent.__clinitDone) return;
    ScriptCallbackEvent.__clinitDone = true;
  }

}

