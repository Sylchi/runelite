import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class MenuHighlightMode {
  static OPTION = Object.assign(new MenuHighlightMode(), { __enumName: "OPTION" });
  static NAME = Object.assign(new MenuHighlightMode(), { __enumName: "NAME" });
  static BOTH = Object.assign(new MenuHighlightMode(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [MenuHighlightMode.OPTION, MenuHighlightMode.NAME, MenuHighlightMode.BOTH]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MenuHighlightMode.__clinitDone) return;
    MenuHighlightMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

export const BOTH = MenuHighlightMode.BOTH;
export const NAME = MenuHighlightMode.NAME;
export const OPTION = MenuHighlightMode.OPTION;

