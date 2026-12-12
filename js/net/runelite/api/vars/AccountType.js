import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class AccountType {
  static NORMAL = Object.assign(new AccountType(), { __enumName: "NORMAL" });
  static IRONMAN = Object.assign(new AccountType(), { __enumName: "IRONMAN" });
  static ULTIMATE_IRONMAN = Object.assign(new AccountType(), { __enumName: "ULTIMATE_IRONMAN" });
  static HARDCORE_IRONMAN = Object.assign(new AccountType(), { __enumName: "HARDCORE_IRONMAN" });
  static GROUP_IRONMAN = Object.assign(new AccountType(), { __enumName: "GROUP_IRONMAN" });
  static HARDCORE_GROUP_IRONMAN = Object.assign(new AccountType(), { __enumName: "HARDCORE_GROUP_IRONMAN" });
  name() { return this.__enumName; }
  static values() { return [AccountType.NORMAL, AccountType.IRONMAN, AccountType.ULTIMATE_IRONMAN, AccountType.HARDCORE_IRONMAN, AccountType.GROUP_IRONMAN, AccountType.HARDCORE_GROUP_IRONMAN]; }

  static __clinitDone = false;
  static __clinit() {
    if (AccountType.__clinitDone) return;
    AccountType.__clinitDone = true;
  }

  isIronman() {
    return ((this.ordinal() >= AccountType.IRONMAN.ordinal()) && (this.ordinal() <= AccountType.HARDCORE_IRONMAN.ordinal()));
  }

  isGroupIronman() {
    return ((this.ordinal() >= AccountType.GROUP_IRONMAN.ordinal()) && (this.ordinal() <= AccountType.HARDCORE_GROUP_IRONMAN.ordinal()));
  }

}

