import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ShiftDepositMode {
  static DEPOSIT_1 = Object.assign(new ShiftDepositMode(), { __enumName: "DEPOSIT_1" });
  static DEPOSIT_5 = Object.assign(new ShiftDepositMode(), { __enumName: "DEPOSIT_5" });
  static DEPOSIT_10 = Object.assign(new ShiftDepositMode(), { __enumName: "DEPOSIT_10" });
  static DEPOSIT_X = Object.assign(new ShiftDepositMode(), { __enumName: "DEPOSIT_X" });
  static DEPOSIT_ALL = Object.assign(new ShiftDepositMode(), { __enumName: "DEPOSIT_ALL" });
  static EXTRA_OP = Object.assign(new ShiftDepositMode(), { __enumName: "EXTRA_OP" });
  static OFF = Object.assign(new ShiftDepositMode(), { __enumName: "OFF" });
  name() { return this.__enumName; }
  static values() { return [ShiftDepositMode.DEPOSIT_1, ShiftDepositMode.DEPOSIT_5, ShiftDepositMode.DEPOSIT_10, ShiftDepositMode.DEPOSIT_X, ShiftDepositMode.DEPOSIT_ALL, ShiftDepositMode.EXTRA_OP, ShiftDepositMode.OFF]; }

  name;
  identifier = 0;
  identifierDepositBox = 0;
  identifierGroupStorage = 0;
  identifierChambersStorageUnit = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getIdentifier() {
    return this.identifier;
  }

  setIdentifier(v) {
    this.identifier = v;
  }

  getIdentifierDepositBox() {
    return this.identifierDepositBox;
  }

  setIdentifierDepositBox(v) {
    this.identifierDepositBox = v;
  }

  getIdentifierGroupStorage() {
    return this.identifierGroupStorage;
  }

  setIdentifierGroupStorage(v) {
    this.identifierGroupStorage = v;
  }

  getIdentifierChambersStorageUnit() {
    return this.identifierChambersStorageUnit;
  }

  setIdentifierChambersStorageUnit(v) {
    this.identifierChambersStorageUnit = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShiftDepositMode.__clinitDone) return;
    ShiftDepositMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

