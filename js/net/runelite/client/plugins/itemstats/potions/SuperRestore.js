import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { PrayerPotion } from './PrayerPotion.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../../api/Client.js';
import { perc } from '../Builders.js';
import { Effect } from '../Effect.js';
import { SimpleStatBoost } from '../SimpleStatBoost.js';
import { Stat } from '../stats/Stat.js';
import { StatChange } from '../StatChange.js';
import { ATTACK } from '../stats/Stats.js';
import { DEFENCE } from '../stats/Stats.js';
import { STRENGTH } from '../stats/Stats.js';
import { RANGED } from '../stats/Stats.js';
import { MAGIC } from '../stats/Stats.js';
import { COOKING } from '../stats/Stats.js';
import { WOODCUTTING } from '../stats/Stats.js';
import { FLETCHING } from '../stats/Stats.js';
import { FISHING } from '../stats/Stats.js';
import { FIREMAKING } from '../stats/Stats.js';
import { CRAFTING } from '../stats/Stats.js';
import { SMITHING } from '../stats/Stats.js';
import { MINING } from '../stats/Stats.js';
import { HERBLORE } from '../stats/Stats.js';
import { AGILITY } from '../stats/Stats.js';
import { THIEVING } from '../stats/Stats.js';
import { SLAYER } from '../stats/Stats.js';
import { FARMING } from '../stats/Stats.js';
import { RUNECRAFT } from '../stats/Stats.js';
import { HUNTER } from '../stats/Stats.js';
import { CONSTRUCTION } from '../stats/Stats.js';
import { StatsChanges } from '../StatsChanges.js';

export class SuperRestore {
  static __f_superRestoreStats_done = false;
  static get superRestoreStats() {
    if (!SuperRestore.__f_superRestoreStats_done) { SuperRestore.__f_superRestoreStats_done = true; SuperRestore.__f_superRestoreStats = [ATTACK, DEFENCE, STRENGTH, RANGED, MAGIC, COOKING, WOODCUTTING, FLETCHING, FISHING, FIREMAKING, CRAFTING, SMITHING, MINING, HERBLORE, AGILITY, THIEVING, SLAYER, FARMING, RUNECRAFT, HUNTER, CONSTRUCTION]; }
    return SuperRestore.__f_superRestoreStats;
  }
  static set superRestoreStats(v) { SuperRestore.__f_superRestoreStats = v; SuperRestore.__f_superRestoreStats_done = true; }
  percR;
  delta = 0;

  static __fieldAnns = {
    percR: { type: "double", anns: ["VisibleForTesting"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SuperRestore.__clinitDone) return;
    SuperRestore.__clinitDone = true;
  }

  calculate(client) {
    let changes = new StatsChanges(0);
    let calc = new SimpleStatBoost(null, false, perc(this.percR, this.delta));
    let prayer = new PrayerPotion(this.delta, this.percR);
    changes.setStatChanges(Stream.concat(Stream.of_(prayer.effect(client)), Stream.of_(SuperRestore.superRestoreStats).filter((stat) => (stat.getValue(client) < stat.getMaximum(client))).map((stat) => {
      calc.setStat(stat);
      return calc.effect(client);
})).toArray(__mref(StatChange, "new")));
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map((sc) => sc.getPositivity()).max(Comparator.naturalOrder()).get_());
    return changes;
  }

}

