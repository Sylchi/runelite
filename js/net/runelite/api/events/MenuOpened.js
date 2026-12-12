import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { MenuEntry } from '../MenuEntry.js';

export class MenuOpened {
  menuEntries;

  getMenuEntries() {
    return this.menuEntries;
  }

  setMenuEntries(v) {
    this.menuEntries = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuOpened.__clinitDone) return;
    MenuOpened.__clinitDone = true;
  }

  getFirstEntry() {
    if ((this.menuEntries.length > 0))
    {
      return this.menuEntries[(this.menuEntries.length - 1)];
    }
    return null;
  }

}

