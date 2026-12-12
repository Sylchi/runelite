import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IllegalArgumentException } from '../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';

export class Experience {
  static __f_MAX_REAL_LEVEL_done = false;
  static get MAX_REAL_LEVEL() {
    if (!Experience.__f_MAX_REAL_LEVEL_done) { Experience.__f_MAX_REAL_LEVEL_done = true; Experience.__f_MAX_REAL_LEVEL = 99; }
    return Experience.__f_MAX_REAL_LEVEL;
  }
  static set MAX_REAL_LEVEL(v) { Experience.__f_MAX_REAL_LEVEL = v; Experience.__f_MAX_REAL_LEVEL_done = true; }
  static __f_MAX_VIRT_LEVEL_done = false;
  static get MAX_VIRT_LEVEL() {
    if (!Experience.__f_MAX_VIRT_LEVEL_done) { Experience.__f_MAX_VIRT_LEVEL_done = true; Experience.__f_MAX_VIRT_LEVEL = 126; }
    return Experience.__f_MAX_VIRT_LEVEL;
  }
  static set MAX_VIRT_LEVEL(v) { Experience.__f_MAX_VIRT_LEVEL = v; Experience.__f_MAX_VIRT_LEVEL_done = true; }
  static __f_MAX_SKILL_XP_done = false;
  static get MAX_SKILL_XP() {
    if (!Experience.__f_MAX_SKILL_XP_done) { Experience.__f_MAX_SKILL_XP_done = true; Experience.__f_MAX_SKILL_XP = 200000000; }
    return Experience.__f_MAX_SKILL_XP;
  }
  static set MAX_SKILL_XP(v) { Experience.__f_MAX_SKILL_XP = v; Experience.__f_MAX_SKILL_XP_done = true; }
  static __f_MAX_COMBAT_LEVEL_done = false;
  static get MAX_COMBAT_LEVEL() {
    if (!Experience.__f_MAX_COMBAT_LEVEL_done) { Experience.__f_MAX_COMBAT_LEVEL_done = true; Experience.__f_MAX_COMBAT_LEVEL = 126; }
    return Experience.__f_MAX_COMBAT_LEVEL;
  }
  static set MAX_COMBAT_LEVEL(v) { Experience.__f_MAX_COMBAT_LEVEL = v; Experience.__f_MAX_COMBAT_LEVEL_done = true; }
  static __f_XP_FOR_LEVEL_done = false;
  static get XP_FOR_LEVEL() {
    if (!Experience.__f_XP_FOR_LEVEL_done) { Experience.__f_XP_FOR_LEVEL_done = true; Experience.__f_XP_FOR_LEVEL = new Int32Array(Experience.MAX_VIRT_LEVEL); }
    return Experience.__f_XP_FOR_LEVEL;
  }
  static set XP_FOR_LEVEL(v) { Experience.__f_XP_FOR_LEVEL = v; Experience.__f_XP_FOR_LEVEL_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Experience.__clinitDone) return;
    Experience.__clinitDone = true;
    let xp = 0;
    for (let level = 1; (level <= Experience.MAX_VIRT_LEVEL); (level++))
    {
      (Experience.XP_FOR_LEVEL[(level - 1)] = (Math.trunc(xp / 4)));
      let difference = (((level + (300 * Math.pow(2, (level / 7))))) | 0);
      (xp += difference);
    }
  }

  static getXpForLevel(level) {
    Experience.__clinit();
    if (((level < 1) || (level > Experience.MAX_VIRT_LEVEL)))
    {
      throw new IllegalArgumentException((level + " is not a valid level"));
    }
    return Experience.XP_FOR_LEVEL[(level - 1)];
  }

  static getLevelForXp(xp) {
    Experience.__clinit();
    if ((xp < 0))
    {
      throw new IllegalArgumentException((("XP (" + xp) + ") must not be negative"));
    }
    let low = 0;
    let high = (Experience.XP_FOR_LEVEL.length - 1);
    while ((low <= high))
    {
      let mid = (low + (Math.trunc((high - low) / 2)));
      let xpForLevel = Experience.XP_FOR_LEVEL[mid];
      if ((xp < xpForLevel))
      {
        (high = (mid - 1));
      }
      else
      if ((xp > xpForLevel))
      {
        (low = (mid + 1));
      }
      else
      {
        return (mid + 1);
      }
    }
    return (high + 1);
  }

  static getMeleeRangeOrMagicCombatLevelContribution(attackLevel, strengthLevel, magicLevel, rangeLevel) {
    Experience.__clinit();
    let melee = (0.325 * (attackLevel + strengthLevel));
    let range = (0.325 * ((Math.trunc(rangeLevel / 2)) + rangeLevel));
    let magic = (0.325 * ((Math.trunc(magicLevel / 2)) + magicLevel));
    return Math.max(melee, Math.max(range, magic));
  }

  static getCombatLevelPrecise(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let base = (0.25 * ((defenceLevel + hitpointsLevel) + (Math.trunc(prayerLevel / 2))));
    let typeContribution = Experience.getMeleeRangeOrMagicCombatLevelContribution(attackLevel, strengthLevel, magicLevel, rangeLevel);
    return (base + typeContribution);
  }

  static getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    return ((Experience.getCombatLevelPrecise(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel)) | 0);
  }

  static getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let nextCombatLevel = (Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) + 1);
    return ((((Math.ceil((((-10) / 13) * (((defenceLevel + hitpointsLevel) + Math.floor((Math.trunc(prayerLevel / 2)))) - (4 * nextCombatLevel))))) | 0) - strengthLevel) - attackLevel);
  }

  static getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let nextCombatLevel = (Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) + 1);
    let typeContribution = Experience.getMeleeRangeOrMagicCombatLevelContribution(attackLevel, strengthLevel, magicLevel, rangeLevel);
    return ((((Math.ceil((((4 * nextCombatLevel) - Math.floor((Math.trunc(prayerLevel / 2)))) - (4 * typeContribution)))) | 0) - hitpointsLevel) - defenceLevel);
  }

  static getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let nextCombatLevel = (Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) + 1);
    return (((Math.ceil(((2 / 3) * Math.ceil((((-10) / 13) * (((hitpointsLevel + defenceLevel) - (4 * nextCombatLevel)) + Math.floor((Math.trunc(prayerLevel / 2))))))))) | 0) - magicLevel);
  }

  static getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let nextCombatLevel = (Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) + 1);
    return (((Math.ceil(((2 / 3) * Math.ceil((((-10) / 13) * (((hitpointsLevel + defenceLevel) - (4 * nextCombatLevel)) + Math.floor((Math.trunc(prayerLevel / 2))))))))) | 0) - rangeLevel);
  }

  static getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) {
    Experience.__clinit();
    let nextCombatLevel = (Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel) + 1);
    let typeContribution = Experience.getMeleeRangeOrMagicCombatLevelContribution(attackLevel, strengthLevel, magicLevel, rangeLevel);
    return ((2 * ((Math.ceil(((((-hitpointsLevel) - defenceLevel) + (4 * nextCombatLevel)) - (4 * typeContribution)))) | 0)) - prayerLevel);
  }

}

