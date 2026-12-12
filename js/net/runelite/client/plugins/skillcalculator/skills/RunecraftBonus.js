import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class RunecraftBonus {
  static DAEYALT_ESSENCE = Object.assign(new RunecraftBonus(), { __enumName: "DAEYALT_ESSENCE" });
  name() { return this.__enumName; }
  static values() { return [RunecraftBonus.DAEYALT_ESSENCE]; }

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
    if (RunecraftBonus.__clinitDone) return;
    RunecraftBonus.__clinitDone = true;
  }

}

