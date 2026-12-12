import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Skill } from '../../../api/Skill.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AttackStyle {
  static ACCURATE = Object.assign(new AttackStyle(), { __enumName: "ACCURATE" });
  static AGGRESSIVE = Object.assign(new AttackStyle(), { __enumName: "AGGRESSIVE" });
  static DEFENSIVE = Object.assign(new AttackStyle(), { __enumName: "DEFENSIVE" });
  static CONTROLLED = Object.assign(new AttackStyle(), { __enumName: "CONTROLLED" });
  static RANGING = Object.assign(new AttackStyle(), { __enumName: "RANGING" });
  static LONGRANGE = Object.assign(new AttackStyle(), { __enumName: "LONGRANGE" });
  static CASTING = Object.assign(new AttackStyle(), { __enumName: "CASTING" });
  static DEFENSIVE_CASTING = Object.assign(new AttackStyle(), { __enumName: "DEFENSIVE_CASTING" });
  static OTHER = Object.assign(new AttackStyle(), { __enumName: "OTHER" });
  name() { return this.__enumName; }
  static values() { return [AttackStyle.ACCURATE, AttackStyle.AGGRESSIVE, AttackStyle.DEFENSIVE, AttackStyle.CONTROLLED, AttackStyle.RANGING, AttackStyle.LONGRANGE, AttackStyle.CASTING, AttackStyle.DEFENSIVE_CASTING, AttackStyle.OTHER]; }

  name;
  skills;

  static __fieldAnns = {
    name: { type: "String", anns: ["Getter"], ctor: () => String },
    skills: { type: "Skill", anns: ["Getter"], ctor: () => Skill },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Skill", ctor: () => Skill }],
  };

  constructor(name, skills) {
    (this.name = name);
    (this.skills = skills);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AttackStyle.__clinitDone) return;
    AttackStyle.__clinitDone = true;
  }

}

export const CASTING = AttackStyle.CASTING;
export const DEFENSIVE = AttackStyle.DEFENSIVE;
export const DEFENSIVE_CASTING = AttackStyle.DEFENSIVE_CASTING;
export const OTHER = AttackStyle.OTHER;

