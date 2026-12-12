import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';

export class DimmableJPanel extends JPanel {
  dimmed = false;
  dimmedForeground = null;
  dimmedBackground = null;
  undimmedForeground = null;
  undimmedBackground = null;

  static __fieldAnns = {
    dimmed: { type: "boolean", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DimmableJPanel.__clinitDone) return;
    DimmableJPanel.__clinitDone = true;
  }

  setForeground(color) {
    (this.undimmedForeground = color);
    (this.dimmedForeground = color.darker());
    super.setForeground(color);
  }

  setBackground(color) {
    (this.undimmedBackground = color);
    (this.dimmedBackground = color.darker());
    super.setBackground(color);
  }

  getForeground() {
    return (this.dimmed ? this.dimmedForeground : this.undimmedForeground);
  }

  getBackground() {
    return (this.dimmed ? this.dimmedBackground : this.undimmedBackground);
  }

  setDimmed(dimmed) {
    (this.dimmed = dimmed);
    if (dimmed)
    {
      super.setBackground(this.dimmedBackground);
      super.setForeground(this.dimmedForeground);
    }
    else
    {
      super.setBackground(this.undimmedBackground);
      super.setForeground(this.undimmedForeground);
    }
  }

}

