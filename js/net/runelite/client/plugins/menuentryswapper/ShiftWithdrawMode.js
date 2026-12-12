import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ShiftWithdrawMode {
  static WITHDRAW_1 = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_1" });
  static WITHDRAW_5 = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_5" });
  static WITHDRAW_10 = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_10" });
  static WITHDRAW_X = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_X" });
  static WITHDRAW_ALL = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_ALL" });
  static WITHDRAW_ALL_BUT_1 = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_ALL_BUT_1" });
  static WITHDRAW_PLACEHOLDER = Object.assign(new ShiftWithdrawMode(), { __enumName: "WITHDRAW_PLACEHOLDER" });
  static OFF = Object.assign(new ShiftWithdrawMode(), { __enumName: "OFF" });
  name() { return this.__enumName; }
  static values() { return [ShiftWithdrawMode.WITHDRAW_1, ShiftWithdrawMode.WITHDRAW_5, ShiftWithdrawMode.WITHDRAW_10, ShiftWithdrawMode.WITHDRAW_X, ShiftWithdrawMode.WITHDRAW_ALL, ShiftWithdrawMode.WITHDRAW_ALL_BUT_1, ShiftWithdrawMode.WITHDRAW_PLACEHOLDER, ShiftWithdrawMode.OFF]; }

  name;
  menuAction;
  identifier = 0;
  identifierChambersStorageUnit = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getMenuAction() {
    return this.menuAction;
  }

  setMenuAction(v) {
    this.menuAction = v;
  }

  getIdentifier() {
    return this.identifier;
  }

  setIdentifier(v) {
    this.identifier = v;
  }

  getIdentifierChambersStorageUnit() {
    return this.identifierChambersStorageUnit;
  }

  setIdentifierChambersStorageUnit(v) {
    this.identifierChambersStorageUnit = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShiftWithdrawMode.__clinitDone) return;
    ShiftWithdrawMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

