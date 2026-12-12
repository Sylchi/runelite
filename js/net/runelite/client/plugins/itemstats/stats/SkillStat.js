import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Stat } from './Stat.js';
import { Client } from '../../../../api/Client.js';
import { Skill } from '../../../../api/Skill.js';

export class SkillStat extends Stat {
  skill;

  static __ctorParams = {
    1: [{ type: "Skill", ctor: () => Skill }],
  };

  constructor(skill) {
    super(this.skill.getName());
    (this.skill = skill);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SkillStat.__clinitDone) return;
    SkillStat.__clinitDone = true;
  }

  getValue(client) {
    return client.getBoostedSkillLevel(this.skill);
  }

  getMaximum(client) {
    return client.getRealSkillLevel(this.skill);
  }

}

