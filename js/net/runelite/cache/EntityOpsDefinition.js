import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { ArrayList } from '../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class EntityOpsDefinition {
  ops = new ArrayList();
  subOps = new ArrayList();
  conditionalOps = new ArrayList();
  conditionalSubOps = new ArrayList();

  getOps() {
    return this.ops;
  }

  setOps(v) {
    this.ops = v;
  }

  getSubOps() {
    return this.subOps;
  }

  setSubOps(v) {
    this.subOps = v;
  }

  getConditionalOps() {
    return this.conditionalOps;
  }

  setConditionalOps(v) {
    this.conditionalOps = v;
  }

  getConditionalSubOps() {
    return this.conditionalSubOps;
  }

  setConditionalSubOps(v) {
    this.conditionalSubOps = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (EntityOpsDefinition.__clinitDone) return;
    EntityOpsDefinition.__clinitDone = true;
  }

  setOp(index, text) {
    for (; (this.ops.size() <= index); this.ops.add(null))
    ;
    this.ops.set_(index, new EntityOpsDefinition.Op(text));
    return this;
  }

  setSubOp(index, subID, text) {
    for (; (this.subOps.size() <= index); this.subOps.add(new ArrayList()))
    ;
    this.subOps.get_(index).add(new EntityOpsDefinition.SubOp(text, subID));
    return this;
  }

  setConditionalOp(index, text, varpID, varbitID, minValue, maxValue) {
    for (; (this.conditionalOps.size() <= index); this.conditionalOps.add(new ArrayList()))
    ;
    this.conditionalOps.get_(index).add(new EntityOpsDefinition.ConditionalOp(text, varpID, varbitID, minValue, maxValue));
    return this;
  }

  setConditionalSubOp(index, subID, text, varpID, varbitID, minValue, maxValue) {
    for (; (this.conditionalSubOps.size() <= index); this.conditionalSubOps.add(null))
    ;
    let map = this.conditionalSubOps.get_(index);
    if ((map == null))
    {
      this.conditionalSubOps.set_(index, new HashMap());
    }
    let list = map.computeIfAbsent(subID, (k) => new ArrayList());
    list.add(new EntityOpsDefinition.ConditionalSubOp(text, subID, varpID, varbitID, minValue, maxValue));
    return this;
  }

}


export class Op {
  text;

  static __clinitDone = false;
  static __clinit() {
    if (Op.__clinitDone) return;
    Op.__clinitDone = true;
  }

}


export class SubOp extends Op {
  subID = 0;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(text, subID) {
    super(text);
    (this.subID = subID);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SubOp.__clinitDone) return;
    SubOp.__clinitDone = true;
  }

}


export class ConditionalOp extends Op {
  varpID = 0;
  varbitID = 0;
  minValue = 0;
  maxValue = 0;

  static __ctorParams = {
    5: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(text, varpID, varbitID, minValue, maxValue) {
    super(text);
    (this.varpID = varpID);
    (this.varbitID = varbitID);
    (this.minValue = minValue);
    (this.maxValue = maxValue);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConditionalOp.__clinitDone) return;
    ConditionalOp.__clinitDone = true;
  }

}


export class ConditionalSubOp extends ConditionalOp {
  subID = 0;

  static __ctorParams = {
    6: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(text, subID, varpID, varbitID, minValue, maxValue) {
    super(text, varpID, varbitID, minValue, maxValue);
    (this.subID = subID);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ConditionalSubOp.__clinitDone) return;
    ConditionalSubOp.__clinitDone = true;
  }

}

