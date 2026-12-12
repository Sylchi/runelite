import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../Actor.js';

export class GraphicChanged {
  actor;

  getActor() {
    return this.actor;
  }

  setActor(v) {
    this.actor = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GraphicChanged.__clinitDone) return;
    GraphicChanged.__clinitDone = true;
  }

}

