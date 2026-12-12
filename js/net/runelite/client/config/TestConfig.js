import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Config } from './Config.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class TestConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TestConfig.__clinitDone) return;
    TestConfig.__clinitDone = true;
  }

  key(...__args) {
    if (__args.length === 0) {
      return this.key$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.key$1(...__args);
    }
  }

  key$0() {
    return "default";
  }

  key$1(key) {
  }

  nullDefaultKey(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.nullDefaultKey$1(...__args);
    }
    if (__args.length === 0) {
      return this.nullDefaultKey$0(...__args);
    }
  }

  nullDefaultKey$1(key) {
  }

  nullDefaultKey$0() {
    return null;
  }

}

