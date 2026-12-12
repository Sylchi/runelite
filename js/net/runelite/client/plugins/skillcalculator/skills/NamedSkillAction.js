import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillAction } from './SkillAction.js';
import { ItemManager } from '../../../game/ItemManager.js';

export class NamedSkillAction extends SkillAction {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (NamedSkillAction.__clinitDone) return;
    NamedSkillAction.__clinitDone = true;
  }

  getName(...__args) {
    if (__args.length === 0) {
      return this.getName$0(...__args);
    }
    if (__args.length === 1) {
      if (__args[0] instanceof ItemManager) return this.getName$1(...__args);
    }
  }

  getName$0() {
  }

  getName$1(itemManager) {
    return this.getName();
  }

}

