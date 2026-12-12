import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpGoalTimeType } from './XpGoalTimeType.js';
import { XpSaveSingle } from './XpSave.js';
import { XpSnapshotSingle } from './XpSnapshotSingle.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Experience } from '../../../api/Experience.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class XpStateSingle {
  actions = 0;
  actionsSinceReset = 0;
  actionsHistoryInitialized = false;
  actionExps = new Int32Array(10);
  actionExpIndex = 0;
  startXp;
  xpGainedSinceReset = 0;
  xpGainedBeforeReset = 0;
  skillTime = 0;
  lastChangeMillis;
  startLevelExp = 0;
  endLevelExp = 0;
  compactView;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    startXp: { type: "long", anns: ["Getter","Setter"] },
    xpGainedSinceReset: { type: "int", anns: ["Getter"] },
    skillTime: { type: "long", anns: ["Setter"] },
    lastChangeMillis: { type: "long", anns: ["Getter"] },
    compactView: { type: "boolean", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    1: [{ type: "long" }],
  };

  constructor(startXp) {
    (this.startXp = startXp);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpStateSingle.__clinitDone) return;
    XpStateSingle.__clinitDone = true;
  }

  getCurrentXp() {
    return (this.startXp + this.getTotalXpGained());
  }

  getTotalXpGained() {
    return (this.xpGainedBeforeReset + this.xpGainedSinceReset);
  }

  getActionsHr() {
    return this.toHourly(this.actionsSinceReset);
  }

  toHourly(value_) {
    return ((((1 / (this.getTimeElapsedInSeconds() / 3600)) * value_)) | 0);
  }

  getTimeElapsedInSeconds() {
    return Math.max(60, (Math.trunc(this.skillTime / 1000)));
  }

  getXpRemaining() {
    return (this.endLevelExp - ((this.getCurrentXp()) | 0));
  }

  getActionsRemaining() {
    if (this.actionsHistoryInitialized)
    {
      let xpRemaining = (this.getXpRemaining() * this.actionExps.length);
      let totalActionXp = 0;
      for (const actionXp of this.actionExps)
      {
        (totalActionXp += actionXp);
      }
      if ((totalActionXp > 0))
      {
        let remainder = (xpRemaining % totalActionXp);
        let quotient = (Math.trunc(xpRemaining / totalActionXp));
        return Math.toIntExact((quotient + ((remainder > 0) ? 1 : 0)));
      }
    }
    return Integer.MAX_VALUE;
  }

  getSkillProgress() {
    let xpGained = (this.getCurrentXp() - this.startLevelExp);
    let xpGoal = (this.endLevelExp - this.startLevelExp);
    return ((Math.trunc(xpGained / xpGoal)) * 100);
  }

  getSecondsTillLevel() {
    let seconds = this.getTimeElapsedInSeconds();
    if (((seconds <= 0) || (this.xpGainedSinceReset <= 0)))
    {
      return (-1);
    }
    return (Math.trunc((this.getXpRemaining() * seconds) / this.xpGainedSinceReset));
  }

  getTimeTillLevel(goalTimeType) {
    let remainingSeconds = this.getSecondsTillLevel();
    if ((remainingSeconds < 0))
    {
      return "∞";
    }
    let durationDays = (Math.trunc(remainingSeconds / ((24 * 60) * 60)));
    let durationHours = (Math.trunc((remainingSeconds % ((24 * 60) * 60)) / (60 * 60)));
    let durationHoursTotal = (Math.trunc(remainingSeconds / (60 * 60)));
    let durationMinutes = (Math.trunc((remainingSeconds % (60 * 60)) / 60));
    let durationSeconds = (remainingSeconds % 60);
    switch (goalTimeType) {
      case (typeof DAYS === 'undefined' ? null : DAYS):
      case (typeof HOURS === 'undefined' ? null : HOURS):
      case (typeof SHORT === 'undefined' ? null : SHORT):
      default:
    }
  }

  getXpHr() {
    return this.toHourly(this.xpGainedSinceReset);
  }

  resetPerHour() {
    (this.actionsSinceReset = 0);
    (this.xpGainedBeforeReset += this.xpGainedSinceReset);
    (this.xpGainedSinceReset = 0);
    (this.lastChangeMillis = System.currentTimeMillis());
    setSkillTime(0);
  }

  update(currentXp) {
    if ((this.startXp == (-1)))
    {
      XpStateSingle.log.warn("Attempted to update skill state {} but was not initialized with current xp", this);
      return false;
    }
    let originalXp = (this.getTotalXpGained() + this.startXp);
    let actionExp = (((currentXp - originalXp)) | 0);
    if ((actionExp == 0))
    {
      return false;
    }
    if (this.actionsHistoryInitialized)
    {
      (this.actionExps[this.actionExpIndex] = actionExp);
    }
    else
    {
      Arrays.fill(this.actionExps, actionExp);
      (this.actionsHistoryInitialized = true);
    }
    (this.actionExpIndex = ((this.actionExpIndex + 1) % this.actionExps.length));
    (this.actions++);
    (this.actionsSinceReset++);
    (this.xpGainedSinceReset = (((currentXp - (this.startXp + this.xpGainedBeforeReset))) | 0));
    (this.lastChangeMillis = System.currentTimeMillis());
    return true;
  }

  updateGoals(currentXp, goalStartXp, goalEndXp) {
    if (((goalStartXp < 0) || (currentXp > goalEndXp)))
    {
      (this.startLevelExp = Experience.getXpForLevel(Experience.getLevelForXp(((currentXp) | 0))));
    }
    else
    {
      (this.startLevelExp = goalStartXp);
    }
    if (((goalEndXp <= 0) || (currentXp > goalEndXp)))
    {
      let currentLevel = Experience.getLevelForXp(((currentXp) | 0));
      (this.endLevelExp = (((currentLevel + 1) <= Experience.MAX_VIRT_LEVEL) ? Experience.getXpForLevel((currentLevel + 1)) : Experience.MAX_SKILL_XP));
    }
    else
    {
      (this.endLevelExp = goalEndXp);
    }
  }

  tick(delta) {
    if ((this.xpGainedSinceReset <= 0))
    {
      return;
    }
    (this.skillTime += delta);
  }

  snapshot() {
    return XpSnapshotSingle.builder().startLevel(Experience.getLevelForXp(this.startLevelExp)).endLevel(Experience.getLevelForXp(this.endLevelExp)).xpGainedInSession(this.getTotalXpGained()).xpRemainingToGoal(this.getXpRemaining()).xpPerHour(this.getXpHr()).skillProgressToGoal(this.getSkillProgress()).actionsInSession(this.actions).actionsRemainingToGoal(this.getActionsRemaining()).actionsPerHour(this.getActionsHr()).timeTillGoal(this.getTimeTillLevel(XpGoalTimeType.DAYS)).timeTillGoalHours(this.getTimeTillLevel(XpGoalTimeType.HOURS)).timeTillGoalShort(this.getTimeTillLevel(XpGoalTimeType.SHORT)).startGoalXp(this.startLevelExp).endGoalXp(this.endLevelExp).compactView(this.compactView).build();
  }

  save() {
    let save = new XpSaveSingle();
    (save.startXp = this.startXp);
    (save.xpGainedBeforeReset = this.xpGainedBeforeReset);
    (save.xpGainedSinceReset = this.xpGainedSinceReset);
    (save.time = this.skillTime);
    return save;
  }

  restore(save) {
    (this.startXp = save.startXp);
    (this.xpGainedBeforeReset = save.xpGainedBeforeReset);
    (this.xpGainedSinceReset = save.xpGainedSinceReset);
    (this.skillTime = save.time);
  }

}

