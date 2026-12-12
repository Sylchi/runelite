import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Courses } from './Courses.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class AgilitySession {
  course;
  lastLapCompleted;
  totalLaps = 0;
  lapsTillGoal = 0;
  lastLapTimes = EvictingQueue.create(30);
  lapsPerHour = 0;

  getCourse() {
    return this.course;
  }

  setCourse(v) {
    this.course = v;
  }

  getLastLapCompleted() {
    return this.lastLapCompleted;
  }

  setLastLapCompleted(v) {
    this.lastLapCompleted = v;
  }

  getTotalLaps() {
    return this.totalLaps;
  }

  setTotalLaps(v) {
    this.totalLaps = v;
  }

  getLapsTillGoal() {
    return this.lapsTillGoal;
  }

  setLapsTillGoal(v) {
    this.lapsTillGoal = v;
  }

  getLastLapTimes() {
    return this.lastLapTimes;
  }

  setLastLapTimes(v) {
    this.lastLapTimes = v;
  }

  getLapsPerHour() {
    return this.lapsPerHour;
  }

  setLapsPerHour(v) {
    this.lapsPerHour = v;
  }

  static __ctorParams = {
    1: [{ type: "Courses", ctor: () => Courses }],
  };

  constructor(course) {
    (this.course = course);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilitySession.__clinitDone) return;
    AgilitySession.__clinitDone = true;
  }

  incrementLapCount(client, xpTrackerService) {
    this.calculateLapsPerHour();
    (this.totalLaps++);
    this.recalculateLapsTillGoal(client, xpTrackerService);
  }

  recalculateLapsTillGoal(client, xpTrackerService) {
    let currentExp = client.getSkillExperience(Skill.AGILITY);
    let goalXp = xpTrackerService.getEndGoalXp(Skill.AGILITY);
    let goalRemainingXp = (goalXp - currentExp);
    let courseTotalExp = this.course.getTotalXpProvider().apply(client);
    if ((this.course == Courses.PYRAMID))
    {
      (courseTotalExp += Math.min((300 + (8 * client.getRealSkillLevel(Skill.AGILITY))), 1000));
    }
    (this.lapsTillGoal = ((goalRemainingXp > 0) ? ((Math.ceil((Math.trunc(goalRemainingXp / courseTotalExp)))) | 0) : 0));
  }

  calculateLapsPerHour() {
    let now = Instant.now();
    if ((this.lastLapCompleted != null))
    {
      let timeSinceLastLap = Duration.between(this.lastLapCompleted, now);
      if ((!timeSinceLastLap.isNegative()))
      {
        this.lastLapTimes.add(timeSinceLastLap);
        let sum = Duration.ZERO;
        for (const lapTime of this.lastLapTimes)
        {
          (sum = sum.plus(lapTime));
        }
        let averageLapTime = sum.dividedBy(this.lastLapTimes.size());
        (this.lapsPerHour = (((Math.trunc(Duration.ofHours(1).toMillis() / averageLapTime.toMillis()))) | 0));
      }
    }
    (this.lastLapCompleted = now);
  }

}

