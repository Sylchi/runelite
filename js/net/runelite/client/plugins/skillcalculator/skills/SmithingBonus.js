import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class SmithingBonus {
  static GOLDSMITH_GAUNTLETS = Object.assign(new SmithingBonus(), { __enumName: "GOLDSMITH_GAUNTLETS" });
  name() { return this.__enumName; }
  static values() { return [SmithingBonus.GOLDSMITH_GAUNTLETS]; }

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
    if (SmithingBonus.__clinitDone) return;
    SmithingBonus.__clinitDone = true;
  }

}

