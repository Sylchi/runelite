import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { KeyListener as KeyListener_J } from '../../../../../tools/runtime/java/awt/event/KeyListener.js';

export class KeyListener extends KeyListener_J {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (KeyListener.__clinitDone) return;
    KeyListener.__clinitDone = true;
  }

  isEnabledOnLoginScreen() {
    return false;
  }

  focusLost() {
  }

}

