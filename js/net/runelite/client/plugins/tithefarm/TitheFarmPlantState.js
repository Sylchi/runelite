import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TitheFarmPlantType } from './TitheFarmPlantType.js';

export class TitheFarmPlantState {
  static UNWATERED = Object.assign(new TitheFarmPlantState(), { __enumName: "UNWATERED" });
  static WATERED = Object.assign(new TitheFarmPlantState(), { __enumName: "WATERED" });
  static DEAD = Object.assign(new TitheFarmPlantState(), { __enumName: "DEAD" });
  static GROWN = Object.assign(new TitheFarmPlantState(), { __enumName: "GROWN" });
  name() { return this.__enumName; }
  static values() { return [TitheFarmPlantState.UNWATERED, TitheFarmPlantState.WATERED, TitheFarmPlantState.DEAD, TitheFarmPlantState.GROWN]; }

  static __clinitDone = false;
  static __clinit() {
    if (TitheFarmPlantState.__clinitDone) return;
    TitheFarmPlantState.__clinitDone = true;
  }

  static getState(objectId) {
    TitheFarmPlantState.__clinit();
    let plantType = TitheFarmPlantType.getPlantType(objectId);
    if ((plantType == null))
    {
      return null;
    }
    let baseId = plantType.getBaseId();
    if ((objectId == baseId))
    {
      return TitheFarmPlantState.GROWN;
    }
    switch (((baseId - objectId) % 3)) {
      case 0:
      case 2:
      default:
    }
  }

}

