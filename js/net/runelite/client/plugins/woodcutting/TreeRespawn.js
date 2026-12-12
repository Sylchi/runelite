import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class TreeRespawn {
  worldLocation;
  lenX = 0;
  lenY = 0;
  startTime;
  respawnTime = 0;

  getWorldLocation() {
    return this.worldLocation;
  }

  setWorldLocation(v) {
    this.worldLocation = v;
  }

  getLenX() {
    return this.lenX;
  }

  setLenX(v) {
    this.lenX = v;
  }

  getLenY() {
    return this.lenY;
  }

  setLenY(v) {
    this.lenY = v;
  }

  getStartTime() {
    return this.startTime;
  }

  setStartTime(v) {
    this.startTime = v;
  }

  getRespawnTime() {
    return this.respawnTime;
  }

  setRespawnTime(v) {
    this.respawnTime = v;
  }

  constructor(a0, a1, a2, a3, a4) {
    this.worldLocation = a0;
    this.lenX = a1;
    this.lenY = a2;
    this.startTime = a3;
    this.respawnTime = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (TreeRespawn.__clinitDone) return;
    TreeRespawn.__clinitDone = true;
  }

  isExpired() {
    return Instant.now().isAfter(this.startTime.plusMillis(this.respawnTime));
  }

}

