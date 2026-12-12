import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LoginScreenOverride } from './LoginScreenOverride.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LoginScreenConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LoginScreenConfig.__clinitDone) return;
    LoginScreenConfig.__clinitDone = true;
  }

  syncUsername() {
    return true;
  }

  pasteEnabled() {
    return false;
  }

  username(...__args) {
    if (__args.length === 0) {
      return this.username$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.username$1(...__args);
    }
  }

  username$0() {
    return "";
  }

  username$1(key) {
  }

  loginScreen() {
    return LoginScreenOverride.OFF;
  }

  showLoginFire() {
    return true;
  }

}

