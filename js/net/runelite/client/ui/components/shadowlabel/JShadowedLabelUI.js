import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { JLabel } from '../../../../../../../tools/runtime/javax/swing/JLabel.js';
import { BasicLabelUI } from '../../../../../../../tools/runtime/javax/swing/plaf/basic/BasicLabelUI.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { JShadowedLabel } from './JShadowedLabel.js';

export class JShadowedLabelUI extends BasicLabelUI {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (JShadowedLabelUI.__clinitDone) return;
    JShadowedLabelUI.__clinitDone = true;
  }

  paintEnabledText(l, g, s, textX, textY) {
    if ((l instanceof JShadowedLabel))
    {
      let ll = l;
      g.setColor(ll.getShadow());
      g.drawString(s, (textX + ll.getShadowSize().x), (textY + ll.getShadowSize().y));
    }
    g.setColor(l.getForeground());
    g.drawString(s, textX, textY);
  }

}

