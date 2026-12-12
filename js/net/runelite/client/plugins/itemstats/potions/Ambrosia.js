import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { Skill } from '../../../../api/Skill.js';
import { boost } from '../Builders.js';
import { heal } from '../Builders.js';
import { perc } from '../Builders.js';
import { Effect } from '../Effect.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { HITPOINTS } from '../stats/Stats.js';
import { PRAYER } from '../stats/Stats.js';
import { RUN_ENERGY } from '../stats/Stats.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class Ambrosia {
  static __clinitDone = false;
  static __clinit() {
    if (Ambrosia.__clinitDone) return;
    Ambrosia.__clinitDone = true;
  }

  calculate(client) {
    let currentHp = client.getBoostedSkillLevel(Skill.HITPOINTS);
    let maxHp = client.getRealSkillLevel(Skill.HITPOINTS);
    let hpToMax = Math.max(0, (maxHp - currentHp));
    let currentPrayer = client.getBoostedSkillLevel(Skill.PRAYER);
    let maxPrayer = client.getRealSkillLevel(Skill.PRAYER);
    let prayerToMax = Math.max(0, (maxPrayer - currentPrayer));
    let hpChange = boost(HITPOINTS, perc(0.25, (2 + hpToMax))).effect(client);
    let prayerChange = boost(PRAYER, perc(0.2, (5 + prayerToMax))).effect(client);
    let runChange = heal(RUN_ENERGY, 100).effect(client);
    let changes = new StatsChanges(3);
    changes.setStatChanges([hpChange, prayerChange, runChange]);
    return changes;
  }

}

