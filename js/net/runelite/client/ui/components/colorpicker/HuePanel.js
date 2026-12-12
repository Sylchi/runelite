import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Ints } from '../../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class HuePanel extends JPanel {
  static __f_PANEL_WIDTH_done = false;
  static get PANEL_WIDTH() {
    if (!HuePanel.__f_PANEL_WIDTH_done) { HuePanel.__f_PANEL_WIDTH_done = true; HuePanel.__f_PANEL_WIDTH = 15; }
    return HuePanel.__f_PANEL_WIDTH;
  }
  static set PANEL_WIDTH(v) { HuePanel.__f_PANEL_WIDTH = v; HuePanel.__f_PANEL_WIDTH_done = true; }
  static __f_KNOB_HEIGHT_done = false;
  static get KNOB_HEIGHT() {
    if (!HuePanel.__f_KNOB_HEIGHT_done) { HuePanel.__f_KNOB_HEIGHT_done = true; HuePanel.__f_KNOB_HEIGHT = 4; }
    return HuePanel.__f_KNOB_HEIGHT;
  }
  static set KNOB_HEIGHT(v) { HuePanel.__f_KNOB_HEIGHT = v; HuePanel.__f_KNOB_HEIGHT_done = true; }
  height = 0;
  selectedY = 0;
  onColorChange;

  static __fieldAnns = {
    selectedY: { type: "int", anns: ["Getter"] },
    onColorChange: { type: "Consumer", anns: ["Setter"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(height) {
    super(...arguments);
    (this.height = height);
    setPreferredSize(new Dimension(HuePanel.PANEL_WIDTH, height));
    addMouseMotionListener(new (class extends MouseMotionAdapter { mouseDragged(me) {
      this.moveSelector(me.getY());
}
 })());
    addMouseListener(new (class extends MouseAdapter { mouseReleased(me) {
      this.moveSelector(me.getY());
}
mousePressed(me) {
      this.moveSelector(me.getY());
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (HuePanel.__clinitDone) return;
    HuePanel.__clinitDone = true;
  }

  select(color) {
    (this.selectedY = this.closestYToColor(color));
    paintImmediately(0, 0, HuePanel.PANEL_WIDTH, this.height);
  }

  moveSelector(y) {
    (y = Ints.constrainToRange(y, 0, (this.height - 1)));
    if ((y == this.selectedY))
    {
      return;
    }
    (this.selectedY = y);
    paintImmediately(0, 0, HuePanel.PANEL_WIDTH, this.height);
    if ((this.onColorChange != null))
    {
      this.onColorChange.accept(y);
    }
  }

  closestYToColor(target) {
    let hsb = Color.RGBtoHSB(target.getRed(), target.getGreen(), target.getBlue(), null);
    let hue = hsb[0];
    let offHeight = (this.height - 1);
    return Math.round((offHeight - (hue * offHeight)));
  }

  paint(g) {
    for (let y = 0; (y < this.height); (y++))
    {
      g.setColor(this.colorAt(y));
      g.fillRect(0, y, HuePanel.PANEL_WIDTH, 1);
    }
    let halfKnob = (Math.trunc(HuePanel.KNOB_HEIGHT / 2));
    g.setColor(Color.WHITE);
    g.fillRect(0, (this.selectedY - 1), HuePanel.PANEL_WIDTH, HuePanel.KNOB_HEIGHT);
    g.setColor(Color.BLACK);
    g.drawLine(0, (this.selectedY - halfKnob), HuePanel.PANEL_WIDTH, (this.selectedY - halfKnob));
    g.drawLine(0, (this.selectedY + halfKnob), HuePanel.PANEL_WIDTH, (this.selectedY + halfKnob));
  }

  colorAt(y) {
    return Color.getHSBColor((1 - (y / (this.height - 1))), 1, 1);
  }

}

