import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Ints } from '../../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';

export class ColorPanel extends JPanel {
  static __f_SELECTOR_RADIUS_done = false;
  static get SELECTOR_RADIUS() {
    if (!ColorPanel.__f_SELECTOR_RADIUS_done) { ColorPanel.__f_SELECTOR_RADIUS_done = true; ColorPanel.__f_SELECTOR_RADIUS = 7; }
    return ColorPanel.__f_SELECTOR_RADIUS;
  }
  static set SELECTOR_RADIUS(v) { ColorPanel.__f_SELECTOR_RADIUS = v; ColorPanel.__f_SELECTOR_RADIUS_done = true; }
  size = 0;
  image;
  targetPosition;
  selectedY = 0;
  forceRedraw;
  onColorChange;

  static __fieldAnns = {
    onColorChange: { type: "Consumer", anns: ["Setter"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(size) {
    super(...arguments);
    (this.size = size);
    (this.image = new BufferedImage(size, size, BufferedImage.TYPE_INT_RGB));
    (this.targetPosition = new Point(size, 0));
    setPreferredSize(new Dimension(size, size));
    addMouseMotionListener(new (class extends MouseMotionAdapter { mouseDragged(me) {
      this.moveTarget(me.getX(), me.getY(), true);
}
 })());
    addMouseListener(new (class extends MouseAdapter { mouseReleased(me) {
      this.moveTarget(me.getX(), me.getY(), true);
}
mousePressed(me) {
      this.moveTarget(me.getX(), me.getY(), true);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (ColorPanel.__clinitDone) return;
    ColorPanel.__clinitDone = true;
  }

  setBaseColor(selectedY) {
    if ((this.selectedY == selectedY))
    {
      return;
    }
    (this.selectedY = selectedY);
    this.redrawGradient();
    if ((this.onColorChange != null))
    {
      this.onColorChange.accept(this.colorAt(this.targetPosition.x, this.targetPosition.y));
    }
    paintImmediately(0, 0, this.size, this.size);
  }

  moveToClosestColor(y, color) {
    let closest = this.closestPointToColor(color);
    if ((((this.selectedY == y) && (closest.x == this.targetPosition.x)) && (closest.y == this.targetPosition.y)))
    {
      return;
    }
    (this.selectedY = y);
    this.redrawGradient();
    this.moveTarget(closest.x, closest.y, false);
  }

  closestPointToColor(target) {
    let hsb = Color.RGBtoHSB(target.getRed(), target.getGreen(), target.getBlue(), null);
    let offSize = (this.size - 1);
    return new Point((((hsb[1] * offSize)) | 0), (offSize - (((hsb[2] * offSize)) | 0)));
  }

  moveTarget(x, y, shouldUpdate) {
    if ((((this.targetPosition.x == x) && (this.targetPosition.y == y)) && (!this.forceRedraw)))
    {
      return;
    }
    (x = Ints.constrainToRange(x, 0, (this.size - 1)));
    (y = Ints.constrainToRange(y, 0, (this.size - 1)));
    (this.targetPosition = new Point(x, y));
    paintImmediately(0, 0, this.size, this.size);
    if (((this.onColorChange != null) && shouldUpdate))
    {
      this.onColorChange.accept(this.colorAt(x, y));
    }
    (this.forceRedraw = false);
  }

  paint(g) {
    g.drawImage(this.image, 0, 0, null);
    let targetX = (this.targetPosition.x - (Math.trunc(ColorPanel.SELECTOR_RADIUS / 2)));
    let targetY = (this.targetPosition.y - (Math.trunc(ColorPanel.SELECTOR_RADIUS / 2)));
    g.setColor(Color.WHITE);
    g.fillOval(targetX, targetY, ColorPanel.SELECTOR_RADIUS, ColorPanel.SELECTOR_RADIUS);
    g.setColor(Color.BLACK);
    g.drawOval(targetX, targetY, ColorPanel.SELECTOR_RADIUS, ColorPanel.SELECTOR_RADIUS);
  }

  redrawGradient() {
    let primaryRight = Color.getHSBColor((1 - (this.selectedY / (this.size - 1))), 1, 1);
    let g = this.image.createGraphics();
    let primary = new GradientPaint(0, 0, Color.WHITE, (this.size - 1), 0, primaryRight);
    let shade = new GradientPaint(0, 0, new Color(0, 0, 0, 0), 0, (this.size - 1), Color.BLACK);
    g.setPaint(primary);
    g.fillRect(0, 0, this.size, this.size);
    g.setPaint(shade);
    g.fillRect(0, 0, this.size, this.size);
    g.dispose();
    (this.forceRedraw = true);
  }

  colorAt(x, y) {
    (x = Ints.constrainToRange(x, 0, (this.size - 1)));
    (y = Ints.constrainToRange(y, 0, (this.size - 1)));
    return new Color(this.image.getRGB(x, y));
  }

}

