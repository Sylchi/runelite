import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MenuEntry } from '../../../api/MenuEntry.js';

export class MenuEntryWithCount {
  entry;
  count = 1;

  static __fieldAnns = {
    entry: { type: "MenuEntry", anns: ["Getter"] },
    count: { type: "int", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MenuEntryWithCount.__clinitDone) return;
    MenuEntryWithCount.__clinitDone = true;
  }

  increment() {
    (this.count++);
  }

}

