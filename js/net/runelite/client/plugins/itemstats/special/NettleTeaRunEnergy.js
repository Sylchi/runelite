import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { HITPOINTS } from '../../../../api/Skill.js';
import { StatBoost } from '../StatBoost.js';
import { RUN_ENERGY } from '../stats/Stats.js';

export class NettleTeaRunEnergy extends StatBoost {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(RUN_ENERGY, false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NettleTeaRunEnergy.__clinitDone) return;
    NettleTeaRunEnergy.__clinitDone = true;
  }

  heals(client) {
    if ((client.getBoostedSkillLevel(HITPOINTS) < client.getRealSkillLevel(HITPOINTS)))
    {
      return 5;
    }
    return 0;
  }

}

