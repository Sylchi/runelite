import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpPauseStateSingle } from './XpPauseStateSingle.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { Skill } from '../../../api/Skill.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class XpPauseState {
  skillPauses = new EnumMap((Skill).class);
  overall = new XpPauseStateSingle();
  prevIsLoggedIn = false;

  static __clinitDone = false;
  static __clinit() {
    if (XpPauseState.__clinitDone) return;
    XpPauseState.__clinitDone = true;
  }

  pauseSkill(skill) {
    return this.findPauseState(skill).manualPause();
  }

  pauseOverall() {
    return this.overall.manualPause();
  }

  unpauseSkill(skill) {
    return this.findPauseState(skill).unpause();
  }

  unpauseOverall() {
    return this.overall.unpause();
  }

  isPaused(skill) {
    return this.findPauseState(skill).isPaused();
  }

  isOverallPaused() {
    return this.overall.isPaused();
  }

  tickXp(skill, currentXp, pauseAfterMinutes) {
    let state = this.findPauseState(skill);
    this.tick(state, currentXp, pauseAfterMinutes);
  }

  tickOverall(currentXp, pauseAfterMinutes) {
    this.tick(this.overall, currentXp, pauseAfterMinutes);
  }

  tick(state, currentXp, pauseAfterMinutes) {
    if ((state.getXp() != currentXp))
    {
      state.xpChanged(currentXp);
    }
    else
    if ((pauseAfterMinutes > 0))
    {
      let now = System.currentTimeMillis();
      let pauseAfterMillis = ((pauseAfterMinutes * 60) * 1000);
      let lastChangeMillis = state.getLastChangeMillis();
      if (((lastChangeMillis != 0) && ((now - lastChangeMillis) >= pauseAfterMillis)))
      {
        state.timeout();
      }
    }
  }

  tickLogout(pauseOnLogout, loggedIn) {
    if (((!this.prevIsLoggedIn) && loggedIn))
    {
      (this.prevIsLoggedIn = true);
      for (const skill of Skill.values())
      {
        this.findPauseState(skill).login();
      }
      this.overall.login();
    }
    else
    if ((this.prevIsLoggedIn && (!loggedIn)))
    {
      (this.prevIsLoggedIn = false);
      if (pauseOnLogout)
      {
        for (const skill of Skill.values())
        {
          this.findPauseState(skill).logout();
        }
        this.overall.logout();
      }
    }
  }

  findPauseState(skill) {
    return this.skillPauses.computeIfAbsent(skill, (s) => new XpPauseStateSingle());
  }

}

