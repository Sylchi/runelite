import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ComponentConstants } from './ComponentConstants.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { TextComponent } from './TextComponent.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TitleComponent {
  text;
  color = Color.WHITE;
  preferredLocation = new Point();
  preferredSize = new Dimension(ComponentConstants.STANDARD_WIDTH, 0);
  bounds = new Rectangle();

  setText(v) {
    this.text = v;
  }

  setColor(v) {
    this.color = v;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  setPreferredSize(v) {
    this.preferredSize = v;
  }

  setBounds(v) {
    this.bounds = v;
  }

  static __fieldAnns = {
    color: { type: "Color", anns: ["Builder.Default"], ctor: () => Color },
    preferredLocation: { type: "Point", anns: ["Builder.Default"], ctor: () => Point },
    preferredSize: { type: "Dimension", anns: ["Builder.Default"], ctor: () => Dimension },
    bounds: { type: "Rectangle", anns: ["Builder.Default","Getter"], ctor: () => Rectangle },
  };

  static __clinitDone = false;
  static __clinit() {
    if (TitleComponent.__clinitDone) return;
    TitleComponent.__clinitDone = true;
  }

  render(graphics) {
    let baseX = this.preferredLocation.x;
    let baseY = this.preferredLocation.y;
    let metrics = graphics.getFontMetrics();
    let titleComponent = new TextComponent();
    titleComponent.setText(this.text);
    titleComponent.setColor(this.color);
    titleComponent.setPosition((baseX + (Math.trunc((this.preferredSize.width - metrics.stringWidth(this.text)) / 2))), (baseY + metrics.getHeight()));
    let rendered = titleComponent.render(graphics);
    let dimension = new Dimension(this.preferredSize.width, rendered.height);
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

}

