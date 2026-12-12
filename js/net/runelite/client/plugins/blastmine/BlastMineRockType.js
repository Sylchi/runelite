import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class BlastMineRockType {
  static NORMAL = Object.assign(new BlastMineRockType(), { __enumName: "NORMAL" });
  static CHISELED = Object.assign(new BlastMineRockType(), { __enumName: "CHISELED" });
  static LOADED = Object.assign(new BlastMineRockType(), { __enumName: "LOADED" });
  static LIT = Object.assign(new BlastMineRockType(), { __enumName: "LIT" });
  static EXPLODED = Object.assign(new BlastMineRockType(), { __enumName: "EXPLODED" });
  name() { return this.__enumName; }
  static values() { return [BlastMineRockType.NORMAL, BlastMineRockType.CHISELED, BlastMineRockType.LOADED, BlastMineRockType.LIT, BlastMineRockType.EXPLODED]; }

  static rockTypes;
  objectIds = 0;

  static __fieldAnns = {
    objectIds: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(objectIds) {
    (this.objectIds = objectIds);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMineRockType.__clinitDone) return;
    BlastMineRockType.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const type of values())
    {
      for (const spotId of type.getObjectIds())
      {
        builder.put(spotId, type);
      }
    }
    (BlastMineRockType.rockTypes = builder.build());
  }

  static getRockType(objectId) {
    BlastMineRockType.__clinit();
    return BlastMineRockType.rockTypes.get_(objectId);
  }

}

