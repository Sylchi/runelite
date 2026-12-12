import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class VarbitChanged {
  varpId = (-1);
  varbitId = (-1);
  value_;

  getVarpId() {
    return this.varpId;
  }

  setVarpId(v) {
    this.varpId = v;
  }

  getVarbitId() {
    return this.varbitId;
  }

  setVarbitId(v) {
    this.varbitId = v;
  }

  static __fieldAnns = {
    varpId: { type: "int", anns: ["Varp"] },
    varbitId: { type: "int", anns: ["Varbit"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (VarbitChanged.__clinitDone) return;
    VarbitChanged.__clinitDone = true;
  }

  getIndex() {
    return this.varpId;
  }

  getValue() {
    return ((this.value_) | 0);
  }

  setValue(value_) {
    (this.value_ = value_);
  }

  getLongValue() {
    return this.value_;
  }

  setLongValue(value_) {
    (this.value_ = value_);
  }

}

