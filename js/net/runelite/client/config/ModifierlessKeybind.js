import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Keybind } from './Keybind.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';

export class ModifierlessKeybind extends Keybind {
  static __ctorParams = {
    2: [{ type: "int" }, { type: "int" }],
    1: [{ type: "KeyEvent", ctor: () => KeyEvent }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      super(keyCode, modifiers, true);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof KeyEvent) {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(keyCode, modifiers) {
  }

  __ctor1(e) {
    this.__ctor0(e.getExtendedKeyCode(), e.getModifiersEx());
    this.matches(e);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ModifierlessKeybind.__clinitDone) return;
    ModifierlessKeybind.__clinitDone = true;
  }

  matches(e) {
    return this.matches(e, true);
  }

}

