import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { JShadowedLabelUI } from './JShadowedLabelUI.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class JShadowedLabel extends JLabel {
  shadow = Color.BLACK;
  shadowSize = new Point(1, 1);

  static __fieldAnns = {
    shadow: { type: "Color", anns: ["Getter"], ctor: () => Color },
    shadowSize: { type: "Point", anns: ["Getter"], ctor: () => Point },
  };

  static __ctorParams = {
    0: [],
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string') {
      super(str);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
    setUI(new JShadowedLabelUI());
  }

  __ctor1(str) {
    setUI(new JShadowedLabelUI());
  }

  static __clinitDone = false;
  static __clinit() {
    if (JShadowedLabel.__clinitDone) return;
    JShadowedLabel.__clinitDone = true;
  }

  setShadow(shadow) {
    (this.shadow = shadow);
    repaint();
  }

  setShadowSize(newSize) {
    (this.shadowSize = newSize);
    revalidate();
    repaint();
  }

}

