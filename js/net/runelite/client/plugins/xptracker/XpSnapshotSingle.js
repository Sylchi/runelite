import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpSnapshotSingle {
  startLevel = 0;
  endLevel = 0;
  startGoalXp = 0;
  endGoalXp = 0;
  xpGainedInSession = 0;
  xpRemainingToGoal = 0;
  xpPerHour = 0;
  skillProgressToGoal;
  actionsInSession = 0;
  actionsRemainingToGoal = 0;
  actionsPerHour = 0;
  timeTillGoal;
  timeTillGoalHours;
  timeTillGoalShort;
  compactView;

  static __clinitDone = false;
  static __clinit() {
    if (XpSnapshotSingle.__clinitDone) return;
    XpSnapshotSingle.__clinitDone = true;
  }

}

