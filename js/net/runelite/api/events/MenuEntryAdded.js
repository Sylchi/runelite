import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { MenuEntry } from '../MenuEntry.js';

export class MenuEntryAdded {
  menuEntry;

  static __fieldAnns = {
    menuEntry: { type: "MenuEntry", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MenuEntryAdded.__clinitDone) return;
    MenuEntryAdded.__clinitDone = true;
  }

  getOption() {
    return this.menuEntry.getOption();
  }

  getTarget() {
    return this.menuEntry.getTarget();
  }

  getType() {
    return this.menuEntry.getType().getId();
  }

  getIdentifier() {
    return this.menuEntry.getIdentifier();
  }

  getActionParam0() {
    return this.menuEntry.getParam0();
  }

  getActionParam1() {
    return this.menuEntry.getParam1();
  }

  getItemId() {
    return this.menuEntry.getItemId();
  }

}

