import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TwitchListener {
  static __clinitDone = false;
  static __clinit() {
    if (TwitchListener.__clinitDone) return;
    TwitchListener.__clinitDone = true;
  }

  privmsg(source, tags, message) {
  }

  roomstate(tags) {
  }

  usernotice(tags, message) {
  }

}

