import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class Skill {
  rank = 0;
  level = 0;
  experience;

  static __clinitDone = false;
  static __clinit() {
    if (Skill.__clinitDone) return;
    Skill.__clinitDone = true;
  }

}

