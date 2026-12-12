import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { BoostedStatBoost } from '../BoostedStatBoost.js';
import { perc } from '../Builders.js';
import { CappedStatBoost } from '../CappedStatBoost.js';
import { Effect } from '../Effect.js';
import { SimpleStatBoost } from '../SimpleStatBoost.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { Stat } from '../stats/Stat.js';
import { ATTACK } from '../stats/Stats.js';
import { DEFENCE } from '../stats/Stats.js';
import { MAGIC } from '../stats/Stats.js';
import { PRAYER } from '../stats/Stats.js';
import { STRENGTH } from '../stats/Stats.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';

export class AncientBrew {
  static __f_LOWERED_STATS_done = false;
  static get LOWERED_STATS() {
    if (!AncientBrew.__f_LOWERED_STATS_done) { AncientBrew.__f_LOWERED_STATS_done = true; AncientBrew.__f_LOWERED_STATS = [ATTACK, STRENGTH, DEFENCE]; }
    return AncientBrew.__f_LOWERED_STATS;
  }
  static set LOWERED_STATS(v) { AncientBrew.__f_LOWERED_STATS = v; AncientBrew.__f_LOWERED_STATS_done = true; }
  static __f_PRAYER_BOOST_done = false;
  static get PRAYER_BOOST() {
    if (!AncientBrew.__f_PRAYER_BOOST_done) { AncientBrew.__f_PRAYER_BOOST_done = true; AncientBrew.__f_PRAYER_BOOST = new CappedStatBoost(PRAYER, perc(0.1, 2), perc(0.05, 0)); }
    return AncientBrew.__f_PRAYER_BOOST;
  }
  static set PRAYER_BOOST(v) { AncientBrew.__f_PRAYER_BOOST = v; AncientBrew.__f_PRAYER_BOOST_done = true; }
  static __f_MELEE_DRAIN_done = false;
  static get MELEE_DRAIN() {
    if (!AncientBrew.__f_MELEE_DRAIN_done) { AncientBrew.__f_MELEE_DRAIN_done = true; AncientBrew.__f_MELEE_DRAIN = new BoostedStatBoost(null, false, perc(0.1, (-2))); }
    return AncientBrew.__f_MELEE_DRAIN;
  }
  static set MELEE_DRAIN(v) { AncientBrew.__f_MELEE_DRAIN = v; AncientBrew.__f_MELEE_DRAIN_done = true; }
  magicBoostPercent;
  magicBoostAmount = 0;

  static __clinitDone = false;
  static __clinit() {
    if (AncientBrew.__clinitDone) return;
    AncientBrew.__clinitDone = true;
  }

  calculate(client) {
    let magic = new SimpleStatBoost(MAGIC, true, perc(this.magicBoostPercent, this.magicBoostAmount));
    let changes = new StatsChanges(0);
    changes.setStatChanges(Stream.of_(Stream.of_(AncientBrew.PRAYER_BOOST.effect(client)), Stream.of_(magic.effect(client)), Stream.of_(AncientBrew.LOWERED_STATS).filter((stat) => (0 < stat.getValue(client))).map((stat) => {
      AncientBrew.MELEE_DRAIN.setStat(stat);
      return AncientBrew.MELEE_DRAIN.effect(client);
})).reduce(__mref(Stream, "concat")).orElseGet(__mref(Stream, "empty")).toArray(__mref(StatChange, "new")));
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map(__mref(StatChange, "getPositivity")).max(Comparator.naturalOrder()).get_());
    return changes;
  }

}

