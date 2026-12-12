import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class HiscoreSkillType {
  static OVERALL = Object.assign(new HiscoreSkillType(), { __enumName: "OVERALL" });
  static SKILL = Object.assign(new HiscoreSkillType(), { __enumName: "SKILL" });
  static ACTIVITY = Object.assign(new HiscoreSkillType(), { __enumName: "ACTIVITY" });
  static BOSS = Object.assign(new HiscoreSkillType(), { __enumName: "BOSS" });
  name() { return this.__enumName; }
  static values() { return [HiscoreSkillType.OVERALL, HiscoreSkillType.SKILL, HiscoreSkillType.ACTIVITY, HiscoreSkillType.BOSS]; }

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreSkillType.__clinitDone) return;
    HiscoreSkillType.__clinitDone = true;
  }

}

export const ACTIVITY = HiscoreSkillType.ACTIVITY;
export const BOSS = HiscoreSkillType.BOSS;
export const SKILL = HiscoreSkillType.SKILL;

