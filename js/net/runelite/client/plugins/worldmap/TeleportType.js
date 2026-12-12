import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TeleportType {
  static NORMAL_MAGIC = Object.assign(new TeleportType(), { __enumName: "NORMAL_MAGIC" });
  static ANCIENT_MAGICKS = Object.assign(new TeleportType(), { __enumName: "ANCIENT_MAGICKS" });
  static LUNAR_MAGIC = Object.assign(new TeleportType(), { __enumName: "LUNAR_MAGIC" });
  static ARCEUUS_MAGIC = Object.assign(new TeleportType(), { __enumName: "ARCEUUS_MAGIC" });
  static JEWELLERY = Object.assign(new TeleportType(), { __enumName: "JEWELLERY" });
  static SCROLL = Object.assign(new TeleportType(), { __enumName: "SCROLL" });
  static OTHER = Object.assign(new TeleportType(), { __enumName: "OTHER" });
  name() { return this.__enumName; }
  static values() { return [TeleportType.NORMAL_MAGIC, TeleportType.ANCIENT_MAGICKS, TeleportType.LUNAR_MAGIC, TeleportType.ARCEUUS_MAGIC, TeleportType.JEWELLERY, TeleportType.SCROLL, TeleportType.OTHER]; }

  prefix;

  getPrefix() {
    return this.prefix;
  }

  setPrefix(v) {
    this.prefix = v;
  }

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
  };

  constructor(prefix) {
    (this.prefix = prefix);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TeleportType.__clinitDone) return;
    TeleportType.__clinitDone = true;
  }

}

