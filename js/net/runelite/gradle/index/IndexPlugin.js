import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IndexTask } from './IndexTask.js';

export class IndexPlugin {
  static __clinitDone = false;
  static __clinit() {
    if (IndexPlugin.__clinitDone) return;
    IndexPlugin.__clinitDone = true;
  }

  apply(project) {
    let buildRs2asmIndex = project.getTasks().register("buildRs2asmIndex", (IndexTask).class, (task) => task.setGroup("build"));
    project.getTasks().getByName("processResources").dependsOn(buildRs2asmIndex);
  }

}

