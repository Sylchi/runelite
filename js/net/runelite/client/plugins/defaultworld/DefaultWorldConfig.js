import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DefaultWorldConfig extends Config {
  GROUP = "defaultworld";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DefaultWorldConfig.__clinitDone) return;
    DefaultWorldConfig.__clinitDone = true;
  }

  getWorld() {
    return 0;
  }

  useLastWorld() {
    return false;
  }

  lastWorld(...__args) {
    if (__args.length === 0) {
      return this.lastWorld$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.lastWorld$1(...__args);
    }
  }

  lastWorld$0() {
    return 0;
  }

  lastWorld$1(lastWorld) {
  }

}

