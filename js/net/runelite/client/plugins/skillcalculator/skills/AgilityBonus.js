import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AgilityBonus {
  static WILDERNESS_AGILITY_TICKET_11_TO_50 = Object.assign(new AgilityBonus(), { __enumName: "WILDERNESS_AGILITY_TICKET_11_TO_50" });
  static WILDERNESS_AGILITY_TICKET_51_TO_100 = Object.assign(new AgilityBonus(), { __enumName: "WILDERNESS_AGILITY_TICKET_51_TO_100" });
  static WILDERNESS_AGILITY_TICKET_101_PLUS = Object.assign(new AgilityBonus(), { __enumName: "WILDERNESS_AGILITY_TICKET_101_PLUS" });
  static DESERT_HARD_DIARY = Object.assign(new AgilityBonus(), { __enumName: "DESERT_HARD_DIARY" });
  static FREMENNIK_HARD_DIARY = Object.assign(new AgilityBonus(), { __enumName: "FREMENNIK_HARD_DIARY" });
  name() { return this.__enumName; }
  static values() { return [AgilityBonus.WILDERNESS_AGILITY_TICKET_11_TO_50, AgilityBonus.WILDERNESS_AGILITY_TICKET_51_TO_100, AgilityBonus.WILDERNESS_AGILITY_TICKET_101_PLUS, AgilityBonus.DESERT_HARD_DIARY, AgilityBonus.FREMENNIK_HARD_DIARY]; }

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
    if (AgilityBonus.__clinitDone) return;
    AgilityBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    switch (this) {
      case (typeof WILDERNESS_AGILITY_TICKET_11_TO_50 === 'undefined' ? null : WILDERNESS_AGILITY_TICKET_11_TO_50):
      case (typeof WILDERNESS_AGILITY_TICKET_51_TO_100 === 'undefined' ? null : WILDERNESS_AGILITY_TICKET_51_TO_100):
      case (typeof WILDERNESS_AGILITY_TICKET_101_PLUS === 'undefined' ? null : WILDERNESS_AGILITY_TICKET_101_PLUS):
      default:
    }
  }

}

export const DESERT_HARD_DIARY = AgilityBonus.DESERT_HARD_DIARY;
export const FREMENNIK_HARD_DIARY = AgilityBonus.FREMENNIK_HARD_DIARY;
export const WILDERNESS_AGILITY_TICKET_101_PLUS = AgilityBonus.WILDERNESS_AGILITY_TICKET_101_PLUS;
export const WILDERNESS_AGILITY_TICKET_11_TO_50 = AgilityBonus.WILDERNESS_AGILITY_TICKET_11_TO_50;
export const WILDERNESS_AGILITY_TICKET_51_TO_100 = AgilityBonus.WILDERNESS_AGILITY_TICKET_51_TO_100;

