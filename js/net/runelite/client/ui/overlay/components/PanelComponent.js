import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BackgroundComponent } from './BackgroundComponent.js';
import { ComponentConstants } from './ComponentConstants.js';
import { ComponentOrientation } from './ComponentOrientation.js';
import { LayoutableRenderableEntity } from './LayoutableRenderableEntity.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class PanelComponent {
  bounds = new Rectangle();
  preferredLocation = new Point();
  preferredSize = new Dimension(ComponentConstants.STANDARD_WIDTH, 0);
  backgroundColor = ComponentConstants.STANDARD_BACKGROUND_COLOR;
  children = new ArrayList();
  orientation = ComponentOrientation.VERTICAL;
  wrap = false;
  border = new Rectangle(ComponentConstants.STANDARD_BORDER, ComponentConstants.STANDARD_BORDER, ComponentConstants.STANDARD_BORDER, ComponentConstants.STANDARD_BORDER);
  gap = new Point(0, 0);
  childDimensions = new Dimension();

  static __fieldAnns = {
    bounds: { type: "Rectangle", anns: ["Getter"], ctor: () => Rectangle },
    preferredLocation: { type: "Point", anns: ["Setter"], ctor: () => Point },
    preferredSize: { type: "Dimension", anns: ["Setter","Getter"], ctor: () => Dimension },
    backgroundColor: { type: "Color", anns: ["Setter","Getter"], ctor: () => Color },
    children: { type: "List", anns: ["Getter"], ctor: () => List },
    orientation: { type: "ComponentOrientation", anns: ["Setter"], ctor: () => ComponentOrientation },
    wrap: { type: "boolean", anns: ["Setter"] },
    border: { type: "Rectangle", anns: ["Setter"], ctor: () => Rectangle },
    gap: { type: "Point", anns: ["Setter"], ctor: () => Point },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PanelComponent.__clinitDone) return;
    PanelComponent.__clinitDone = true;
  }

  render(graphics) {
    if (__isEmpty(this.children))
    {
      return null;
    }
    let dimension = new Dimension(((this.border.x + this.childDimensions.width) + this.border.width), ((this.border.y + this.childDimensions.height) + this.border.height));
    if ((this.backgroundColor != null))
    {
      let backgroundComponent = new BackgroundComponent();
      backgroundComponent.setRectangle(new Rectangle(this.preferredLocation, dimension));
      backgroundComponent.setBackgroundColor(this.backgroundColor);
      backgroundComponent.render(graphics);
    }
    let baseX = (this.preferredLocation.x + this.border.x);
    let baseY = (this.preferredLocation.y + this.border.y);
    let width = 0;
    let height = 0;
    let x = baseX;
    let y = baseY;
    let childPreferredSize = new Dimension(((this.preferredSize.width - this.border.x) - this.border.width), ((this.preferredSize.height - this.border.y) - this.border.height));
    let totalHeight = 0;
    let totalWidth = 0;
    for (const child of this.children)
    {
      if ((!this.wrap))
      {
        switch (this.orientation) {
          case (typeof VERTICAL === 'undefined' ? null : VERTICAL):
          case (typeof HORIZONTAL === 'undefined' ? null : HORIZONTAL):
        }
      }
      child.setPreferredLocation(new Point(x, y));
      let childDimension = child.render(graphics);
      switch (this.orientation) {
        case (typeof VERTICAL === 'undefined' ? null : VERTICAL):
        case (typeof HORIZONTAL === 'undefined' ? null : HORIZONTAL):
      }
      (totalWidth = Math.max(totalWidth, width));
      (totalHeight = Math.max(totalHeight, height));
      if ((!this.wrap))
      {
        continue;
      }
      switch (this.orientation) {
        case (typeof VERTICAL === 'undefined' ? null : VERTICAL):
        case (typeof HORIZONTAL === 'undefined' ? null : HORIZONTAL):
      }
    }
    if ((this.orientation == ComponentOrientation.HORIZONTAL))
    {
      (totalWidth -= this.gap.x);
    }
    else
    {
      (totalHeight -= this.gap.y);
    }
    this.childDimensions.setSize(totalWidth, totalHeight);
    this.bounds.setLocation(this.preferredLocation);
    this.bounds.setSize(dimension);
    return dimension;
  }

}

