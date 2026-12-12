import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Dimension } from '../../../../../../../tools/runtime/java/awt/Dimension.js';
import { Point } from '../../../../../../../tools/runtime/java/awt/Point.js';
import { RenderableEntity } from '../RenderableEntity.js';

export class LayoutableRenderableEntity extends RenderableEntity {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LayoutableRenderableEntity.__clinitDone) return;
    LayoutableRenderableEntity.__clinitDone = true;
  }

  getBounds() {
  }

  setPreferredLocation(position) {
  }

  setPreferredSize(dimension) {
  }

}

