import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';

export class PreviewPanel extends JPanel {
  static __f_CHECKER_SIZE_done = false;
  static get CHECKER_SIZE() {
    if (!PreviewPanel.__f_CHECKER_SIZE_done) { PreviewPanel.__f_CHECKER_SIZE_done = true; PreviewPanel.__f_CHECKER_SIZE = 10; }
    return PreviewPanel.__f_CHECKER_SIZE;
  }
  static set CHECKER_SIZE(v) { PreviewPanel.__f_CHECKER_SIZE = v; PreviewPanel.__f_CHECKER_SIZE_done = true; }
  color;

  static __fieldAnns = {
    color: { type: "Color", anns: ["Getter"], ctor: () => Color },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PreviewPanel.__clinitDone) return;
    PreviewPanel.__clinitDone = true;
  }

  setColor(c) {
    (this.color = c);
    this.paintImmediately(0, 0, this.getWidth(), this.getHeight());
  }

  paint(g) {
    super.paint(g);
    if ((this.color.getAlpha() != 255))
    {
      for (let x = 0; (x < getWidth()); (x += PreviewPanel.CHECKER_SIZE))
      {
        for (let y = 0; (y < getHeight()); (y += PreviewPanel.CHECKER_SIZE))
        {
          let val = (((Math.trunc(x / PreviewPanel.CHECKER_SIZE)) + (Math.trunc(y / PreviewPanel.CHECKER_SIZE))) % 2);
          g.setColor(((val == 0) ? Color.LIGHT_GRAY : Color.WHITE));
          g.fillRect(x, y, PreviewPanel.CHECKER_SIZE, PreviewPanel.CHECKER_SIZE);
        }
      }
    }
    g.setColor(this.color);
    g.fillRect(0, 0, this.getWidth(), this.getHeight());
  }

}

