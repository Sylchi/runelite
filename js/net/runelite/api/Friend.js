import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ChatPlayer } from './ChatPlayer.js';

export class Friend extends ChatPlayer {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Friend.__clinitDone) return;
    Friend.__clinitDone = true;
  }

}

