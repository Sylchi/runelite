import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingRegion } from './FarmingRegion.js';
import { PatchImplementation } from './PatchImplementation.js';

export class FarmingPatch {
  region;
  name;
  varbit = 0;
  implementation;
  farmer = 0;
  patchNumber = 0;

  getRegion() {
    return this.region;
  }

  setRegion(v) {
    this.region = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getVarbit() {
    return this.varbit;
  }

  setVarbit(v) {
    this.varbit = v;
  }

  getImplementation() {
    return this.implementation;
  }

  setImplementation(v) {
    this.implementation = v;
  }

  getFarmer() {
    return this.farmer;
  }

  setFarmer(v) {
    this.farmer = v;
  }

  getPatchNumber() {
    return this.patchNumber;
  }

  setPatchNumber(v) {
    this.patchNumber = v;
  }

  static __fieldAnns = {
    region: { type: "FarmingRegion", anns: ["Setter(AccessLevel.PACKAGE)","ToString.Include"], ctor: () => FarmingRegion },
    name: { type: "String", anns: ["ToString.Include"], ctor: () => String },
    varbit: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
    implementation: { type: "PatchImplementation", anns: ["ToString.Include"], ctor: () => PatchImplementation },
  };

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "PatchImplementation", ctor: () => PatchImplementation }],
    4: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "PatchImplementation", ctor: () => PatchImplementation }, { type: "int" }],
    5: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "PatchImplementation", ctor: () => PatchImplementation }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[2] instanceof PatchImplementation) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[2] instanceof PatchImplementation && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number' && __args[2] instanceof PatchImplementation && typeof __args[3] === 'number' && typeof __args[4] === 'number') {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(name, varbit, implementation) {
    this.__ctor1(name, varbit, implementation, (-1));
  }

  __ctor1(name, varbit, implementation, farmer) {
    this.__ctor2(name, varbit, implementation, farmer, (-1));
  }

  __ctor2(name, varbit, implementation, farmer, patchNumber) {
    (this.name = name);
    (this.varbit = varbit);
    (this.implementation = implementation);
    (this.farmer = farmer);
    (this.patchNumber = patchNumber);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FarmingPatch.__clinitDone) return;
    FarmingPatch.__clinitDone = true;
  }

  configKey() {
    return ((this.region.getRegionID() + ".") + this.varbit);
  }

  notifyConfigKey() {
    return ((((TimeTrackingConfig.NOTIFY + ".") + this.region.getRegionID()) + ".") + this.varbit);
  }

}

