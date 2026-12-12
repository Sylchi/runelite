import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Tab } from '../Tab.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PatchImplementation {
  static MUSHROOM = Object.assign(new PatchImplementation(), { __enumName: "MUSHROOM" });
  static HESPORI = Object.assign(new PatchImplementation(), { __enumName: "HESPORI" });
  static ALLOTMENT = Object.assign(new PatchImplementation(), { __enumName: "ALLOTMENT" });
  static HERB = Object.assign(new PatchImplementation(), { __enumName: "HERB" });
  static FLOWER = Object.assign(new PatchImplementation(), { __enumName: "FLOWER" });
  static BUSH = Object.assign(new PatchImplementation(), { __enumName: "BUSH" });
  static FRUIT_TREE = Object.assign(new PatchImplementation(), { __enumName: "FRUIT_TREE" });
  static HOPS = Object.assign(new PatchImplementation(), { __enumName: "HOPS" });
  static TREE = Object.assign(new PatchImplementation(), { __enumName: "TREE" });
  static HARDWOOD_TREE = Object.assign(new PatchImplementation(), { __enumName: "HARDWOOD_TREE" });
  static REDWOOD = Object.assign(new PatchImplementation(), { __enumName: "REDWOOD" });
  static SPIRIT_TREE = Object.assign(new PatchImplementation(), { __enumName: "SPIRIT_TREE" });
  static ANIMA = Object.assign(new PatchImplementation(), { __enumName: "ANIMA" });
  static BELLADONNA = Object.assign(new PatchImplementation(), { __enumName: "BELLADONNA" });
  static CACTUS = Object.assign(new PatchImplementation(), { __enumName: "CACTUS" });
  static CORAL = Object.assign(new PatchImplementation(), { __enumName: "CORAL" });
  static SEAWEED = Object.assign(new PatchImplementation(), { __enumName: "SEAWEED" });
  static CALQUAT = Object.assign(new PatchImplementation(), { __enumName: "CALQUAT" });
  static CELASTRUS = Object.assign(new PatchImplementation(), { __enumName: "CELASTRUS" });
  static GRAPES = Object.assign(new PatchImplementation(), { __enumName: "GRAPES" });
  static CRYSTAL_TREE = Object.assign(new PatchImplementation(), { __enumName: "CRYSTAL_TREE" });
  static COMPOST = Object.assign(new PatchImplementation(), { __enumName: "COMPOST" });
  static BIG_COMPOST = Object.assign(new PatchImplementation(), { __enumName: "BIG_COMPOST" });
  name() { return this.__enumName; }
  static values() { return [PatchImplementation.MUSHROOM, PatchImplementation.HESPORI, PatchImplementation.ALLOTMENT, PatchImplementation.HERB, PatchImplementation.FLOWER, PatchImplementation.BUSH, PatchImplementation.FRUIT_TREE, PatchImplementation.HOPS, PatchImplementation.TREE, PatchImplementation.HARDWOOD_TREE, PatchImplementation.REDWOOD, PatchImplementation.SPIRIT_TREE, PatchImplementation.ANIMA, PatchImplementation.BELLADONNA, PatchImplementation.CACTUS, PatchImplementation.CORAL, PatchImplementation.SEAWEED, PatchImplementation.CALQUAT, PatchImplementation.CELASTRUS, PatchImplementation.GRAPES, PatchImplementation.CRYSTAL_TREE, PatchImplementation.COMPOST, PatchImplementation.BIG_COMPOST]; }

  tab;
  name;
  healthCheckRequired;

  getTab() {
    return this.tab;
  }

  setTab(v) {
    this.tab = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  isHealthCheckRequired() {
    return this.healthCheckRequired;
  }

  setHealthCheckRequired(v) {
    this.healthCheckRequired = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PatchImplementation.__clinitDone) return;
    PatchImplementation.__clinitDone = true;
  }

  forVarbitValue(value_) {
  }

}

