import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { File } from '../../../../../tools/runtime/java/io/File.js';
import { URLClassLoader } from '../../../../../tools/runtime/java/net/URLClassLoader.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PluginClassLoader extends URLClassLoader {
  parent;

  static __ctorParams = {
    2: [{ type: "File", ctor: () => File }, { type: "ClassLoader" }],
  };

  constructor(plugin, parent) {
    super([plugin.toURI().toURL()], null);
    (this.parent = parent);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginClassLoader.__clinitDone) return;
    PluginClassLoader.__clinitDone = true;
  }

  loadClass(name) {
    try {
      return super.loadClass(name);
    }
    catch (ex)
    {
      return this.parent.loadClass(name);
    }
  }

}

