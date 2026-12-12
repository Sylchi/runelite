import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { WorldType } from '../../../api/WorldType.js';

export class XpWorldType {
  static NORMAL = Object.assign(new XpWorldType(), { __enumName: "NORMAL" });
  static TOURNEY = Object.assign(new XpWorldType(), { __enumName: "TOURNEY" });
  static DMM = Object.assign(new XpWorldType(), { __enumName: "DMM" });
  static LEAGUE = Object.assign(new XpWorldType(), { __enumName: "LEAGUE" });
  static PVP_ARENA = Object.assign(new XpWorldType(), { __enumName: "PVP_ARENA" });
  name() { return this.__enumName; }
  static values() { return [XpWorldType.NORMAL, XpWorldType.TOURNEY, XpWorldType.DMM, XpWorldType.LEAGUE, XpWorldType.PVP_ARENA]; }

  static __clinitDone = false;
  static __clinit() {
    if (XpWorldType.__clinitDone) return;
    XpWorldType.__clinitDone = true;
  }

  modifier(client) {
    return 1;
  }

  static of_(type) {
    XpWorldType.__clinit();
    switch (type) {
      case (typeof NOSAVE_MODE === 'undefined' ? null : NOSAVE_MODE):
      case (typeof DEADMAN === 'undefined' ? null : DEADMAN):
      case (typeof SEASONAL === 'undefined' ? null : SEASONAL):
      case (typeof PVP_ARENA === 'undefined' ? null : PVP_ARENA):
      default:
    }
  }

}

export const NORMAL = XpWorldType.NORMAL;

