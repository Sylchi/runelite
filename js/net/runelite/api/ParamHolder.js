import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class ParamHolder {
  static __clinitDone = false;
  static __clinit() {
    if (ParamHolder.__clinitDone) return;
    ParamHolder.__clinitDone = true;
  }

  getParams() {
  }

  getIntValue(paramID) {
  }

  setValue(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.setValue$2(...__args);
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string') return this.setValue$2(...__args);
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.setValue$2(...__args);
    }
  }

  setValue$2(paramID, value_) {
  }

  setValue$2(paramID, value_) {
  }

  setValue$2(paramID, value_) {
  }

  getStringValue(paramID) {
  }

  getLongValue(paramID) {
  }

}

