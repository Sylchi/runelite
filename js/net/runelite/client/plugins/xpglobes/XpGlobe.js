import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Skill } from '../../../api/Skill.js';

export class XpGlobe {
  skill;
  currentXp = 0;
  currentLevel = 0;
  time;
  size = 0;
  skillIcon;

  getSkill() {
    return this.skill;
  }

  setSkill(v) {
    this.skill = v;
  }

  getCurrentXp() {
    return this.currentXp;
  }

  setCurrentXp(v) {
    this.currentXp = v;
  }

  getCurrentLevel() {
    return this.currentLevel;
  }

  setCurrentLevel(v) {
    this.currentLevel = v;
  }

  getTime() {
    return this.time;
  }

  setTime(v) {
    this.time = v;
  }

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  getSkillIcon() {
    return this.skillIcon;
  }

  setSkillIcon(v) {
    this.skillIcon = v;
  }

  static __ctorParams = {
    4: [{ type: "Skill", ctor: () => Skill }, { type: "int" }, { type: "int" }, { type: "Instant", ctor: () => Instant }],
  };

  constructor(skill, currentXp, currentLevel, time) {
    (this.skill = skill);
    (this.currentXp = currentXp);
    (this.currentLevel = currentLevel);
    (this.time = time);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpGlobe.__clinitDone) return;
    XpGlobe.__clinitDone = true;
  }

}

