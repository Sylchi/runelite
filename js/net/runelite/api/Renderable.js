import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Node } from './Node.js';

export class Renderable extends Node {
  RENDERMODE_DEFAULT = 0;
  RENDERMODE_SORTED = 1;
  RENDERMODE_SORTED_NO_DEPTH = 2;
  RENDERMODE_UNSORTED = 3;
  RENDERMODE_UNSORTED_NO_DEPTH = 4;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Renderable.__clinitDone) return;
    Renderable.__clinitDone = true;
  }

  getModel() {
  }

  getModelHeight() {
  }

  setModelHeight(modelHeight) {
  }

  getAnimationHeightOffset() {
  }

  getRenderMode() {
  }

}

