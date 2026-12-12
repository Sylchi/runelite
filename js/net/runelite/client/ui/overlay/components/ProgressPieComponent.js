import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../api/Point.js';
import { RenderableEntity } from '../RenderableEntity.js';
import { Float } from '../../../../../../../tools/runtime/java/lang/Float.js';

export class ProgressPieComponent {
  diameter = 25;
  borderColor = Color.WHITE;
  fill = Color.WHITE;
  stroke = new BasicStroke(1);
  progress;
  position;

  setDiameter(v) {
    this.diameter = v;
  }

  setBorderColor(v) {
    this.borderColor = v;
  }

  setFill(v) {
    this.fill = v;
  }

  setStroke(v) {
    this.stroke = v;
  }

  setProgress(v) {
    this.progress = v;
  }

  setPosition(v) {
    this.position = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ProgressPieComponent.__clinitDone) return;
    ProgressPieComponent.__clinitDone = true;
  }

  render(graphics) {
    let arc = new Arc2D.Float(Arc2D.PIE);
    arc.setAngleStart(90);
    arc.setAngleExtent((this.progress * 360));
    arc.setFrame((this.position.getX() - (Math.trunc(this.diameter / 2))), (this.position.getY() - (Math.trunc(this.diameter / 2))), this.diameter, this.diameter);
    graphics.setColor(this.fill);
    graphics.fill(arc);
    graphics.setStroke(this.stroke);
    graphics.setColor(this.borderColor);
    graphics.drawOval((this.position.getX() - (Math.trunc(this.diameter / 2))), (this.position.getY() - (Math.trunc(this.diameter / 2))), this.diameter, this.diameter);
    return new Dimension(this.diameter, this.diameter);
  }

  setBorder(border, size) {
    (this.borderColor = border);
    (this.stroke = new BasicStroke(size));
  }

}

