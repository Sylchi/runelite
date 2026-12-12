import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { Keybind } from '../../config/Keybind.js';
import { ModifierlessKeybind } from '../../config/ModifierlessKeybind.js';
import { FontManager } from '../../ui/FontManager.js';

export class HotkeyButton extends JButton {
  value_;

  static __fieldAnns = {
    value_: { type: "Keybind", anns: ["Getter"], ctor: () => Keybind },
  };

  static __ctorParams = {
    2: [{ type: "Keybind", ctor: () => Keybind }, { type: "boolean" }],
  };

  constructor(value_, modifierless) {
    super(...arguments);
    setFocusTraversalKeysEnabled(false);
    setFont(FontManager.getDefaultFont().deriveFont(12));
    this.setValue(value_);
    addMouseListener(new (class extends MouseAdapter { mouseReleased(e) {
      if ((e.getButton() == MouseEvent.BUTTON1))
      {
        this.setValue(Keybind.NOT_SET);
      }
}
 })());
    addKeyListener(new (class extends KeyAdapter { keyPressed(e) {
      if (modifierless)
      {
        this.setValue(new ModifierlessKeybind(e));
      }
      else
      {
        this.setValue(new Keybind(e));
      }
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (HotkeyButton.__clinitDone) return;
    HotkeyButton.__clinitDone = true;
  }

  setValue(value_) {
    if ((value_ == null))
    {
      (value_ = Keybind.NOT_SET);
    }
    (this.value_ = value_);
    setText(value_.toString());
  }

}

