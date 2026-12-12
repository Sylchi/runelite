import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AssembleTask } from './AssembleTask.js';

export class AssemblePlugin {
  static __clinitDone = false;
  static __clinit() {
    if (AssemblePlugin.__clinitDone) return;
    AssemblePlugin.__clinitDone = true;
  }

  apply(project) {
    let assembleRs2asm = project.getTasks().register("assembleRs2asm", (AssembleTask).class, (task) => task.setGroup("build"));
    project.getTasks().getByName("processResources").dependsOn(assembleRs2asm);
  }

}

