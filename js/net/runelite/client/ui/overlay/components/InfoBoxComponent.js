import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BackgroundComponent } from './BackgroundComponent.js';
import { ComponentConstants } from './ComponentConstants.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { TextComponent } from './TextComponent.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { FontManager } from '../../FontManager.js';
import { InfoBox } from '../infobox/InfoBox.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class InfoBoxComponent {
  static __f_SEPARATOR_done = false;
  static get SEPARATOR() {
    if (!InfoBoxComponent.__f_SEPARATOR_done) { InfoBoxComponent.__f_SEPARATOR_done = true; InfoBoxComponent.__f_SEPARATOR = 3; }
    return InfoBoxComponent.__f_SEPARATOR;
  }
  static set SEPARATOR(v) { InfoBoxComponent.__f_SEPARATOR = v; InfoBoxComponent.__f_SEPARATOR_done = true; }
  static __f_DEFAULT_SIZE_done = false;
  static get DEFAULT_SIZE() {
    if (!InfoBoxComponent.__f_DEFAULT_SIZE_done) { InfoBoxComponent.__f_DEFAULT_SIZE_done = true; InfoBoxComponent.__f_DEFAULT_SIZE = 32; }
    return InfoBoxComponent.__f_DEFAULT_SIZE;
  }
  static set DEFAULT_SIZE(v) { InfoBoxComponent.__f_DEFAULT_SIZE = v; InfoBoxComponent.__f_DEFAULT_SIZE_done = true; }
  tooltip;
  bounds = new Rectangle();
  preferredLocation = new Point();
  preferredSize = new Dimension(InfoBoxComponent.DEFAULT_SIZE, InfoBoxComponent.DEFAULT_SIZE);
  text;
  color = Color.WHITE;
  font;
  outline;
  backgroundColor = ComponentConstants.STANDARD_BACKGROUND_COLOR;
  image;
  infoBox;

  setTooltip(v) {
    this.tooltip = v;
  }

  setBounds(v) {
    this.bounds = v;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  setPreferredSize(v) {
    this.preferredSize = v;
  }

  setText(v) {
    this.text = v;
  }

  setColor(v) {
    this.color = v;
  }

  setFont(v) {
    this.font = v;
  }

  setOutline(v) {
    this.outline = v;
  }

  setBackgroundColor(v) {
    this.backgroundColor = v;
  }

  setImage(v) {
    this.image = v;
  }

  setInfoBox(v) {
    this.infoBox = v;
  }

  static __fieldAnns = {
    tooltip: { type: "String", anns: ["Getter"], ctor: () => String },
    bounds: { type: "Rectangle", anns: ["Getter"], ctor: () => Rectangle },
    infoBox: { type: "InfoBox", anns: ["Getter"], ctor: () => InfoBox },
  };

  static __clinitDone = false;
  static __clinit() {
    if (InfoBoxComponent.__clinitDone) return;
    InfoBoxComponent.__clinitDone = true;
  }

  render(graphics) {
    if ((this.image == null))
    {
      return new Dimension();
    }
    graphics.setFont(((this.getSize() < InfoBoxComponent.DEFAULT_SIZE) ? FontManager.getRunescapeSmallFont() : this.font));
    let baseX = this.preferredLocation.x;
    let baseY = this.preferredLocation.y;
    let metrics = graphics.getFontMetrics();
    let size = this.getSize();
    let bounds = new Rectangle(baseX, baseY, size, size);
    let backgroundComponent = new BackgroundComponent();
    backgroundComponent.setBackgroundColor(this.backgroundColor);
    backgroundComponent.setRectangle(bounds);
    backgroundComponent.render(graphics);
    graphics.drawImage(this.image, (baseX + (Math.trunc((size - this.image.getWidth(null)) / 2))), (baseY + (Math.trunc((size - this.image.getHeight(null)) / 2))), null);
    if ((!Strings.isNullOrEmpty(this.text)))
    {
      let textComponent = new TextComponent();
      textComponent.setColor(this.color);
      textComponent.setOutline(this.outline);
      textComponent.setText(this.text);
      textComponent.setPosition((baseX + (Math.trunc((size - metrics.stringWidth(this.text)) / 2))), ((baseY + size) - InfoBoxComponent.SEPARATOR));
      textComponent.render(graphics);
    }
    this.bounds.setBounds(bounds);
    return bounds.getSize();
  }

  getSize() {
    return Math.max(this.preferredSize.width, this.preferredSize.height);
  }

}

