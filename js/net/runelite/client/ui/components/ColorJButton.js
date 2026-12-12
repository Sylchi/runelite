import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ColorJButton extends JButton {
  static __f_ALPHA_TEXT_CUTOFF_done = false;
  static get ALPHA_TEXT_CUTOFF() {
    if (!ColorJButton.__f_ALPHA_TEXT_CUTOFF_done) { ColorJButton.__f_ALPHA_TEXT_CUTOFF_done = true; ColorJButton.__f_ALPHA_TEXT_CUTOFF = 120; }
    return ColorJButton.__f_ALPHA_TEXT_CUTOFF;
  }
  static set ALPHA_TEXT_CUTOFF(v) { ColorJButton.__f_ALPHA_TEXT_CUTOFF = v; ColorJButton.__f_ALPHA_TEXT_CUTOFF_done = true; }
  static __f_CHECKER_SIZE_done = false;
  static get CHECKER_SIZE() {
    if (!ColorJButton.__f_CHECKER_SIZE_done) { ColorJButton.__f_CHECKER_SIZE_done = true; ColorJButton.__f_CHECKER_SIZE = 10; }
    return ColorJButton.__f_CHECKER_SIZE;
  }
  static set CHECKER_SIZE(v) { ColorJButton.__f_CHECKER_SIZE = v; ColorJButton.__f_CHECKER_SIZE_done = true; }
  color;

  static __fieldAnns = {
    color: { type: "Color", anns: ["Getter"], ctor: () => Color },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Color", ctor: () => Color }],
  };

  constructor(text, color) {
    super(text);
    this.setContentAreaFilled(false);
    this.setColor(color);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ColorJButton.__clinitDone) return;
    ColorJButton.__clinitDone = true;
  }

  setColor(color) {
    (this.color = color);
    let lum = ((((0.299 * color.getRed()) + (0.587 * color.getGreen())) + (0.114 * color.getBlue())) / 255);
    let textColor;
    if (((lum > 0.5) || (color.getAlpha() < ColorJButton.ALPHA_TEXT_CUTOFF)))
    {
      (textColor = Color.BLACK);
    }
    else
    {
      (textColor = Color.WHITE);
    }
    this.setForeground(textColor);
  }

  paint(g) {
    if ((this.color.getAlpha() != 255))
    {
      for (let x = 0; (x < this.getWidth()); (x += ColorJButton.CHECKER_SIZE))
      {
        for (let y = 0; (y < this.getHeight()); (y += ColorJButton.CHECKER_SIZE))
        {
          let val = (((Math.trunc(x / ColorJButton.CHECKER_SIZE)) + (Math.trunc(y / ColorJButton.CHECKER_SIZE))) % 2);
          g.setColor(((val == 0) ? Color.LIGHT_GRAY : Color.WHITE));
          g.fillRect(x, y, ColorJButton.CHECKER_SIZE, ColorJButton.CHECKER_SIZE);
        }
      }
    }
    g.setColor(this.color);
    g.fillRect(0, 0, this.getWidth(), this.getHeight());
    super.paint(g);
  }

}

