import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class SailingBonus {
  static HORIZONS_LURE = Object.assign(new SailingBonus(), { __enumName: "HORIZONS_LURE" });
  static CREW_DECKHANDINESS_3 = Object.assign(new SailingBonus(), { __enumName: "CREW_DECKHANDINESS_3" });
  static CREW_DECKHANDINESS_4 = Object.assign(new SailingBonus(), { __enumName: "CREW_DECKHANDINESS_4" });
  name() { return this.__enumName; }
  static values() { return [SailingBonus.HORIZONS_LURE, SailingBonus.CREW_DECKHANDINESS_3, SailingBonus.CREW_DECKHANDINESS_4]; }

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
    if (SailingBonus.__clinitDone) return;
    SailingBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    switch (this) {
      case (typeof CREW_DECKHANDINESS_3 === 'undefined' ? null : CREW_DECKHANDINESS_3):
      case (typeof CREW_DECKHANDINESS_4 === 'undefined' ? null : CREW_DECKHANDINESS_4):
      default:
    }
  }

}

