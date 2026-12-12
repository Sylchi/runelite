import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InventoryTreeNode extends DefaultMutableTreeNode {
  id = 0;
  name;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __fieldAnns = {
    name: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __ctorParams = {
    2: [{ type: "int" }, { type: "String", ctor: () => String }],
  };

  constructor(id, name) {
    super();
    (this.id = id);
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryTreeNode.__clinitDone) return;
    InventoryTreeNode.__clinitDone = true;
  }

  toString() {
    return (this.id + ((this.name == null) ? "" : (" - " + this.name)));
  }

}

