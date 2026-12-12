import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../../api/Client.js';
import { food } from '../Builders.js';
import { Effect } from '../Effect.js';
import { Positivity } from '../Positivity.js';
import { StatChange } from '../StatChange.js';
import { HITPOINTS } from '../stats/Stats.js';
import { StatsChanges } from '../StatsChanges.js';
import { ArrayUtils } from '../../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';

export class MixedPotion {
  heal = 0;
  potion;

  static __fieldAnns = {
    potion: { type: "Effect", anns: ["Nonnull"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MixedPotion.__clinitDone) return;
    MixedPotion.__clinitDone = true;
  }

  calculate(client) {
    let changes = new StatsChanges(0);
    let mixedPotionHpBoost = food(this.heal).effect(client);
    let potionChanges = this.potion.calculate(client);
    let mixedPotionHitpointsHealing = mixedPotionHpBoost.getRelative();
    if (Stream.of_(potionChanges.getStatChanges()).anyMatch((statChange) => (statChange.getStat() == HITPOINTS)))
    {
      changes.setStatChanges(Stream.of_(potionChanges.getStatChanges()).map((change) => {
        if ((((change.getStat() != HITPOINTS) || (mixedPotionHitpointsHealing == 0)) || (change.getTheoretical() >= 0)))
        {
          return change;
        }
        let max = HITPOINTS.getMaximum(client);
        let absolute = change.getAbsolute();
        let relative = change.getRelative();
        if (((absolute + mixedPotionHitpointsHealing) > max))
        {
          change.setPositivity(Positivity.BETTER_CAPPED);
        }
        else
        if (((relative + mixedPotionHitpointsHealing) > 0))
        {
          change.setPositivity(Positivity.BETTER_UNCAPPED);
        }
        else
        if (((relative + mixedPotionHitpointsHealing) == 0))
        {
          change.setPositivity(Positivity.NO_CHANGE);
        }
        else
        {
          change.setPositivity(Positivity.WORSE);
        }
        change.setAbsolute(Math.min(max, (absolute + mixedPotionHitpointsHealing)));
        change.setRelative((change.getRelative() + mixedPotionHitpointsHealing));
        change.setTheoretical((change.getTheoretical() + mixedPotionHitpointsHealing));
        return change;
}).toArray(__mref(StatChange, "new")));
    }
    else
    {
      changes.setStatChanges(ArrayUtils.addAll([mixedPotionHpBoost], potionChanges.getStatChanges()));
    }
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map(__mref(StatChange, "getPositivity")).max(Comparator.naturalOrder()).get_());
    return changes;
  }

}

