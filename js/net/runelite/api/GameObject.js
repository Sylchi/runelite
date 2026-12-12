import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { TileObject } from './TileObject.js';

export class GameObject extends TileObject {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameObject.__clinitDone) return;
    GameObject.__clinitDone = true;
  }

  sizeX() {
  }

  sizeY() {
  }

  getSceneMinLocation() {
  }

  getSceneMaxLocation() {
  }

  getConvexHull() {
  }

  getOrientation() {
  }

  getRenderable() {
  }

  getModelOrientation() {
  }

  getConfig() {
  }

}

