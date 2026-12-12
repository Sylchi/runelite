import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';

export class ImageComponent {
  image;
  bounds = new Rectangle();
  preferredLocation = new Point();

  setImage(v) {
    this.image = v;
  }

  setBounds(v) {
    this.bounds = v;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  static __fieldAnns = {
    bounds: { type: "Rectangle", anns: ["Getter"], ctor: () => Rectangle },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ImageComponent.__clinitDone) return;
    ImageComponent.__clinitDone = true;
  }

  render(graphics) {
    if ((this.image == null))
    {
      return null;
    }
    graphics.drawImage(this.image, this.preferredLocation.x, this.preferredLocation.y, null);
    let dimension = new Dimension(this.image.getWidth(), this.image.getHeight());
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

  setPreferredSize(dimension) {
  }

}

