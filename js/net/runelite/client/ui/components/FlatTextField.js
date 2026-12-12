import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { KeyListener } from '../../../../../../tools/runtime/java/awt/event/KeyListener.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorScheme } from '../ColorScheme.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FlatTextField extends JPanel {
  textField;
  backgroundColor = ColorScheme.DARKER_GRAY_COLOR;
  hoverBackgroundColor;
  blocked;

  static __fieldAnns = {
    textField: { type: "JTextField", anns: ["Getter"] },
    backgroundColor: { type: "Color", anns: ["Getter"], ctor: () => Color },
    hoverBackgroundColor: { type: "Color", anns: ["Getter"], ctor: () => Color },
    blocked: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(0, 10, 0, 0));
    (this.textField = new JTextField());
    this.textField.setBorder(null);
    this.textField.setOpaque(false);
    this.textField.setSelectedTextColor(Color.WHITE);
    this.textField.setSelectionColor(ColorScheme.BRAND_ORANGE_TRANSPARENT);
    add(this.textField, BorderLayout.CENTER);
    this.textField.addMouseListener(new (class extends MouseAdapter { mouseEntered(mouseEvent) {
      if (this.blocked)
      {
        return;
      }
      if ((this.hoverBackgroundColor != null))
      {
        this.setBackground(this.hoverBackgroundColor, false);
      }
}
mouseExited(mouseEvent) {
      this.setBackground(this.backgroundColor);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (FlatTextField.__clinitDone) return;
    FlatTextField.__clinitDone = true;
  }

  addActionListener(actionListener) {
    this.textField.addActionListener(actionListener);
  }

  getText() {
    return this.textField.getText();
  }

  setText(text) {
    this.textField.setText(text);
  }

  addKeyListener(keyListener) {
    this.textField.addKeyListener(keyListener);
  }

  removeKeyListener(keyListener) {
    this.textField.removeKeyListener(keyListener);
  }

  setBackground(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Color) return this.setBackground$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Color && typeof __args[1] === 'boolean') return this.setBackground$2(...__args);
    }
  }

  setBackground$1(color) {
    this.setBackground(color, true);
  }

  setBackground$2(color, saveColor) {
    if ((color == null))
    {
      return;
    }
    super.setBackground(color);
    if (saveColor)
    {
      (this.backgroundColor = color);
    }
  }

  requestFocusInWindow() {
    return this.textField.requestFocusInWindow();
  }

  setHoverBackgroundColor(color) {
    if ((color == null))
    {
      return;
    }
    (this.hoverBackgroundColor = color);
  }

  setEditable(editable) {
    (this.blocked = (!editable));
    this.textField.setEditable(editable);
    this.textField.setFocusable(editable);
    if ((!editable))
    {
      super.setBackground(this.backgroundColor);
    }
  }

  getDocument() {
    return this.textField.getDocument();
  }

}

