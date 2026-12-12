import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillBonus } from './SkillBonus.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PrayerBonus {
  static BONECRUSHER = Object.assign(new PrayerBonus(), { __enumName: "BONECRUSHER" });
  static SACRED_BONE_BURNER = Object.assign(new PrayerBonus(), { __enumName: "SACRED_BONE_BURNER" });
  static SINISTER_OFFERING = Object.assign(new PrayerBonus(), { __enumName: "SINISTER_OFFERING" });
  static LIT_GILDED_ALTAR = Object.assign(new PrayerBonus(), { __enumName: "LIT_GILDED_ALTAR" });
  static ECTOFUNTUS = Object.assign(new PrayerBonus(), { __enumName: "ECTOFUNTUS" });
  static CHAOS_ALTAR = Object.assign(new PrayerBonus(), { __enumName: "CHAOS_ALTAR" });
  static BLESSED_SUNFIRE_WINE = Object.assign(new PrayerBonus(), { __enumName: "BLESSED_SUNFIRE_WINE" });
  static DEMONIC_OFFERING = Object.assign(new PrayerBonus(), { __enumName: "DEMONIC_OFFERING" });
  static MORYTANIA_DIARY_3_SHADES = Object.assign(new PrayerBonus(), { __enumName: "MORYTANIA_DIARY_3_SHADES" });
  static ZEALOT_ROBES = Object.assign(new PrayerBonus(), { __enumName: "ZEALOT_ROBES" });
  name() { return this.__enumName; }
  static values() { return [PrayerBonus.BONECRUSHER, PrayerBonus.SACRED_BONE_BURNER, PrayerBonus.SINISTER_OFFERING, PrayerBonus.LIT_GILDED_ALTAR, PrayerBonus.ECTOFUNTUS, PrayerBonus.CHAOS_ALTAR, PrayerBonus.BLESSED_SUNFIRE_WINE, PrayerBonus.DEMONIC_OFFERING, PrayerBonus.MORYTANIA_DIARY_3_SHADES, PrayerBonus.ZEALOT_ROBES]; }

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
    if (PrayerBonus.__clinitDone) return;
    PrayerBonus.__clinitDone = true;
  }

  getCanBeStackedWith() {
    switch (this) {
      case (typeof ECTOFUNTUS === 'undefined' ? null : ECTOFUNTUS):
      case (typeof LIT_GILDED_ALTAR === 'undefined' ? null : LIT_GILDED_ALTAR):
      case (typeof CHAOS_ALTAR === 'undefined' ? null : CHAOS_ALTAR):
      case (typeof SINISTER_OFFERING === 'undefined' ? null : SINISTER_OFFERING):
      case (typeof BONECRUSHER === 'undefined' ? null : BONECRUSHER):
      case (typeof SACRED_BONE_BURNER === 'undefined' ? null : SACRED_BONE_BURNER):
      case (typeof ZEALOT_ROBES === 'undefined' ? null : ZEALOT_ROBES):
      default:
    }
  }

}

export const BLESSED_SUNFIRE_WINE = PrayerBonus.BLESSED_SUNFIRE_WINE;
export const DEMONIC_OFFERING = PrayerBonus.DEMONIC_OFFERING;
export const MORYTANIA_DIARY_3_SHADES = PrayerBonus.MORYTANIA_DIARY_3_SHADES;
export const SACRED_BONE_BURNER = PrayerBonus.SACRED_BONE_BURNER;
export const ZEALOT_ROBES = PrayerBonus.ZEALOT_ROBES;

