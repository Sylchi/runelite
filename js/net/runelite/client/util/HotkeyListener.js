import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { KeyEvent } from '../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Keybind } from '../config/Keybind.js';
import { KeyListener } from '../input/KeyListener.js';

export class HotkeyListener {
  keybind;
  isPressed = false;
  isConsumingTyped = false;
  enabledOnLoginScreen;

  static __fieldAnns = {
    enabledOnLoginScreen: { type: "boolean", anns: ["Setter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HotkeyListener.__clinitDone) return;
    HotkeyListener.__clinitDone = true;
  }

  isEnabledOnLoginScreen() {
    return this.enabledOnLoginScreen;
  }

  focusLost() {
    if ((!this.isPressed))
    {
      return;
    }
    (this.isPressed = false);
    (this.isConsumingTyped = false);
    this.hotkeyReleased();
  }

  keyTyped(e) {
    if (this.isConsumingTyped)
    {
      e.consume();
    }
  }

  keyPressed(e) {
    if (this.keybind.get_().matches(e))
    {
      let wasPressed = this.isPressed;
      (this.isPressed = true);
      if ((!wasPressed))
      {
        this.hotkeyPressed();
      }
      if ((Keybind.getModifierForKeyCode(e.getKeyCode()) == null))
      {
        (this.isConsumingTyped = true);
        e.consume();
      }
    }
  }

  keyReleased(e) {
    if ((this.keybind.get_().matches(e) && this.isPressed))
    {
      (this.isPressed = false);
      (this.isConsumingTyped = false);
      this.hotkeyReleased();
    }
  }

  hotkeyPressed() {
  }

  hotkeyReleased() {
  }

}

