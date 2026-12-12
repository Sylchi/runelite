import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { GameObject } from '../../../api/GameObject.js';
import { BlastMineRockType } from './BlastMineRockType.js';

export class BlastMineRock {
  static __f_PLANT_TIME_done = false;
  static get PLANT_TIME() {
    if (!BlastMineRock.__f_PLANT_TIME_done) { BlastMineRock.__f_PLANT_TIME_done = true; BlastMineRock.__f_PLANT_TIME = Duration.ofSeconds(30); }
    return BlastMineRock.__f_PLANT_TIME;
  }
  static set PLANT_TIME(v) { BlastMineRock.__f_PLANT_TIME = v; BlastMineRock.__f_PLANT_TIME_done = true; }
  static __f_FUSE_TIME_done = false;
  static get FUSE_TIME() {
    if (!BlastMineRock.__f_FUSE_TIME_done) { BlastMineRock.__f_FUSE_TIME_done = true; BlastMineRock.__f_FUSE_TIME = Duration.ofMillis(4200); }
    return BlastMineRock.__f_FUSE_TIME;
  }
  static set FUSE_TIME(v) { BlastMineRock.__f_FUSE_TIME = v; BlastMineRock.__f_FUSE_TIME_done = true; }
  gameObject;
  type;
  creationTime = Instant.now();

  static __fieldAnns = {
    gameObject: { type: "GameObject", anns: ["Getter"] },
    type: { type: "BlastMineRockType", anns: ["Getter"], ctor: () => BlastMineRockType },
  };

  static __ctorParams = {
    2: [{ type: "GameObject" }, { type: "BlastMineRockType", ctor: () => BlastMineRockType }],
  };

  constructor(gameObject, blastMineRockType) {
    (this.gameObject = gameObject);
    (this.type = blastMineRockType);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMineRock.__clinitDone) return;
    BlastMineRock.__clinitDone = true;
  }

  getRemainingFuseTimeRelative() {
    let duration = Duration.between(this.creationTime, Instant.now());
    return ((__cmp(duration, BlastMineRock.FUSE_TIME) < 0) ? (duration.toMillis() / BlastMineRock.FUSE_TIME.toMillis()) : 1);
  }

  getRemainingTimeRelative() {
    let duration = Duration.between(this.creationTime, Instant.now());
    return ((__cmp(duration, BlastMineRock.PLANT_TIME) < 0) ? (duration.toMillis() / BlastMineRock.PLANT_TIME.toMillis()) : 1);
  }

}

