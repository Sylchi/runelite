import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class FontName {
  static PLAIN_11 = Object.assign(new FontName(), { __enumName: "PLAIN_11" });
  static PLAIN_12 = Object.assign(new FontName(), { __enumName: "PLAIN_12" });
  static BOLD_12 = Object.assign(new FontName(), { __enumName: "BOLD_12" });
  static VERDANA_11 = Object.assign(new FontName(), { __enumName: "VERDANA_11" });
  static VERDANA_13 = Object.assign(new FontName(), { __enumName: "VERDANA_13" });
  static VERDANA_15 = Object.assign(new FontName(), { __enumName: "VERDANA_15" });
  name() { return this.__enumName; }
  static values() { return [FontName.PLAIN_11, FontName.PLAIN_12, FontName.BOLD_12, FontName.VERDANA_11, FontName.VERDANA_13, FontName.VERDANA_15]; }

  name;

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(name) {
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FontName.__clinitDone) return;
    FontName.__clinitDone = true;
  }

  getName() {
    return this.name;
  }

}

