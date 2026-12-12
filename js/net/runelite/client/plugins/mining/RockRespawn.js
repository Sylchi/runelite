import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Rock } from './Rock.js';

export class RockRespawn {
  rock;
  worldPoint;
  startTime;
  respawnTime = 0;
  zOffset = 0;

  getRock() {
    return this.rock;
  }

  setRock(v) {
    this.rock = v;
  }

  getWorldPoint() {
    return this.worldPoint;
  }

  setWorldPoint(v) {
    this.worldPoint = v;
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

  getZOffset() {
    return this.zOffset;
  }

  setZOffset(v) {
    this.zOffset = v;
  }

  constructor(a0, a1, a2, a3, a4) {
    this.rock = a0;
    this.worldPoint = a1;
    this.startTime = a2;
    this.respawnTime = a3;
    this.zOffset = a4;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RockRespawn.__clinitDone) return;
    RockRespawn.__clinitDone = true;
  }

  isExpired() {
    return Instant.now().isAfter(this.startTime.plusMillis(this.respawnTime));
  }

}

