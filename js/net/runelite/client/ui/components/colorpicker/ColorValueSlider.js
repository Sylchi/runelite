import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Ints } from '../../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { ColorUtil } from '../../../util/ColorUtil.js';

export class ColorValueSlider extends JPanel {
  static __f_KNOB_WIDTH_done = false;
  static get KNOB_WIDTH() {
    if (!ColorValueSlider.__f_KNOB_WIDTH_done) { ColorValueSlider.__f_KNOB_WIDTH_done = true; ColorValueSlider.__f_KNOB_WIDTH = 4; }
    return ColorValueSlider.__f_KNOB_WIDTH;
  }
  static set KNOB_WIDTH(v) { ColorValueSlider.__f_KNOB_WIDTH = v; ColorValueSlider.__f_KNOB_WIDTH_done = true; }
  static __f_KNOB_HEIGHT_done = false;
  static get KNOB_HEIGHT() {
    if (!ColorValueSlider.__f_KNOB_HEIGHT_done) { ColorValueSlider.__f_KNOB_HEIGHT_done = true; ColorValueSlider.__f_KNOB_HEIGHT = 14; }
    return ColorValueSlider.__f_KNOB_HEIGHT;
  }
  static set KNOB_HEIGHT(v) { ColorValueSlider.__f_KNOB_HEIGHT = v; ColorValueSlider.__f_KNOB_HEIGHT_done = true; }
  static __f_TRACK_COLOR_done = false;
  static get TRACK_COLOR() {
    if (!ColorValueSlider.__f_TRACK_COLOR_done) { ColorValueSlider.__f_TRACK_COLOR_done = true; ColorValueSlider.__f_TRACK_COLOR = new Color(20, 20, 20); }
    return ColorValueSlider.__f_TRACK_COLOR;
  }
  static set TRACK_COLOR(v) { ColorValueSlider.__f_TRACK_COLOR = v; ColorValueSlider.__f_TRACK_COLOR_done = true; }
  static __f_KNOB_COLOR_done = false;
  static get KNOB_COLOR() {
    if (!ColorValueSlider.__f_KNOB_COLOR_done) { ColorValueSlider.__f_KNOB_COLOR_done = true; ColorValueSlider.__f_KNOB_COLOR = new Color(150, 150, 150); }
    return ColorValueSlider.__f_KNOB_COLOR;
  }
  static set KNOB_COLOR(v) { ColorValueSlider.__f_KNOB_COLOR = v; ColorValueSlider.__f_KNOB_COLOR_done = true; }
  value_ = (ColorUtil.MAX_RGB_VALUE + ColorValueSlider.KNOB_WIDTH);
  onValueChanged;

  static __fieldAnns = {
    onValueChanged: { type: "Consumer", anns: ["Setter"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    addMouseMotionListener(new (class extends MouseMotionAdapter { mouseDragged(me) {
      this.moveTarget(me.getX(), true);
}
 })());
    addMouseListener(new (class extends MouseAdapter { mouseReleased(me) {
      this.moveTarget(me.getX(), true);
}
mousePressed(me) {
      this.moveTarget(me.getX(), true);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (ColorValueSlider.__clinitDone) return;
    ColorValueSlider.__clinitDone = true;
  }

  setValue(x) {
    this.moveTarget((x + ColorValueSlider.KNOB_WIDTH), false);
  }

  moveTarget(x, shouldUpdate) {
    (this.value_ = Ints.constrainToRange(x, (ColorUtil.MIN_RGB_VALUE + ColorValueSlider.KNOB_WIDTH), (ColorUtil.MAX_RGB_VALUE + ColorValueSlider.KNOB_WIDTH)));
    paintImmediately(0, 0, this.getWidth(), this.getHeight());
    if ((shouldUpdate && (this.onValueChanged != null)))
    {
      this.onValueChanged.accept(this.getValue());
    }
  }

  paint(g) {
    super.paint(g);
    g.setColor(ColorValueSlider.TRACK_COLOR);
    g.fillRect(0, ((Math.trunc(this.getHeight() / 2)) - 2), (ColorUtil.MAX_RGB_VALUE + (ColorValueSlider.KNOB_WIDTH * 2)), 5);
    g.setColor(ColorValueSlider.KNOB_COLOR);
    g.fillRect((this.value_ - (Math.trunc(ColorValueSlider.KNOB_WIDTH / 2))), ((Math.trunc(this.getHeight() / 2)) - (Math.trunc(ColorValueSlider.KNOB_HEIGHT / 2))), ColorValueSlider.KNOB_WIDTH, ColorValueSlider.KNOB_HEIGHT);
  }

  getValue() {
    return (this.value_ - ColorValueSlider.KNOB_WIDTH);
  }

}

