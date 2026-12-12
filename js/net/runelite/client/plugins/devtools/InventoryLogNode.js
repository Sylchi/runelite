import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InventoryLog } from './InventoryLog.js';

export class InventoryLogNode extends DefaultMutableTreeNode {
  log;

  getLog() {
    return this.log;
  }

  setLog(v) {
    this.log = v;
  }

  static __ctorParams = {
    1: [{ type: "InventoryLog", ctor: () => InventoryLog }],
  };

  constructor(log) {
    super();
    (this.log = log);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryLogNode.__clinitDone) return;
    InventoryLogNode.__clinitDone = true;
  }

  toString() {
    return ("Tick: " + this.log.getTick());
  }

}

