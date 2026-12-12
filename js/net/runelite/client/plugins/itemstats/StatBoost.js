import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Positivity } from './Positivity.js';
import { SingleEffect } from './SingleEffect.js';
import { StatChange } from './StatChange.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Skill } from '../../../api/Skill.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Stat } from './stats/Stat.js';
import { Client } from '../../../api/Client.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class StatBoost extends SingleEffect {
  stat;
  boost;

  static __fieldAnns = {
    stat: { type: "Stat", anns: ["Getter","Setter"], ctor: () => Stat },
    boost: { type: "boolean", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    2: [{ type: "Stat", ctor: () => Stat }, { type: "boolean" }],
  };

  constructor(stat, boost) {
    super(...arguments);
    (this.stat = stat);
    (this.boost = boost);
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatBoost.__clinitDone) return;
    StatBoost.__clinitDone = true;
  }

  heals(client) {
  }

  effect(client) {
    let value_ = this.stat.getValue(client);
    let max = this.stat.getMaximum(client);
    let hitCap = false;
    let calcedDelta = this.heals(client);
    if ((calcedDelta > 0))
    {
      let statName = this.stat.getName();
      let meleeMastery = client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_MELEE_PROGRESS);
      let rangedMastery = client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_RANGED_PROGRESS);
      let magicMastery = client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_MAGIC_PROGRESS);
      if (__eq(statName, Skill.HITPOINTS.getName()))
      {
        let multiplier = 1;
        if ((((meleeMastery >= 2) || (rangedMastery >= 2)) || (magicMastery >= 2)))
        {
          (multiplier += 0.2);
        }
        let equipment = client.getItemContainer(InventoryID.WORN);
        if (((equipment != null) && equipment.contains(ItemID.SUNLIGHT_CUFFS)))
        {
          (multiplier += 1);
        }
        (calcedDelta *= multiplier);
      }
      else
      if (((((meleeMastery >= 5) || (rangedMastery >= 5)) || (magicMastery >= 5)) && __eq(statName, Skill.PRAYER.getName())))
      {
        (calcedDelta *= 1.25);
      }
    }
    if ((this.boost && (calcedDelta > 0)))
    {
      (max += calcedDelta);
    }
    if ((value_ > max))
    {
      (max = value_);
    }
    let newValue = (value_ + calcedDelta);
    if ((newValue > max))
    {
      (newValue = max);
      (hitCap = true);
    }
    if ((newValue < 0))
    {
      (newValue = 0);
    }
    let delta = (newValue - value_);
    let out = new StatChange();
    out.setStat(this.stat);
    if ((delta > 0))
    {
      out.setPositivity((hitCap ? Positivity.BETTER_CAPPED : Positivity.BETTER_UNCAPPED));
    }
    else
    if ((delta == 0))
    {
      out.setPositivity(Positivity.NO_CHANGE);
    }
    else
    {
      out.setPositivity(Positivity.WORSE);
    }
    out.setAbsolute(newValue);
    out.setRelative(delta);
    out.setTheoretical(calcedDelta);
    return out;
  }

}

