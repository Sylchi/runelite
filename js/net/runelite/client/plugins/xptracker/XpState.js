import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpSave } from './XpSave.js';
import { XpStateSingle } from './XpStateSingle.js';
import { XpUpdateResult } from './XpUpdateResult.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Skill } from '../../../api/Skill.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { XpSaveSingle } from './XpSave.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';

export class XpState {
  xpSkills = new EnumMap((Skill).class);
  order = new ArrayList(Skill.values().length);
  overall = new XpStateSingle((-1));
  xpTrackerConfig;

  static __fieldAnns = {
    xpTrackerConfig: { type: "XpTrackerConfig", anns: ["Inject"], ctor: () => XpTrackerConfig },
  };

  static __clinitDone = false;
  static __clinit() {
    if (XpState.__clinitDone) return;
    XpState.__clinitDone = true;
  }

  reset() {
    this.xpSkills.clear();
    this.order.clear();
    (this.overall = new XpStateSingle((-1)));
  }

  resetSkillPerHour(skill) {
    this.xpSkills.get_(skill).resetPerHour();
  }

  resetOverallPerHour() {
    this.overall.resetPerHour();
  }

  updateSkill(skill, currentXp, goalStartXp, goalEndXp) {
    let state = this.xpSkills.get_(skill);
    if (((state == null) || (state.getStartXp() == (-1))))
    {
      (currentXp >= 0);
      this.initializeSkill(skill, currentXp);
      return XpUpdateResult.INITIALIZED;
    }
    else
    {
      let startXp = state.getStartXp();
      let gainedXp = state.getTotalXpGained();
      if (((startXp + gainedXp) > currentXp))
      {
        this.initializeSkill(skill, currentXp);
        return XpUpdateResult.INITIALIZED;
      }
      else
      {
        if ((!state.update(currentXp)))
        {
          return XpUpdateResult.NO_CHANGE;
        }
        state.updateGoals(currentXp, goalStartXp, goalEndXp);
        this.updateOrder(skill);
        return XpUpdateResult.UPDATED;
      }
    }
  }

  updateOverall(currentXp) {
    if (((this.overall == null) || ((this.overall.getStartXp() + this.overall.getTotalXpGained()) > currentXp)))
    {
      (this.overall = new XpStateSingle(currentXp));
    }
    else
    {
      this.overall.update(currentXp);
    }
  }

  tick(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Skill && typeof __args[1] === 'number') return this.tick$2(...__args);
      if (__args[0] instanceof XpStateSingle && typeof __args[1] === 'number') return this.tick$2(...__args);
    }
  }

  tick$2(skill, delta) {
    let state = this.getSkill(skill);
    this.tick(state, delta);
  }

  tick$2(state, delta) {
    state.tick(delta);
    let resetAfterMinutes = this.xpTrackerConfig.resetSkillRateAfter();
    if ((resetAfterMinutes > 0))
    {
      let now = System.currentTimeMillis();
      let resetAfterMillis = ((resetAfterMinutes * 60) * 1000);
      let lastChangeMillis = state.getLastChangeMillis();
      if (((lastChangeMillis != 0) && ((now - lastChangeMillis) >= resetAfterMillis)))
      {
        state.resetPerHour();
      }
    }
  }

  tickOverall(delta) {
    this.tick(this.overall, delta);
  }

  initializeSkill(skill, currentXp) {
    this.xpSkills.put(skill, new XpStateSingle(currentXp));
  }

  initializeOverall(currentXp) {
    (this.overall = new XpStateSingle(currentXp));
  }

  isInitialized(skill) {
    let xpStateSingle = this.xpSkills.get_(skill);
    return ((xpStateSingle != null) && (xpStateSingle.getStartXp() != (-1)));
  }

  isOverallInitialized() {
    return (this.overall.getStartXp() != (-1));
  }

  getSkill(skill) {
    return this.xpSkills.computeIfAbsent(skill, (s) => new XpStateSingle((-1)));
  }

  getSkillSnapshot(skill) {
    return this.getSkill(skill).snapshot();
  }

  getTotalSnapshot() {
    return this.overall.snapshot();
  }

  setCompactView(skill, compactView) {
    this.xpSkills.get_(skill).setCompactView(compactView);
  }

  setOrder(skill, newPosition) {
    let oldPosition = this.order.indexOf(skill);
    if ((oldPosition != newPosition))
    {
      this.order.remove(oldPosition);
      this.order.add(newPosition, skill);
    }
  }

  updateOrder(skill) {
    if (this.xpTrackerConfig.prioritizeRecentXpSkills())
    {
      let idx = this.order.indexOf(skill);
      if ((idx != 0))
      {
        this.order.remove(skill);
        this.order.add(0, skill);
      }
    }
    else
    {
      if ((!this.order.contains(skill)))
      {
        this.order.add(skill);
      }
    }
  }

  save() {
    if ((this.overall.getStartXp() == (-1)))
    {
      return null;
    }
    let save = new XpSave();
    for (const skill of this.order)
    {
      let state = this.xpSkills.get_(skill);
      if ((state.getTotalXpGained() > 0))
      {
        save.skills.put(skill, state.save());
      }
      if (state.isCompactView())
      {
        save.compactViewSkills.add(skill);
      }
    }
    (save.overall = this.overall.save());
    return save;
  }

  restore(save) {
    this.reset();
    for (const entry of save.skills.entrySet())
    {
      let skill = entry.getKey();
      let s = entry.getValue();
      let state = new XpStateSingle(s.startXp);
      state.restore(s);
      this.xpSkills.put(skill, state);
      this.order.add(skill);
    }
    for (const skill of save.compactViewSkills)
    {
      let state = this.xpSkills.get_(skill);
      if ((state != null))
      {
        state.setCompactView(true);
      }
    }
    this.overall.restore(save.overall);
  }

}

