import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Projectile } from '../Projectile.js';
import { LocalPoint } from '../coords/LocalPoint.js';

export class ProjectileMoved {
  projectile;
  position;
  z = 0;

  getProjectile() {
    return this.projectile;
  }

  setProjectile(v) {
    this.projectile = v;
  }

  getPosition() {
    return this.position;
  }

  setPosition(v) {
    this.position = v;
  }

  getZ() {
    return this.z;
  }

  setZ(v) {
    this.z = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ProjectileMoved.__clinitDone) return;
    ProjectileMoved.__clinitDone = true;
  }

}

