import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class VarbitDefinition {
  id = 0;
  index = 0;
  leastSignificantBit = 0;
  mostSignificantBit = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getIndex() {
    return this.index;
  }

  setIndex(v) {
    this.index = v;
  }

  getLeastSignificantBit() {
    return this.leastSignificantBit;
  }

  setLeastSignificantBit(v) {
    this.leastSignificantBit = v;
  }

  getMostSignificantBit() {
    return this.mostSignificantBit;
  }

  setMostSignificantBit(v) {
    this.mostSignificantBit = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (VarbitDefinition.__clinitDone) return;
    VarbitDefinition.__clinitDone = true;
  }

}

