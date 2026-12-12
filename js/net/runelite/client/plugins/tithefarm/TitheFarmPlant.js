import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { GameObject } from '../../../api/GameObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { TitheFarmPlantState } from './TitheFarmPlantState.js';
import { TitheFarmPlantType } from './TitheFarmPlantType.js';

export class TitheFarmPlant {
  static __f_PLANT_TIME_done = false;
  static get PLANT_TIME() {
    if (!TitheFarmPlant.__f_PLANT_TIME_done) { TitheFarmPlant.__f_PLANT_TIME_done = true; TitheFarmPlant.__f_PLANT_TIME = Duration.ofMinutes(1); }
    return TitheFarmPlant.__f_PLANT_TIME;
  }
  static set PLANT_TIME(v) { TitheFarmPlant.__f_PLANT_TIME = v; TitheFarmPlant.__f_PLANT_TIME_done = true; }
  planted;
  state;
  type;
  gameObject;
  worldLocation;

  static __fieldAnns = {
    planted: { type: "Instant", anns: ["Getter","Setter"], ctor: () => Instant },
    state: { type: "TitheFarmPlantState", anns: ["Getter"], ctor: () => TitheFarmPlantState },
    type: { type: "TitheFarmPlantType", anns: ["Getter"], ctor: () => TitheFarmPlantType },
    gameObject: { type: "GameObject", anns: ["Getter"] },
    worldLocation: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
  };

  static __ctorParams = {
    3: [{ type: "TitheFarmPlantState", ctor: () => TitheFarmPlantState }, { type: "TitheFarmPlantType", ctor: () => TitheFarmPlantType }, { type: "GameObject" }],
  };

  constructor(state, type, gameObject) {
    (this.planted = Instant.now());
    (this.state = state);
    (this.type = type);
    (this.gameObject = gameObject);
    (this.worldLocation = gameObject.getWorldLocation());
  }

  static __clinitDone = false;
  static __clinit() {
    if (TitheFarmPlant.__clinitDone) return;
    TitheFarmPlant.__clinitDone = true;
  }

  getPlantTimeRelative() {
    let duration = Duration.between(this.planted, Instant.now());
    return ((__cmp(duration, TitheFarmPlant.PLANT_TIME) < 0) ? (duration.toMillis() / TitheFarmPlant.PLANT_TIME.toMillis()) : 1);
  }

}

