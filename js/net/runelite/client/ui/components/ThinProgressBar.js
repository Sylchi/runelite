import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class ThinProgressBar extends JPanel {
  maximumValue = 1;
  value_ = 0;

  static __fieldAnns = {
    maximumValue: { type: "int", anns: ["Getter"] },
    value_: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    this.setForeground(Color.GREEN);
    setMaximumSize(new Dimension(Integer.MAX_VALUE, 4));
    setMinimumSize(new Dimension(0, 4));
    setPreferredSize(new Dimension(0, 4));
    setSize(new Dimension(0, 4));
    setOpaque(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ThinProgressBar.__clinitDone) return;
    ThinProgressBar.__clinitDone = true;
  }

  getPercentage() {
    return (Math.trunc((this.value_ * 100) / this.maximumValue));
  }

  setForeground(color) {
    super.setForeground(color);
    setBackground(color.darker().darker());
  }

  setMaximumValue(maximumValue) {
    if ((maximumValue < 1))
    {
      (maximumValue = 1);
    }
    (this.maximumValue = maximumValue);
    repaint();
  }

  setValue(value_) {
    (this.value_ = value_);
    repaint();
  }

  paintComponent(g) {
    super.paintComponent(g);
    let w = getWidth();
    let h = getHeight();
    let div = (Math.trunc((this.value_ * w) / this.maximumValue));
    g.setColor(getBackground());
    g.fillRect(div, 0, w, h);
    g.setColor(getForeground());
    g.fillRect(0, 0, div, h);
  }

}

