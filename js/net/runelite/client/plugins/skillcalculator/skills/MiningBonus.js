import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MiningBonus {
  static PROSPECTOR_KIT = Object.assign(new MiningBonus(), { __enumName: "PROSPECTOR_KIT" });
  name() { return this.__enumName; }
  static values() { return [MiningBonus.PROSPECTOR_KIT]; }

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
    if (MiningBonus.__clinitDone) return;
    MiningBonus.__clinitDone = true;
  }

}

