import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../../api/Client.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { Stat } from '../stats/Stat.js';
import { Stats } from '../stats/Stats.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class SpicyStew {
  static __clinitDone = false;
  static __clinit() {
    if (SpicyStew.__clinitDone) return;
    SpicyStew.__clinitDone = true;
  }

  calculate(client) {
    let redBoost = SpicyStew.spiceBoostOf(client.getVarbitValue(VarbitID.HUNDRED_DAVE_RED));
    let yellowBoost = SpicyStew.spiceBoostOf(client.getVarbitValue(VarbitID.HUNDRED_DAVE_YELLOW));
    let orangeBoost = SpicyStew.spiceBoostOf(client.getVarbitValue(VarbitID.HUNDRED_DAVE_ORANGE));
    let brownBoost = SpicyStew.spiceBoostOf(client.getVarbitValue(VarbitID.HUNDRED_DAVE_BROWN));
    let changes = new ArrayList();
    if ((redBoost > 0))
    {
      changes.add(SpicyStew.statChangeOf(Stats.ATTACK, redBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.STRENGTH, redBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.DEFENCE, redBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.RANGED, redBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.MAGIC, redBoost, client));
    }
    if ((yellowBoost > 0))
    {
      changes.add(SpicyStew.statChangeOf(Stats.PRAYER, yellowBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.AGILITY, yellowBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.THIEVING, yellowBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.SLAYER, yellowBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.HUNTER, yellowBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.SAILING, yellowBoost, client));
    }
    if ((orangeBoost > 0))
    {
      changes.add(SpicyStew.statChangeOf(Stats.SMITHING, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.COOKING, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.CRAFTING, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.FIREMAKING, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.FLETCHING, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.RUNECRAFT, orangeBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.CONSTRUCTION, orangeBoost, client));
    }
    if ((brownBoost > 0))
    {
      changes.add(SpicyStew.statChangeOf(Stats.MINING, brownBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.HERBLORE, brownBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.FISHING, brownBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.WOODCUTTING, brownBoost, client));
      changes.add(SpicyStew.statChangeOf(Stats.FARMING, brownBoost, client));
    }
    let changesReturn = new StatsChanges(4);
    changesReturn.setStatChanges(changes.toArray(new Array(changes.size())));
    return changesReturn;
  }

  static spiceBoostOf(spiceDoses) {
    SpicyStew.__clinit();
    return Math.max(0, ((spiceDoses * 2) - 1));
  }

  static statChangeOf(stat, spiceBoost, client) {
    SpicyStew.__clinit();
    let currentValue = stat.getValue(client);
    let currentBase = stat.getMaximum(client);
    let currentBoost = (currentValue - currentBase);
    let spiceBoostCapped = ((currentBoost <= 0) ? spiceBoost : Math.max(0, (spiceBoost - currentBoost)));
    let change = new RangeStatChange();
    change.setStat(stat);
    change.setMinRelative((-spiceBoost));
    change.setRelative(spiceBoostCapped);
    change.setMinTheoretical((-spiceBoost));
    change.setTheoretical(spiceBoost);
    change.setMinAbsolute(Math.max((-spiceBoost), (-currentValue)));
    change.setAbsolute((stat.getValue(client) + spiceBoostCapped));
    let positivity;
    if ((spiceBoostCapped == 0))
    {
      (positivity = Positivity.NO_CHANGE);
    }
    else
    if ((spiceBoost > spiceBoostCapped))
    {
      (positivity = Positivity.BETTER_CAPPED);
    }
    else
    {
      (positivity = Positivity.BETTER_UNCAPPED);
    }
    change.setPositivity(positivity);
    return change;
  }

}

