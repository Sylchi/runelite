import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { InputEvent } from '../../../../../../tools/runtime/java/awt/event/InputEvent.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';

export class ChatCommandsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ChatCommandsConfig.__clinitDone) return;
    ChatCommandsConfig.__clinitDone = true;
  }

  price() {
    return true;
  }

  lvl() {
    return true;
  }

  clue() {
    return true;
  }

  killcount() {
    return true;
  }

  qp() {
    return true;
  }

  pb() {
    return true;
  }

  gc() {
    return true;
  }

  duels() {
    return true;
  }

  bh() {
    return true;
  }

  bhRogue() {
    return true;
  }

  lms() {
    return true;
  }

  lp() {
    return true;
  }

  sw() {
    return true;
  }

  pets() {
    return true;
  }

  ca() {
    return true;
  }

  clog() {
    return true;
  }

  clearSingleWord() {
    return new Keybind(KeyEvent.VK_BACK_SPACE, InputEvent.CTRL_DOWN_MASK);
  }

  clearChatBox() {
    return Keybind.NOT_SET;
  }

}

