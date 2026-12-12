import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { Skill } from './Skill.js';

export class HiscoreResponse {
  skills;
  activities;

  static __clinitDone = false;
  static __clinit() {
    if (HiscoreResponse.__clinitDone) return;
    HiscoreResponse.__clinitDone = true;
  }

}


export class Skill {
  name;
  rank = 0;
  level = 0;
  xp;

  static __clinitDone = false;
  static __clinit() {
    if (Skill.__clinitDone) return;
    Skill.__clinitDone = true;
  }

}


export class Activity {
  name;
  rank = 0;
  score;

  static __clinitDone = false;
  static __clinit() {
    if (Activity.__clinitDone) return;
    Activity.__clinitDone = true;
  }

}

