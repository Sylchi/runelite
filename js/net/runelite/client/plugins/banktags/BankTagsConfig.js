import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class BankTagsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BankTagsConfig.__clinitDone) return;
    BankTagsConfig.__clinitDone = true;
  }

  tabs() {
    return true;
  }

  rememberTab() {
    return true;
  }

  removeSeparators() {
    return false;
  }

  preventTagTabDrags() {
    return false;
  }

  position(...__args) {
    if (__args.length === 0) {
      return this.position$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.position$1(...__args);
    }
  }

  position$0() {
    return 0;
  }

  position$1(idx) {
  }

  tab(...__args) {
    if (__args.length === 0) {
      return this.tab$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.tab$1(...__args);
    }
  }

  tab$0() {
    return "";
  }

  tab$1(tab) {
  }

}

