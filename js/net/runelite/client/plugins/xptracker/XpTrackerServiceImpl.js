import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpTrackerService } from './XpTrackerService.js';
import { Skill } from '../../../api/Skill.js';
import { XpTrackerPlugin } from './XpTrackerPlugin.js';

export class XpTrackerServiceImpl {
  plugin;

  static __ctorParams = {
    1: [{ type: "XpTrackerPlugin", ctor: () => XpTrackerPlugin }],
  };

  constructor(plugin) {
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpTrackerServiceImpl.__clinitDone) return;
    XpTrackerServiceImpl.__clinitDone = true;
  }

  getActions(skill) {
    return this.plugin.getSkillSnapshot(skill).getActionsInSession();
  }

  getActionsHr(skill) {
    return this.plugin.getSkillSnapshot(skill).getActionsPerHour();
  }

  getActionsLeft(skill) {
    return this.plugin.getSkillSnapshot(skill).getActionsRemainingToGoal();
  }

  getXpHr(skill) {
    return this.plugin.getSkillSnapshot(skill).getXpPerHour();
  }

  getStartGoalXp(skill) {
    return this.plugin.getSkillSnapshot(skill).getStartGoalXp();
  }

  getEndGoalXp(skill) {
    return this.plugin.getSkillSnapshot(skill).getEndGoalXp();
  }

  getTimeTilGoal(skill) {
    return this.plugin.getSkillSnapshot(skill).getTimeTillGoalShort();
  }

}

