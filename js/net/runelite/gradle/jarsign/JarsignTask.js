import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class JarsignTask extends DefaultTask {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    dependsOn(this.getBuildTask());
    onlyIf("target archive must be specified", (_t) => this.getArchive().getAsFile().get_().exists());
    onlyIf("keystore properties are set", (_t) => (((this.getKeystore().isPresent() && this.getStorePass().isPresent()) && this.getKeyPass().isPresent()) && this.getAlias().isPresent()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (JarsignTask.__clinitDone) return;
    JarsignTask.__clinitDone = true;
  }

  getBuildTask() {
  }

  getArchive() {
  }

  getKeystore() {
  }

  getStorePass() {
  }

  getKeyPass() {
  }

  getAlias() {
  }

  signArtifact() {
    getProject().exec((exec) => exec.commandLine("jarsigner", "-keystore", this.getKeystore().getAsFile().get_().getAbsolutePath(), "-storepass", this.getStorePass().get_(), "-keypass", this.getKeyPass().get_(), this.getArchive().getAsFile().get_().getAbsolutePath(), this.getAlias().get_()));
  }

}

