import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { HiscoreSkill } from './HiscoreSkill.js';

export class HiscoreResult {
  player;
  skills;

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreResult.__clinitDone) return;
    HiscoreResult.__clinitDone = true;
  }

  getSkill(skill) {
    return this.skills.get_(skill);
  }

}

