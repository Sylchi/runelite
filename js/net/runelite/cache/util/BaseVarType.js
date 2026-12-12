import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Class } from '../../../../../tools/runtime/java/lang/Class.js';

export class BaseVarType {
  static INTEGER = Object.assign(new BaseVarType(), { __enumName: "INTEGER" });
  static LONG = Object.assign(new BaseVarType(), { __enumName: "LONG" });
  static STRING = Object.assign(new BaseVarType(), { __enumName: "STRING" });
  name() { return this.__enumName; }
  static values() { return [BaseVarType.INTEGER, BaseVarType.LONG, BaseVarType.STRING]; }

  static VALUES = values();
  id = 0;
  clazz;

  constructor(a0, a1) {
    this.id = a0;
    this.clazz = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (BaseVarType.__clinitDone) return;
    BaseVarType.__clinitDone = true;
  }

  static forId(id) {
    BaseVarType.__clinit();
    for (const type of BaseVarType.VALUES)
    {
      if ((type.id == id))
      {
        return type;
      }
    }
    return null;
  }

}

