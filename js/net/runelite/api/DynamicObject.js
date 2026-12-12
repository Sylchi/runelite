import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Renderable } from './Renderable.js';

export class DynamicObject extends Renderable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DynamicObject.__clinitDone) return;
    DynamicObject.__clinitDone = true;
  }

  getAnimation() {
  }

  getAnimFrame() {
  }

  getAnimCycle() {
  }

  getModelZbuf() {
  }

  getRecordedObjectComposition() {
  }

}

