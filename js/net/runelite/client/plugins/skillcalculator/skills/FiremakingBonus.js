import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FiremakingBonus {
  static PYROMANCER_OUTFIT = Object.assign(new FiremakingBonus(), { __enumName: "PYROMANCER_OUTFIT" });
  static MORYTANIA_ELITE_DIARY = Object.assign(new FiremakingBonus(), { __enumName: "MORYTANIA_ELITE_DIARY" });
  name() { return this.__enumName; }
  static values() { return [FiremakingBonus.PYROMANCER_OUTFIT, FiremakingBonus.MORYTANIA_ELITE_DIARY]; }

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
    if (FiremakingBonus.__clinitDone) return;
    FiremakingBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    let others = EnumSet.allOf((FiremakingBonus).class);
    others.remove(this);
    return others;
  }

}

