import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class LookupCase {
  value_ = 0;
  offset = 0;

  getValue() {
    return this.value_;
  }

  setValue(v) {
    this.value_ = v;
  }

  getOffset() {
    return this.offset;
  }

  setOffset(v) {
    this.offset = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LookupCase.__clinitDone) return;
    LookupCase.__clinitDone = true;
  }

}

