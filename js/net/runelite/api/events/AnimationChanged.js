import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Actor } from '../Actor.js';

export class AnimationChanged {
  actor;

  getActor() {
    return this.actor;
  }

  setActor(v) {
    this.actor = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AnimationChanged.__clinitDone) return;
    AnimationChanged.__clinitDone = true;
  }

}

