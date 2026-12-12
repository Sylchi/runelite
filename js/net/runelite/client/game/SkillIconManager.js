import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { BufferedImage } from '../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Skill } from '../../api/Skill.js';
import { ImageUtil } from '../util/ImageUtil.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class SkillIconManager {
  imgCache = new Array((Skill.values().length * 2));

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (SkillIconManager.__clinitDone) return;
    SkillIconManager.__clinitDone = true;
  }

  getSkillImage(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Skill && typeof __args[1] === 'boolean') return this.getSkillImage$2(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof Skill) return this.getSkillImage$1(...__args);
    }
  }

  getSkillImage$2(skill, small) {
    let skillIdx = (skill.ordinal() + (small ? Skill.values().length : 0));
    if ((this.imgCache[skillIdx] != null))
    {
      return this.imgCache[skillIdx];
    }
    let skillIconPath = (small ? "/skill_icons_small/" : "/skill_icons/");
    (skill.getName().toLowerCase() + ".png");
    SkillIconManager.log.debug("Loading skill icon from {}", skillIconPath);
    let skillImage = ImageUtil.loadImageResource(getClass(), skillIconPath);
    (this.imgCache[skillIdx] = skillImage);
    return skillImage;
  }

  getSkillImage$1(skill) {
    return this.getSkillImage(skill, false);
  }

}

