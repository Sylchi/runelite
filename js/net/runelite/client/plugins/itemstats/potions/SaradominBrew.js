import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../../api/Client.js';
import { perc } from '../Builders.js';
import { Effect } from '../Effect.js';
import { SimpleStatBoost } from '../SimpleStatBoost.js';
import { BoostedStatBoost } from '../BoostedStatBoost.js';
import { Stat } from '../stats/Stat.js';
import { StatChange } from '../StatChange.js';
import { ATTACK } from '../stats/Stats.js';
import { DEFENCE } from '../stats/Stats.js';
import { STRENGTH } from '../stats/Stats.js';
import { HITPOINTS } from '../stats/Stats.js';
import { RANGED } from '../stats/Stats.js';
import { MAGIC } from '../stats/Stats.js';
import { StatsChanges } from '../StatsChanges.js';

export class SaradominBrew {
  static __f_saradominBrewStats_done = false;
  static get saradominBrewStats() {
    if (!SaradominBrew.__f_saradominBrewStats_done) { SaradominBrew.__f_saradominBrewStats_done = true; SaradominBrew.__f_saradominBrewStats = [ATTACK, STRENGTH, RANGED, MAGIC]; }
    return SaradominBrew.__f_saradominBrewStats;
  }
  static set saradominBrewStats(v) { SaradominBrew.__f_saradominBrewStats = v; SaradominBrew.__f_saradominBrewStats_done = true; }
  percH;
  percD;
  percSD;
  deltaB = 0;
  deltaR = 0;

  static __clinitDone = false;
  static __clinit() {
    if (SaradominBrew.__clinitDone) return;
    SaradominBrew.__clinitDone = true;
  }

  calculate(client) {
    let changes = new StatsChanges(0);
    let hitpoints = new SimpleStatBoost(HITPOINTS, true, perc(this.percH, this.deltaB));
    let defence = new SimpleStatBoost(DEFENCE, true, perc(this.percD, this.deltaB));
    let calc = new BoostedStatBoost(null, false, perc(this.percSD, (-this.deltaR)));
    changes.setStatChanges(Stream.of_(Stream.of_(hitpoints.effect(client)), Stream.of_(defence.effect(client)), Stream.of_(SaradominBrew.saradominBrewStats).filter((stat) => (1 < stat.getValue(client))).map((stat) => {
      calc.setStat(stat);
      return calc.effect(client);
})).reduce(__mref(Stream, "concat")).orElseGet(__mref(Stream, "empty")).toArray(__mref(StatChange, "new")));
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map(__mref(StatChange, "getPositivity")).max(Comparator.naturalOrder()).get_());
    return changes;
  }

}

