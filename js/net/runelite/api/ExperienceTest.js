import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Experience } from './Experience.js';
import { assertEquals } from '../../../../tools/runtime/org/junit/Assert.js';
import { Integer } from '../../../../tools/runtime/java/lang/Integer.js';

export class ExperienceTest {
  static __f_XP_FOR_99_done = false;
  static get XP_FOR_99() {
    if (!ExperienceTest.__f_XP_FOR_99_done) { ExperienceTest.__f_XP_FOR_99_done = true; ExperienceTest.__f_XP_FOR_99 = 13034431; }
    return ExperienceTest.__f_XP_FOR_99;
  }
  static set XP_FOR_99(v) { ExperienceTest.__f_XP_FOR_99 = v; ExperienceTest.__f_XP_FOR_99_done = true; }
  static __f_XP_FOR_126_done = false;
  static get XP_FOR_126() {
    if (!ExperienceTest.__f_XP_FOR_126_done) { ExperienceTest.__f_XP_FOR_126_done = true; ExperienceTest.__f_XP_FOR_126 = 188884740; }
    return ExperienceTest.__f_XP_FOR_126;
  }
  static set XP_FOR_126(v) { ExperienceTest.__f_XP_FOR_126 = v; ExperienceTest.__f_XP_FOR_126_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ExperienceTest.__clinitDone) return;
    ExperienceTest.__clinitDone = true;
  }

  testGetXpForLevel() {
    let xp = Experience.getXpForLevel(99);
    assertEquals(ExperienceTest.XP_FOR_99, xp);
    (xp = Experience.getXpForLevel(126));
    assertEquals(ExperienceTest.XP_FOR_126, xp);
    (xp = Experience.getXpForLevel(1));
    assertEquals(0, xp);
  }

  testGetXpForHighLevel() {
    let xp = Experience.getXpForLevel(Integer.MAX_VALUE);
  }

  testGetXpForLowLevel() {
    let xp = Experience.getXpForLevel(0);
  }

  testGetLevelForXp() {
    let level = Experience.getLevelForXp(ExperienceTest.XP_FOR_99);
    assertEquals(99, level);
    (level = Experience.getLevelForXp((ExperienceTest.XP_FOR_99 - 1)));
    assertEquals(98, level);
    (level = Experience.getLevelForXp(ExperienceTest.XP_FOR_126));
    assertEquals(126, level);
    (level = Experience.getLevelForXp((ExperienceTest.XP_FOR_126 - 1)));
    assertEquals(125, level);
    (level = Experience.getLevelForXp(Integer.MAX_VALUE));
    assertEquals(126, level);
    (level = Experience.getLevelForXp(0));
    assertEquals(1, level);
  }

  testGetLevelForNegativeXP() {
    Experience.getLevelForXp((-1));
  }

  testGetCombatLevel() {
    assertEquals(126, Experience.getCombatLevel(99, 99, 99, 99, 70, 42, 98));
    assertEquals(40, Experience.getCombatLevel(27, 22, 1, 36, 64, 45, 1));
  }

  testNewPlayerNextCombatLevel() {
    let attackLevel = 1;
    let strengthLevel = 1;
    let defenceLevel = 1;
    let hitpointsLevel = 10;
    let magicLevel = 1;
    let rangeLevel = 1;
    let prayerLevel = 1;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(3, combatLevel);
    assertEquals(2, meleeNeed);
    assertEquals(3, hpDefNeed);
    assertEquals(2, rangeNeed);
    assertEquals(2, magicNeed);
    assertEquals(5, prayerNeed);
  }

  testAll10NextCombatLevel() {
    let attackLevel = 10;
    let strengthLevel = 10;
    let defenceLevel = 10;
    let hitpointsLevel = 10;
    let magicLevel = 10;
    let rangeLevel = 10;
    let prayerLevel = 10;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(12, combatLevel);
    assertEquals(1, meleeNeed);
    assertEquals(1, hpDefNeed);
    assertEquals(4, rangeNeed);
    assertEquals(4, magicNeed);
    assertEquals(2, prayerNeed);
  }

  testPlayerBmidNextCombatLevel() {
    let attackLevel = 65;
    let strengthLevel = 70;
    let defenceLevel = 60;
    let hitpointsLevel = 71;
    let magicLevel = 73;
    let rangeLevel = 75;
    let prayerLevel = 56;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(83, combatLevel);
    assertEquals(2, meleeNeed);
    assertEquals(2, hpDefNeed);
    assertEquals(17, rangeNeed);
    assertEquals(19, magicNeed);
    assertEquals(4, prayerNeed);
  }

  testPlayerRuneliteNextCombatLevel() {
    let attackLevel = 43;
    let strengthLevel = 36;
    let defenceLevel = 1;
    let hitpointsLevel = 42;
    let magicLevel = 64;
    let rangeLevel = 51;
    let prayerLevel = 15;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(43, combatLevel);
    assertEquals(18, meleeNeed);
    assertEquals(2, hpDefNeed);
    assertEquals(14, rangeNeed);
    assertEquals(1, magicNeed);
    assertEquals(3, prayerNeed);
  }

  testPlayerZezimaNextCombatLevel() {
    let attackLevel = 74;
    let strengthLevel = 74;
    let defenceLevel = 72;
    let hitpointsLevel = 72;
    let magicLevel = 60;
    let rangeLevel = 44;
    let prayerLevel = 52;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(90, combatLevel);
    assertEquals(2, meleeNeed);
    assertEquals(2, hpDefNeed);
    assertEquals(4, prayerNeed);
  }

  testPrayerLevelsNeeded() {
    let attackLevel = 99;
    let strengthLevel = 99;
    let defenceLevel = 99;
    let hitpointsLevel = 99;
    let magicLevel = 99;
    let rangeLevel = 99;
    let prayerLevel = 89;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(124, combatLevel);
    assertEquals(1, prayerNeed);
  }

  testEvenPrayerLevelsNeededWhenNearNextCombatLevel() {
    let attackLevel = 74;
    let strengthLevel = 75;
    let defenceLevel = 72;
    let hitpointsLevel = 72;
    let magicLevel = 60;
    let rangeLevel = 44;
    let prayerLevel = 52;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(90, combatLevel);
    assertEquals(2, prayerNeed);
  }

  testOddPrayerLevelsNeededWhenNearNextCombatLevel() {
    let attackLevel = 74;
    let strengthLevel = 75;
    let defenceLevel = 72;
    let hitpointsLevel = 72;
    let magicLevel = 60;
    let rangeLevel = 44;
    let prayerLevel = 53;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(90, combatLevel);
    assertEquals(1, prayerNeed);
  }

  testNextMagicLevelBarelyReachesNextCombatLevel() {
    let attackLevel = 40;
    let strengthLevel = 44;
    let defenceLevel = 46;
    let hitpointsLevel = 39;
    let magicLevel = 57;
    let rangeLevel = 40;
    let prayerLevel = 29;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(52, combatLevel);
    assertEquals(3, meleeNeed);
    assertEquals(3, hpDefNeed);
    assertEquals(18, rangeNeed);
    assertEquals(1, magicNeed);
    assertEquals(5, prayerNeed);
  }

  testRangeMagicLevelsNeeded() {
    let attackLevel = 60;
    let strengthLevel = 69;
    let defenceLevel = 1;
    let hitpointsLevel = 78;
    let magicLevel = 85;
    let rangeLevel = 85;
    let prayerLevel = 52;
    let combatLevel = Experience.getCombatLevel(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let meleeNeed = Experience.getNextCombatLevelMelee(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let hpDefNeed = Experience.getNextCombatLevelHpDef(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let rangeNeed = Experience.getNextCombatLevelRange(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let magicNeed = Experience.getNextCombatLevelMagic(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    let prayerNeed = Experience.getNextCombatLevelPrayer(attackLevel, strengthLevel, defenceLevel, hitpointsLevel, magicLevel, rangeLevel, prayerLevel);
    assertEquals(68, combatLevel);
    assertEquals(3, meleeNeed);
    assertEquals(4, hpDefNeed);
    assertEquals(3, rangeNeed);
    assertEquals(3, magicNeed);
    assertEquals(8, prayerNeed);
  }

}

