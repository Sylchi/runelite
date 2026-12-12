import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Nameable } from './Nameable.js';

export class ChatPlayer extends Nameable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatPlayer.__clinitDone) return;
    ChatPlayer.__clinitDone = true;
  }

  getWorld() {
  }

}

