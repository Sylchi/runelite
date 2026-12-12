import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { MenuEntry } from '../MenuEntry.js';

export class MenuOptionClicked {
  menuEntry;
  consumed;

  static __fieldAnns = {
    menuEntry: { type: "MenuEntry", anns: ["Getter"] },
    consumed: { type: "boolean", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MenuOptionClicked.__clinitDone) return;
    MenuOptionClicked.__clinitDone = true;
  }

  getParam0() {
    return this.menuEntry.getParam0();
  }

  getParam1() {
    return this.menuEntry.getParam1();
  }

  getMenuOption() {
    return this.menuEntry.getOption();
  }

  getMenuTarget() {
    return this.menuEntry.getTarget();
  }

  getMenuAction() {
    return this.menuEntry.getType();
  }

  getId() {
    return this.menuEntry.getIdentifier();
  }

  isItemOp() {
    return this.menuEntry.isItemOp();
  }

  getItemOp() {
    return this.menuEntry.getItemOp();
  }

  getItemId() {
    return this.menuEntry.getItemId();
  }

  getWidget() {
    return this.menuEntry.getWidget();
  }

  consume() {
    (this.consumed = true);
  }

  getActionParam() {
    return this.menuEntry.getParam0();
  }

  getWidgetId() {
    return this.menuEntry.getParam1();
  }

}

