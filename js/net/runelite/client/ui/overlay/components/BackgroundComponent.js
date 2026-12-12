import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ComponentConstants } from './ComponentConstants.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { RenderableEntity } from '../RenderableEntity.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class BackgroundComponent {
  static __f_BORDER_OFFSET_done = false;
  static get BORDER_OFFSET() {
    if (!BackgroundComponent.__f_BORDER_OFFSET_done) { BackgroundComponent.__f_BORDER_OFFSET_done = true; BackgroundComponent.__f_BORDER_OFFSET = 2; }
    return BackgroundComponent.__f_BORDER_OFFSET;
  }
  static set BORDER_OFFSET(v) { BackgroundComponent.__f_BORDER_OFFSET = v; BackgroundComponent.__f_BORDER_OFFSET_done = true; }
  static __f_COLOR_OFFSET_done = false;
  static get COLOR_OFFSET() {
    if (!BackgroundComponent.__f_COLOR_OFFSET_done) { BackgroundComponent.__f_COLOR_OFFSET_done = true; BackgroundComponent.__f_COLOR_OFFSET = 0.2; }
    return BackgroundComponent.__f_COLOR_OFFSET;
  }
  static set COLOR_OFFSET(v) { BackgroundComponent.__f_COLOR_OFFSET = v; BackgroundComponent.__f_COLOR_OFFSET_done = true; }
  static __f_OUTER_COLOR_OFFSET_done = false;
  static get OUTER_COLOR_OFFSET() {
    if (!BackgroundComponent.__f_OUTER_COLOR_OFFSET_done) { BackgroundComponent.__f_OUTER_COLOR_OFFSET_done = true; BackgroundComponent.__f_OUTER_COLOR_OFFSET = (1 - BackgroundComponent.COLOR_OFFSET); }
    return BackgroundComponent.__f_OUTER_COLOR_OFFSET;
  }
  static set OUTER_COLOR_OFFSET(v) { BackgroundComponent.__f_OUTER_COLOR_OFFSET = v; BackgroundComponent.__f_OUTER_COLOR_OFFSET_done = true; }
  static __f_INNER_COLOR_OFFSET_done = false;
  static get INNER_COLOR_OFFSET() {
    if (!BackgroundComponent.__f_INNER_COLOR_OFFSET_done) { BackgroundComponent.__f_INNER_COLOR_OFFSET_done = true; BackgroundComponent.__f_INNER_COLOR_OFFSET = (1 + BackgroundComponent.COLOR_OFFSET); }
    return BackgroundComponent.__f_INNER_COLOR_OFFSET;
  }
  static set INNER_COLOR_OFFSET(v) { BackgroundComponent.__f_INNER_COLOR_OFFSET = v; BackgroundComponent.__f_INNER_COLOR_OFFSET_done = true; }
  static __f_ALPHA_COLOR_OFFSET_done = false;
  static get ALPHA_COLOR_OFFSET() {
    if (!BackgroundComponent.__f_ALPHA_COLOR_OFFSET_done) { BackgroundComponent.__f_ALPHA_COLOR_OFFSET_done = true; BackgroundComponent.__f_ALPHA_COLOR_OFFSET = (1 + (2 * BackgroundComponent.COLOR_OFFSET)); }
    return BackgroundComponent.__f_ALPHA_COLOR_OFFSET;
  }
  static set ALPHA_COLOR_OFFSET(v) { BackgroundComponent.__f_ALPHA_COLOR_OFFSET = v; BackgroundComponent.__f_ALPHA_COLOR_OFFSET_done = true; }
  backgroundColor = ComponentConstants.STANDARD_BACKGROUND_COLOR;
  rectangle = new Rectangle();
  fill = true;

  setBackgroundColor(v) {
    this.backgroundColor = v;
  }

  setRectangle(v) {
    this.rectangle = v;
  }

  setFill(v) {
    this.fill = v;
  }

  constructor(a0, a1, a2) {
    this.backgroundColor = a0;
    this.rectangle = a1;
    this.fill = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BackgroundComponent.__clinitDone) return;
    BackgroundComponent.__clinitDone = true;
  }

  render(graphics) {
    let outsideStrokeColor = new Color((((this.backgroundColor.getRed() * BackgroundComponent.OUTER_COLOR_OFFSET)) | 0), (((this.backgroundColor.getGreen() * BackgroundComponent.OUTER_COLOR_OFFSET)) | 0), (((this.backgroundColor.getBlue() * BackgroundComponent.OUTER_COLOR_OFFSET)) | 0), Math.min(255, (((this.backgroundColor.getAlpha() * BackgroundComponent.ALPHA_COLOR_OFFSET)) | 0)));
    let insideStrokeColor = new Color(Math.min(255, (((this.backgroundColor.getRed() * BackgroundComponent.INNER_COLOR_OFFSET)) | 0)), Math.min(255, (((this.backgroundColor.getGreen() * BackgroundComponent.INNER_COLOR_OFFSET)) | 0)), Math.min(255, (((this.backgroundColor.getBlue() * BackgroundComponent.INNER_COLOR_OFFSET)) | 0)), Math.min(255, (((this.backgroundColor.getAlpha() * BackgroundComponent.ALPHA_COLOR_OFFSET)) | 0)));
    if (this.fill)
    {
      graphics.setColor(this.backgroundColor);
      graphics.fill(this.rectangle);
    }
    let outsideStroke = new Rectangle();
    outsideStroke.setLocation(this.rectangle.x, this.rectangle.y);
    outsideStroke.setSize((this.rectangle.width - (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))), (this.rectangle.height - (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))));
    graphics.setColor(outsideStrokeColor);
    graphics.draw(outsideStroke);
    let insideStroke = new Rectangle();
    insideStroke.setLocation((this.rectangle.x + (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))), (this.rectangle.y + (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))));
    insideStroke.setSize(((this.rectangle.width - BackgroundComponent.BORDER_OFFSET) - (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))), ((this.rectangle.height - BackgroundComponent.BORDER_OFFSET) - (Math.trunc(BackgroundComponent.BORDER_OFFSET / 2))));
    graphics.setColor(insideStrokeColor);
    graphics.draw(insideStroke);
    return new Dimension(this.rectangle.getSize());
  }

}

