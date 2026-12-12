import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TitheFarmPlantType {
  static EMPTY = Object.assign(new TitheFarmPlantType(), { __enumName: "EMPTY" });
  static GOLOVANOVA = Object.assign(new TitheFarmPlantType(), { __enumName: "GOLOVANOVA" });
  static BOLOGANO = Object.assign(new TitheFarmPlantType(), { __enumName: "BOLOGANO" });
  static LOGAVANO = Object.assign(new TitheFarmPlantType(), { __enumName: "LOGAVANO" });
  name() { return this.__enumName; }
  static values() { return [TitheFarmPlantType.EMPTY, TitheFarmPlantType.GOLOVANOVA, TitheFarmPlantType.BOLOGANO, TitheFarmPlantType.LOGAVANO]; }

  name;
  baseId = 0;
  objectIds = 0;
  static plantTypes;

  static __fieldAnns = {
    name: { type: "String", anns: ["Getter"], ctor: () => String },
    baseId: { type: "int", anns: ["Getter"] },
    objectIds: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }],
  };

  constructor(name, baseId, objectIds) {
    (this.name = name);
    (this.baseId = baseId);
    (this.objectIds = objectIds);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TitheFarmPlantType.__clinitDone) return;
    TitheFarmPlantType.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const type of values())
    {
      for (const spotId of type.getObjectIds())
      {
        builder.put(spotId, type);
      }
    }
    (TitheFarmPlantType.plantTypes = builder.build());
  }

  static getPlantType(objectId) {
    TitheFarmPlantType.__clinit();
    return TitheFarmPlantType.plantTypes.get_(objectId);
  }

}

