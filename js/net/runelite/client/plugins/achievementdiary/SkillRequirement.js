import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Requirement } from './Requirement.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';

export class SkillRequirement {
  skill;
  level = 0;

  getSkill() {
    return this.skill;
  }

  setSkill(v) {
    this.skill = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillRequirement.__clinitDone) return;
    SkillRequirement.__clinitDone = true;
  }

  toString() {
    return ((this.level + " ") + this.skill.getName());
  }

  satisfiesRequirement(client) {
    return (client.getRealSkillLevel(this.skill) >= this.level);
  }

}

