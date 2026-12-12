import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class StructDefinition {
  id = 0;
  params = null;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getParams() {
    return this.params;
  }

  setParams(v) {
    this.params = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (StructDefinition.__clinitDone) return;
    StructDefinition.__clinitDone = true;
  }

}

