import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ItemSkillAction } from './ItemSkillAction.js';

export class WoodcuttingAction {
  static ACHEY_TREE_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "ACHEY_TREE_LOGS" });
  static LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "LOGS" });
  static OAK_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "OAK_LOGS" });
  static WILLOW_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "WILLOW_LOGS" });
  static TEAK_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "TEAK_LOGS" });
  static JATOBA_lOGS = Object.assign(new WoodcuttingAction(), { __enumName: "JATOBA_lOGS" });
  static JUNIPER_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "JUNIPER_LOGS" });
  static BARK = Object.assign(new WoodcuttingAction(), { __enumName: "BARK" });
  static MAPLE_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "MAPLE_LOGS" });
  static MAHOGANY_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "MAHOGANY_LOGS" });
  static ARCTIC_PINE_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "ARCTIC_PINE_LOGS" });
  static YEW_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "YEW_LOGS" });
  static BLISTERWOOD_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "BLISTERWOOD_LOGS" });
  static SULLIUSCEPS = Object.assign(new WoodcuttingAction(), { __enumName: "SULLIUSCEPS" });
  static CAMPHOR_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "CAMPHOR_LOGS" });
  static MAGIC_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "MAGIC_LOGS" });
  static IRONWOOD_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "IRONWOOD_LOGS" });
  static REDWOOD_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "REDWOOD_LOGS" });
  static ROSEWOOD_LOGS = Object.assign(new WoodcuttingAction(), { __enumName: "ROSEWOOD_LOGS" });
  name() { return this.__enumName; }
  static values() { return [WoodcuttingAction.ACHEY_TREE_LOGS, WoodcuttingAction.LOGS, WoodcuttingAction.OAK_LOGS, WoodcuttingAction.WILLOW_LOGS, WoodcuttingAction.TEAK_LOGS, WoodcuttingAction.JATOBA_lOGS, WoodcuttingAction.JUNIPER_LOGS, WoodcuttingAction.BARK, WoodcuttingAction.MAPLE_LOGS, WoodcuttingAction.MAHOGANY_LOGS, WoodcuttingAction.ARCTIC_PINE_LOGS, WoodcuttingAction.YEW_LOGS, WoodcuttingAction.BLISTERWOOD_LOGS, WoodcuttingAction.SULLIUSCEPS, WoodcuttingAction.CAMPHOR_LOGS, WoodcuttingAction.MAGIC_LOGS, WoodcuttingAction.IRONWOOD_LOGS, WoodcuttingAction.REDWOOD_LOGS, WoodcuttingAction.ROSEWOOD_LOGS]; }

  itemId = 0;
  level = 0;
  xp;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getXp() {
    return this.xp;
  }

  setXp(v) {
    this.xp = v;
  }

  constructor(a0, a1, a2) {
    this.itemId = a0;
    this.level = a1;
    this.xp = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingAction.__clinitDone) return;
    WoodcuttingAction.__clinitDone = true;
  }

}

