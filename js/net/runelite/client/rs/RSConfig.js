import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class RSConfig {
  appletProperties = new HashMap();
  classLoaderProperties = new HashMap();

  getAppletProperties() {
    return this.appletProperties;
  }

  setAppletProperties(v) {
    this.appletProperties = v;
  }

  getClassLoaderProperties() {
    return this.classLoaderProperties;
  }

  setClassLoaderProperties(v) {
    this.classLoaderProperties = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (RSConfig.__clinitDone) return;
    RSConfig.__clinitDone = true;
  }

  getCodeBase() {
    return this.classLoaderProperties.get_("codebase");
  }

  setCodebase(codebase) {
    this.classLoaderProperties.put("codebase", codebase);
  }

  getInitialJar() {
    return this.classLoaderProperties.get_("initial_jar");
  }

  getInitialClass() {
    return this.classLoaderProperties.get_("initial_class").replace(".class", "");
  }

  getRuneLiteWorldParam() {
    return this.classLoaderProperties.get_("runelite.worldparam");
  }

}

