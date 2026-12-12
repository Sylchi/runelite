import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ScriptVarType } from '../util/ScriptVarType.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ParamDefinition {
  type;
  isMembers = true;
  defaultInt = 0;
  defaultString;
  defaultLong;

  getType() {
    return this.type;
  }

  setType(v) {
    this.type = v;
  }

  isIsMembers() {
    return this.isMembers;
  }

  setIsMembers(v) {
    this.isMembers = v;
  }

  getDefaultInt() {
    return this.defaultInt;
  }

  setDefaultInt(v) {
    this.defaultInt = v;
  }

  getDefaultString() {
    return this.defaultString;
  }

  setDefaultString(v) {
    this.defaultString = v;
  }

  getDefaultLong() {
    return this.defaultLong;
  }

  setDefaultLong(v) {
    this.defaultLong = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ParamDefinition.__clinitDone) return;
    ParamDefinition.__clinitDone = true;
  }

}

