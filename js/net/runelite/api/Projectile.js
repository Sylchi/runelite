import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Renderable } from './Renderable.js';

export class Projectile extends Renderable {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Projectile.__clinitDone) return;
    Projectile.__clinitDone = true;
  }

  getId() {
  }

  getSourceLevel() {
  }

  getSourcePoint() {
  }

  getSourceActor() {
  }

  getTargetLevel() {
  }

  getTargetPoint() {
  }

  getTargetActor() {
  }

  getInteracting() {
    return this.getTargetActor();
  }

  getTarget() {
  }

  getX1() {
  }

  getY1() {
  }

  getFloor() {
  }

  getHeight() {
  }

  getEndHeight() {
  }

  getStartCycle() {
  }

  getEndCycle() {
  }

  setEndCycle(cycle) {
  }

  getRemainingCycles() {
  }

  getSlope() {
  }

  getStartPos() {
  }

  getStartHeight() {
  }

  getX() {
  }

  getY() {
  }

  getZ() {
  }

  getOrientation() {
  }

  getAnimation() {
  }

  getAnimationFrame() {
  }

}

