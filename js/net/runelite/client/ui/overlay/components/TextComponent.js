import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { RenderableEntity } from '../RenderableEntity.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TextComponent {
  static __f_COL_TAG_PATTERN_done = false;
  static get COL_TAG_PATTERN() {
    if (!TextComponent.__f_COL_TAG_PATTERN_done) { TextComponent.__f_COL_TAG_PATTERN_done = true; TextComponent.__f_COL_TAG_PATTERN = Pattern.compile("<col=([0-9a-fA-F]{2,6})>"); }
    return TextComponent.__f_COL_TAG_PATTERN;
  }
  static set COL_TAG_PATTERN(v) { TextComponent.__f_COL_TAG_PATTERN = v; TextComponent.__f_COL_TAG_PATTERN_done = true; }
  text;
  positionX = 0;
  positionY = 0;
  color = Color.WHITE;
  outline;
  font;

  static __fieldAnns = {
    text: { type: "String", anns: ["Setter"], ctor: () => String },
    color: { type: "Color", anns: ["Setter"], ctor: () => Color },
    outline: { type: "boolean", anns: ["Setter"] },
    font: { type: "Font", anns: ["Setter","Nullable"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TextComponent.__clinitDone) return;
    TextComponent.__clinitDone = true;
  }

  setPosition(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Point) return this.setPosition$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.setPosition$2(...__args);
    }
  }

  setPosition$1(position) {
    this.setPosition(position.x, position.y);
  }

  setPosition$2(x, y) {
    (this.positionX = x);
    (this.positionY = y);
  }

  render(graphics) {
    let originalFont = null;
    if ((this.font != null))
    {
      (originalFont = graphics.getFont());
      graphics.setFont(this.font);
    }
    let fontMetrics = graphics.getFontMetrics();
    let matcher = TextComponent.COL_TAG_PATTERN.matcher(this.text);
    let textColor = color;
    let idx = 0;
    let width = 0;
    while (matcher.find())
    {
      let color = matcher.group(1);
      let s = this.text.substring(idx, matcher.start());
      (idx = matcher.end());
      this.renderText(graphics, textColor, (this.positionX + width), this.positionY, s);
      (width += fontMetrics.stringWidth(s));
      (textColor = Color.decode(("#" + color)));
    }
    {
      let s = this.text.substring(idx);
      this.renderText(graphics, textColor, (this.positionX + width), this.positionY, s);
      (width += fontMetrics.stringWidth(s));
    }
    let height = fontMetrics.getHeight();
    if ((originalFont != null))
    {
      graphics.setFont(originalFont);
    }
    return new Dimension(width, height);
  }

  renderText(graphics, color, x, y, text) {
    if (__isEmpty(text))
    {
      return;
    }
    graphics.setColor(Color.BLACK);
    if (this.outline)
    {
      graphics.drawString(text, x, (y + 1));
      graphics.drawString(text, x, (y - 1));
      graphics.drawString(text, (x + 1), y);
      graphics.drawString(text, (x - 1), y);
    }
    else
    {
      graphics.drawString(text, (x + 1), (y + 1));
    }
    graphics.setColor(color);
    graphics.drawString(text, x, y);
  }

}

