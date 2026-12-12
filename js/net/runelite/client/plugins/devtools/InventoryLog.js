import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Item } from '../../../api/Item.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InventoryLog {
  containerId = 0;
  containerName;
  items;
  tick = 0;

  static __fieldAnns = {
    containerName: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (InventoryLog.__clinitDone) return;
    InventoryLog.__clinitDone = true;
  }

}

