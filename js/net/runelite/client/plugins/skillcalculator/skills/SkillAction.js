import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { SkillBonus } from './SkillBonus.js';

export class SkillAction {
  static __clinitDone = false;
  static __clinit() {
    if (SkillAction.__clinitDone) return;
    SkillAction.__clinitDone = true;
  }

  getName(itemManager) {
  }

  getLevel() {
  }

  getXp() {
  }

  getIcon() {
    return (-1);
  }

  getSprite() {
    return (-1);
  }

  isBonusApplicable(bonus) {
    return (!this.getExcludedSkillBonuses().contains(bonus));
  }

  isMembers(itemManager) {
  }

  getExcludedSkillBonuses() {
    return Collections.emptySet();
  }

}

