import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Skill } from '../Skill.js';

export class StatChanged {
  skill;
  xp = 0;
  level = 0;
  boostedLevel = 0;

  static __clinitDone = false;
  static __clinit() {
    if (StatChanged.__clinitDone) return;
    StatChanged.__clinitDone = true;
  }

}

