import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FishingBonus {
  static ANGLERS_OUTFIT = Object.assign(new FishingBonus(), { __enumName: "ANGLERS_OUTFIT" });
  static DIABOLIC_WORMS = Object.assign(new FishingBonus(), { __enumName: "DIABOLIC_WORMS" });
  static SHARK_LURE_1 = Object.assign(new FishingBonus(), { __enumName: "SHARK_LURE_1" });
  static SHARK_LURE_3 = Object.assign(new FishingBonus(), { __enumName: "SHARK_LURE_3" });
  static SHARK_LURE_5 = Object.assign(new FishingBonus(), { __enumName: "SHARK_LURE_5" });
  name() { return this.__enumName; }
  static values() { return [FishingBonus.ANGLERS_OUTFIT, FishingBonus.DIABOLIC_WORMS, FishingBonus.SHARK_LURE_1, FishingBonus.SHARK_LURE_3, FishingBonus.SHARK_LURE_5]; }

  name;
  value_;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getValue() {
    return this.value_;
  }

  setValue(v) {
    this.value_ = v;
  }

  constructor(a0, a1) {
    this.name = a0;
    this.value_ = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingBonus.__clinitDone) return;
    FishingBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    switch (this) {
      case (typeof SHARK_LURE_1 === 'undefined' ? null : SHARK_LURE_1):
      case (typeof SHARK_LURE_3 === 'undefined' ? null : SHARK_LURE_3):
      case (typeof SHARK_LURE_5 === 'undefined' ? null : SHARK_LURE_5):
      default:
    }
  }

}

export const DIABOLIC_WORMS = FishingBonus.DIABOLIC_WORMS;
export const SHARK_LURE_1 = FishingBonus.SHARK_LURE_1;
export const SHARK_LURE_3 = FishingBonus.SHARK_LURE_3;
export const SHARK_LURE_5 = FishingBonus.SHARK_LURE_5;

