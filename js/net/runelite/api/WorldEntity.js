import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { CameraFocusableEntity } from './CameraFocusableEntity.js';
import { LocalPoint } from './coords/LocalPoint.js';

export class WorldEntity extends CameraFocusableEntity {
  OWNER_TYPE_NOT_PLAYER = 0;
  OWNER_TYPE_OTHER_PLAYER = 1;
  OWNER_TYPE_SELF_PLAYER = 2;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldEntity.__clinitDone) return;
    WorldEntity.__clinitDone = true;
  }

  getWorldView() {
  }

  getLocalLocation() {
  }

  getOrientation() {
  }

  getTargetLocation() {
  }

  getTargetOrientation() {
  }

  transformToMainWorld(point) {
  }

  isHiddenForOverlap() {
  }

  getConfig() {
  }

  getOwnerType() {
  }

}

