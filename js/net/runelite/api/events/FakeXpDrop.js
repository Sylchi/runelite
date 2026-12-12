import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Skill } from '../Skill.js';

export class FakeXpDrop {
  skill;
  xp = 0;

  static __clinitDone = false;
  static __clinit() {
    if (FakeXpDrop.__clinitDone) return;
    FakeXpDrop.__clinitDone = true;
  }

}

