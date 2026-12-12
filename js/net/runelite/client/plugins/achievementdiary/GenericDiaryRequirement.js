import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DiaryRequirement } from './DiaryRequirement.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Requirement } from './Requirement.js';

export class GenericDiaryRequirement {
  requirements = new HashSet();

  static __fieldAnns = {
    requirements: { type: "Set", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GenericDiaryRequirement.__clinitDone) return;
    GenericDiaryRequirement.__clinitDone = true;
  }

  add(task, requirements) {
    let diaryRequirement = new DiaryRequirement(task, requirements);
    this.requirements.add(diaryRequirement);
  }

}

