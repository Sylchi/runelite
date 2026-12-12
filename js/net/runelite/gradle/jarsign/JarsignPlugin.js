import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { JarsignExtension } from './JarsignExtension.js';
import { JarsignTask } from './JarsignTask.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class JarsignPlugin {
  static __clinitDone = false;
  static __clinit() {
    if (JarsignPlugin.__clinitDone) return;
    JarsignPlugin.__clinitDone = true;
  }

  apply(project) {
    let ext = project.getExtensions().create((JarsignExtension).class, "jarsign", (JarsignExtension).class);
    ext.getKeystore().convention(JarsignPlugin.toRegularFileProvider(project, JarsignPlugin.propProvider(project, "jarsignerKeystore")));
    ext.getStorePass().convention(JarsignPlugin.propProvider(project, "jarsignerStorepass"));
    ext.getKeyPass().convention(JarsignPlugin.propProvider(project, "jarsignerKeypass"));
    ext.getAlias().convention(JarsignPlugin.propProvider(project, "jarsignerAlias"));
    project.getTasks().withType((Jar).class, (jarTask) => this.registerSignTask(project, jarTask, ext));
  }

  registerSignTask(project, jarTask, ext) {
    let signTask = project.getTasks().register((jarTask.getName() + "Sign"), (JarsignTask).class, (jarsignTask) => {
      jarsignTask.setGroup(BasePlugin.BUILD_GROUP);
      jarsignTask.getBuildTask().convention(jarTask);
      jarsignTask.getArchive().convention(jarTask.getArchiveFile());
      jarsignTask.getKeystore().convention(ext.getKeystore());
      jarsignTask.getStorePass().convention(ext.getStorePass());
      jarsignTask.getKeyPass().convention(ext.getKeyPass());
      jarsignTask.getAlias().convention(ext.getAlias());
});
    jarTask.finalizedBy(signTask);
  }

  static propProvider(project, key) {
    JarsignPlugin.__clinit();
    return project.provider(() => project.findProperty(key));
  }

  static toRegularFileProvider(project, propProvider) {
    JarsignPlugin.__clinit();
    return project.getObjects().fileProperty().fileProvider(propProvider.map(__mref(project, "file")));
  }

}

