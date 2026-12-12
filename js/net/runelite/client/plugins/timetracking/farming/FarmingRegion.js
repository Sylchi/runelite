import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingPatch } from './FarmingPatch.js';

export class FarmingRegion {
  name;
  regionID = 0;
  definite;
  patches;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getRegionID() {
    return this.regionID;
  }

  setRegionID(v) {
    this.regionID = v;
  }

  isDefinite() {
    return this.definite;
  }

  setDefinite(v) {
    this.definite = v;
  }

  getPatches() {
    return this.patches;
  }

  setPatches(v) {
    this.patches = v;
  }

  static __ctorParams = {
    4: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "boolean" }, { type: "FarmingPatch", ctor: () => FarmingPatch }],
  };

  constructor(name, regionID, definite, patches) {
    (this.name = name);
    (this.regionID = regionID);
    (this.definite = definite);
    (this.patches = patches);
    for (const p of patches)
    {
      p.setRegion(this);
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingRegion.__clinitDone) return;
    FarmingRegion.__clinitDone = true;
  }

  isInBounds(loc) {
    return true;
  }

  toString() {
    return this.name;
  }

}

