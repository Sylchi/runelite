import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillAction } from './SkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class ItemSkillAction extends SkillAction {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemSkillAction.__clinitDone) return;
    ItemSkillAction.__clinitDone = true;
  }

  getItemId() {
  }

  getIcon() {
    return this.getItemId();
  }

  getName(itemManager) {
    return itemManager.getItemComposition(this.getItemId()).getMembersName();
  }

  isMembers(itemManager) {
    return itemManager.getItemComposition(this.getItemId()).isMembers();
  }

}

