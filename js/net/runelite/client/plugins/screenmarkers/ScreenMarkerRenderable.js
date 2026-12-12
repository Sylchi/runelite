import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { RenderableEntity } from '../../ui/overlay/RenderableEntity.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScreenMarkerRenderable {
  size;
  borderThickness = 0;
  color;
  fill;
  stroke;
  label;

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  getBorderThickness() {
    return this.borderThickness;
  }

  setBorderThickness(v) {
    this.borderThickness = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  getFill() {
    return this.fill;
  }

  setFill(v) {
    this.fill = v;
  }

  getStroke() {
    return this.stroke;
  }

  setStroke(v) {
    this.stroke = v;
  }

  getLabel() {
    return this.label;
  }

  setLabel(v) {
    this.label = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerRenderable.__clinitDone) return;
    ScreenMarkerRenderable.__clinitDone = true;
  }

  render(graphics) {
    let thickness = this.borderThickness;
    let width = this.size.width;
    let height = this.size.height;
    graphics.setColor(this.fill);
    graphics.fillRect(thickness, thickness, (width - (thickness * 2)), (height - (thickness * 2)));
    let offset = (Math.trunc(thickness / 2));
    graphics.setColor(this.color);
    graphics.setStroke(this.stroke);
    graphics.drawRect(offset, offset, (width - thickness), (height - thickness));
    if ((!__isEmpty(this.label)))
    {
      graphics.drawString(this.label, 0, 0);
    }
    return this.size;
  }

}

