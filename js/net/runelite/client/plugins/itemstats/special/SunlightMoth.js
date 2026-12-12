import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Client } from '../../../../api/Client.js';
import { Effect } from '../Effect.js';
import { SimpleStatBoost } from '../SimpleStatBoost.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { Stat } from '../stats/Stat.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { perc } from '../Builders.js';
import { ATTACK } from '../stats/Stats.js';
import { DEFENCE } from '../stats/Stats.js';
import { STRENGTH } from '../stats/Stats.js';
import { HITPOINTS } from '../stats/Stats.js';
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

export class SunlightMoth {
  static __f_RESTORED_STATS_done = false;
  static get RESTORED_STATS() {
    if (!SunlightMoth.__f_RESTORED_STATS_done) { SunlightMoth.__f_RESTORED_STATS_done = true; SunlightMoth.__f_RESTORED_STATS = [ATTACK, DEFENCE, STRENGTH, RANGED, MAGIC, COOKING, WOODCUTTING, FLETCHING, FISHING, FIREMAKING, CRAFTING, SMITHING, MINING, HERBLORE, AGILITY, THIEVING, SLAYER, FARMING, RUNECRAFT, HUNTER, CONSTRUCTION]; }
    return SunlightMoth.__f_RESTORED_STATS;
  }
  static set RESTORED_STATS(v) { SunlightMoth.__f_RESTORED_STATS = v; SunlightMoth.__f_RESTORED_STATS_done = true; }
  percentRestored;
  delta = 0;

  static __ctorParams = {
    2: [{ type: "double" }, { type: "int" }],
  };

  constructor(percentRestored, delta) {
    (this.percentRestored = percentRestored);
    (this.delta = delta);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SunlightMoth.__clinitDone) return;
    SunlightMoth.__clinitDone = true;
  }

  calculate(client) {
    let changes = new StatsChanges(0);
    let calcRestore = new SimpleStatBoost(null, false, perc(this.percentRestored, this.delta));
    let calcHeal = new SimpleStatBoost(HITPOINTS, false, perc(0, 8));
    changes.setStatChanges(Stream.concat(Stream.of_([HITPOINTS]).map((stat) => calcHeal.effect(client)), Stream.of_(SunlightMoth.RESTORED_STATS).filter((stat) => (stat.getValue(client) < stat.getMaximum(client))).map((stat) => {
      calcRestore.setStat(stat);
      return calcRestore.effect(client);
})).toArray(__mref(StatChange, "new")));
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map(__mref(StatChange, "getPositivity")).max(Comparator.naturalOrder()).orElse(null));
    return changes;
  }

}

