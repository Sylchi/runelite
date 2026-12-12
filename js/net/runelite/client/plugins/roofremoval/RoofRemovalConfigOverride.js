import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';

export class RoofRemovalConfigOverride {
  static POH = Object.assign(new RoofRemovalConfigOverride(), { __enumName: "POH" });
  name() { return this.__enumName; }
  static values() { return [RoofRemovalConfigOverride.POH]; }

  enabled;
  regions;

  getEnabled() {
    return this.enabled;
  }

  setEnabled(v) {
    this.enabled = v;
  }

  getRegions() {
    return this.regions;
  }

  setRegions(v) {
    this.regions = v;
  }

  static __ctorParams = {
    2: [{ type: "Predicate" }, { type: "Integer", ctor: () => Integer }],
  };

  constructor(enabled, regions) {
    (this.enabled = enabled);
    (this.regions = Arrays.asList(regions));
  }

  static __clinitDone = false;
  static __clinit() {
    if (RoofRemovalConfigOverride.__clinitDone) return;
    RoofRemovalConfigOverride.__clinitDone = true;
  }

}

