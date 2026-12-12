import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ComponentConstants } from './ComponentConstants.js';
import { ComponentOrientation } from './ComponentOrientation.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class SplitComponent {
  first;
  second;
  preferredLocation = new Point();
  preferredSize = new Dimension(ComponentConstants.STANDARD_WIDTH, 0);
  orientation = ComponentOrientation.VERTICAL;
  gap = new Point(0, 0);
  bounds = new Rectangle();

  setFirst(v) {
    this.first = v;
  }

  setSecond(v) {
    this.second = v;
  }

  setPreferredLocation(v) {
    this.preferredLocation = v;
  }

  setPreferredSize(v) {
    this.preferredSize = v;
  }

  setOrientation(v) {
    this.orientation = v;
  }

  setGap(v) {
    this.gap = v;
  }

  setBounds(v) {
    this.bounds = v;
  }

  static __fieldAnns = {
    preferredLocation: { type: "Point", anns: ["Builder.Default"], ctor: () => Point },
    preferredSize: { type: "Dimension", anns: ["Builder.Default"], ctor: () => Dimension },
    orientation: { type: "ComponentOrientation", anns: ["Builder.Default"], ctor: () => ComponentOrientation },
    gap: { type: "Point", anns: ["Builder.Default"], ctor: () => Point },
    bounds: { type: "Rectangle", anns: ["Builder.Default","Getter"], ctor: () => Rectangle },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SplitComponent.__clinitDone) return;
    SplitComponent.__clinitDone = true;
  }

  render(graphics) {
    this.first.setPreferredLocation(this.preferredLocation);
    this.first.setPreferredSize(this.preferredSize);
    let firstDimension = this.first.render(graphics);
    let x = 0;
    let y = 0;
    if ((this.orientation == ComponentOrientation.VERTICAL))
    {
      (y = (firstDimension.height + this.gap.y));
    }
    else
    {
      (x = (firstDimension.width + this.gap.x));
    }
    this.second.setPreferredLocation(new Point((x + this.preferredLocation.x), (y + this.preferredLocation.y)));
    this.second.setPreferredSize(new Dimension((this.preferredSize.width - x), (this.preferredSize.height - y)));
    let secondDimension = this.second.render(graphics);
    let totalWidth;
    let totalHeight;
    if ((this.orientation == ComponentOrientation.VERTICAL))
    {
      (totalWidth = Math.max(firstDimension.width, secondDimension.width));
      (totalHeight = (y + secondDimension.height));
    }
    else
    {
      (totalHeight = Math.max(firstDimension.height, secondDimension.height));
      (totalWidth = (x + secondDimension.width));
    }
    let dimension = new Dimension(totalWidth, totalHeight);
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

}

