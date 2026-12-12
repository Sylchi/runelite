import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { FiremakingBonus } from './FiremakingBonus.js';
import { ItemSkillAction } from './ItemSkillAction.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class FiremakingAction {
  static SACRED_OIL_2 = Object.assign(new FiremakingAction(), { __enumName: "SACRED_OIL_2" });
  static SACRED_OIL_3 = Object.assign(new FiremakingAction(), { __enumName: "SACRED_OIL_3" });
  static SACRED_OIL_4 = Object.assign(new FiremakingAction(), { __enumName: "SACRED_OIL_4" });
  static ACHEY_TREE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "ACHEY_TREE_LOGS" });
  static LOGS = Object.assign(new FiremakingAction(), { __enumName: "LOGS" });
  static PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "PYRE_LOGS" });
  static OAK_LOGS = Object.assign(new FiremakingAction(), { __enumName: "OAK_LOGS" });
  static OAK_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "OAK_PYRE_LOGS" });
  static WILLOW_LOGS = Object.assign(new FiremakingAction(), { __enumName: "WILLOW_LOGS" });
  static WILLOW_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "WILLOW_PYRE_LOGS" });
  static TEAK_LOGS = Object.assign(new FiremakingAction(), { __enumName: "TEAK_LOGS" });
  static JATOBA_LOGS = Object.assign(new FiremakingAction(), { __enumName: "JATOBA_LOGS" });
  static TEAK_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "TEAK_PYRE_LOGS" });
  static ARCTIC_PINE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "ARCTIC_PINE_LOGS" });
  static MAPLE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAPLE_LOGS" });
  static ARCTIC_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "ARCTIC_PYRE_LOGS" });
  static MAHOGANY_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAHOGANY_LOGS" });
  static MAPLE_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAPLE_PYRE_LOGS" });
  static MAHOGANY_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAHOGANY_PYRE_LOGS" });
  static YEW_LOGS = Object.assign(new FiremakingAction(), { __enumName: "YEW_LOGS" });
  static BLISTERWOOD_LOGS = Object.assign(new FiremakingAction(), { __enumName: "BLISTERWOOD_LOGS" });
  static YEW_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "YEW_PYRE_LOGS" });
  static CAMPHOR_LOGS = Object.assign(new FiremakingAction(), { __enumName: "CAMPHOR_LOGS" });
  static CAMPHOR_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "CAMPHOR_PYRE_LOGS" });
  static MAGIC_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAGIC_LOGS" });
  static IRONWOOD_LOGS = Object.assign(new FiremakingAction(), { __enumName: "IRONWOOD_LOGS" });
  static MAGIC_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "MAGIC_PYRE_LOGS" });
  static IRONWOOD_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "IRONWOOD_PYRE_LOGS" });
  static REDWOOD_LOGS = Object.assign(new FiremakingAction(), { __enumName: "REDWOOD_LOGS" });
  static ROSEWOOD_LOGS = Object.assign(new FiremakingAction(), { __enumName: "ROSEWOOD_LOGS" });
  static REDWOOD_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "REDWOOD_PYRE_LOGS" });
  static ROSEWOOD_PYRE_LOGS = Object.assign(new FiremakingAction(), { __enumName: "ROSEWOOD_PYRE_LOGS" });
  name() { return this.__enumName; }
  static values() { return [FiremakingAction.SACRED_OIL_2, FiremakingAction.SACRED_OIL_3, FiremakingAction.SACRED_OIL_4, FiremakingAction.ACHEY_TREE_LOGS, FiremakingAction.LOGS, FiremakingAction.PYRE_LOGS, FiremakingAction.OAK_LOGS, FiremakingAction.OAK_PYRE_LOGS, FiremakingAction.WILLOW_LOGS, FiremakingAction.WILLOW_PYRE_LOGS, FiremakingAction.TEAK_LOGS, FiremakingAction.JATOBA_LOGS, FiremakingAction.TEAK_PYRE_LOGS, FiremakingAction.ARCTIC_PINE_LOGS, FiremakingAction.MAPLE_LOGS, FiremakingAction.ARCTIC_PYRE_LOGS, FiremakingAction.MAHOGANY_LOGS, FiremakingAction.MAPLE_PYRE_LOGS, FiremakingAction.MAHOGANY_PYRE_LOGS, FiremakingAction.YEW_LOGS, FiremakingAction.BLISTERWOOD_LOGS, FiremakingAction.YEW_PYRE_LOGS, FiremakingAction.CAMPHOR_LOGS, FiremakingAction.CAMPHOR_PYRE_LOGS, FiremakingAction.MAGIC_LOGS, FiremakingAction.IRONWOOD_LOGS, FiremakingAction.MAGIC_PYRE_LOGS, FiremakingAction.IRONWOOD_PYRE_LOGS, FiremakingAction.REDWOOD_LOGS, FiremakingAction.ROSEWOOD_LOGS, FiremakingAction.REDWOOD_PYRE_LOGS, FiremakingAction.ROSEWOOD_PYRE_LOGS]; }

  itemId = 0;
  nameOverride;
  level = 0;
  xp;
  firemakingMethod;

  getItemId() {
    return this.itemId;
  }

  setItemId(v) {
    this.itemId = v;
  }

  getNameOverride() {
    return this.nameOverride;
  }

  setNameOverride(v) {
    this.nameOverride = v;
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

  getFiremakingMethod() {
    return this.firemakingMethod;
  }

  setFiremakingMethod(v) {
    this.firemakingMethod = v;
  }

  static __fieldAnns = {
    nameOverride: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __ctorParams = {
    4: [{ type: "int" }, { type: "int" }, { type: "float" }, { type: "FiremakingMethod" }],
  };

  __chain5(a0, a1, a2, a3, a4) {
    this.itemId = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.nameOverride = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.level = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.xp = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.firemakingMethod = a4;
    if (typeof a4 === 'function') a4.test = a4;
  }

  constructor(itemId, level, xp, firemakingMethod) {
    this.__chain5(itemId, null, level, xp, firemakingMethod);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FiremakingAction.__clinitDone) return;
    FiremakingAction.__clinitDone = true;
  }

  getName(itemManager) {
    if ((this.nameOverride != null))
    {
      return this.nameOverride;
    }
    return ItemSkillAction.super_.getName(itemManager);
  }

  getExcludedSkillBonuses() {
    switch (getFiremakingMethod()) {
      case (typeof NORMAL_LOGS === 'undefined' ? null : NORMAL_LOGS):
      case (typeof PYRE_LOGS === 'undefined' ? null : PYRE_LOGS):
      default:
    }
  }

}


export class FiremakingMethod {
  static NORMAL_LOGS = Object.assign(new FiremakingMethod(), { __enumName: "NORMAL_LOGS" });
  static PYRE_LOGS = Object.assign(new FiremakingMethod(), { __enumName: "PYRE_LOGS" });
  static SACRED_OIL = Object.assign(new FiremakingMethod(), { __enumName: "SACRED_OIL" });
  name() { return this.__enumName; }
  static values() { return [FiremakingMethod.NORMAL_LOGS, FiremakingMethod.PYRE_LOGS, FiremakingMethod.SACRED_OIL]; }

  static __clinitDone = false;
  static __clinit() {
    if (FiremakingMethod.__clinitDone) return;
    FiremakingMethod.__clinitDone = true;
  }

}

