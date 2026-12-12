import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { TileObject } from './TileObject.js';

export class GroundObject extends TileObject {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundObject.__clinitDone) return;
    GroundObject.__clinitDone = true;
  }

  getRenderable() {
  }

  getConvexHull() {
  }

  getConfig() {
  }

}

