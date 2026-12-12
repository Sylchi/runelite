import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { Requirement } from './Requirement.js';

export class DiaryRequirement {
  task;
  requirements;

  getTask() {
    return this.task;
  }

  setTask(v) {
    this.task = v;
  }

  getRequirements() {
    return this.requirements;
  }

  setRequirements(v) {
    this.requirements = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Requirement", ctor: () => Requirement }],
  };

  constructor(task, requirements) {
    (this.task = task);
    (this.requirements = ImmutableList.copyOf(requirements));
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiaryRequirement.__clinitDone) return;
    DiaryRequirement.__clinitDone = true;
  }

}

