import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class WoodcuttingBonus {
  static LUMBERJACK_OUTFIT = Object.assign(new WoodcuttingBonus(), { __enumName: "LUMBERJACK_OUTFIT" });
  static FELLING_AXE_RATIONS = Object.assign(new WoodcuttingBonus(), { __enumName: "FELLING_AXE_RATIONS" });
  name() { return this.__enumName; }
  static values() { return [WoodcuttingBonus.LUMBERJACK_OUTFIT, WoodcuttingBonus.FELLING_AXE_RATIONS]; }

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
    if (WoodcuttingBonus.__clinitDone) return;
    WoodcuttingBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    let others = EnumSet.allOf((WoodcuttingBonus).class);
    others.remove(this);
    return others;
  }

}

