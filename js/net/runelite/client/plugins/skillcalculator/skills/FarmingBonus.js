import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FarmingBonus {
  static FARMERS_OUTFIT = Object.assign(new FarmingBonus(), { __enumName: "FARMERS_OUTFIT" });
  name() { return this.__enumName; }
  static values() { return [FarmingBonus.FARMERS_OUTFIT]; }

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
    if (FarmingBonus.__clinitDone) return;
    FarmingBonus.__clinitDone = true;
  }

}

