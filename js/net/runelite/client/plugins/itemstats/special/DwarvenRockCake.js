import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { Skill } from '../../../../api/Skill.js';
import { heal } from '../Builders.js';
import { Effect } from '../Effect.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { HITPOINTS } from '../stats/Stats.js';

export class DwarvenRockCake {
  static __clinitDone = false;
  static __clinit() {
    if (DwarvenRockCake.__clinitDone) return;
    DwarvenRockCake.__clinitDone = true;
  }

  calculate(client) {
    let current = client.getBoostedSkillLevel(Skill.HITPOINTS);
    let eat = ((current <= 1) ? 0 : (-1));
    let guzzle = ((current <= 1) ? 0 : ((-1) * ((Math.trunc(current / 10)) + 1)));
    let eatChange = heal(HITPOINTS, eat).effect(client);
    let guzzleChange = heal(HITPOINTS, guzzle).effect(client);
    let changes = new StatsChanges(2);
    changes.setStatChanges([eatChange, guzzleChange]);
    return changes;
  }

}

