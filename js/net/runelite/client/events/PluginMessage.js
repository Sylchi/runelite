import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class PluginMessage {
  namespace;
  name;
  data;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
    3: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "Map" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(namespace, name) {
    this.__ctor1(namespace, name, Collections.emptyMap());
  }

  __ctor1(namespace, name, data) {
    (this.namespace = namespace);
    (this.name = name);
    (this.data = data);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginMessage.__clinitDone) return;
    PluginMessage.__clinitDone = true;
  }

}

