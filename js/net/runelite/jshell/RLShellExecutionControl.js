import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class RLShellExecutionControl extends DirectExecutionControl {
  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RLShellExecutionControl.__clinitDone) return;
    RLShellExecutionControl.__clinitDone = true;
  }

  name() {
    return getClass().getName();
  }

  generate(env, parameters) {
    return this;
  }

}

