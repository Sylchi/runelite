import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class InventoryDefinition {
  id = 0;
  size = 0;
  params = null;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  getParams() {
    return this.params;
  }

  setParams(v) {
    this.params = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryDefinition.__clinitDone) return;
    InventoryDefinition.__clinitDone = true;
  }

}

