import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ScriptDefinition {
  id = 0;
  instructions = 0;
  intOperands = 0;
  longOperands;
  stringOperands;
  intArgCount = 0;
  longArgCount = 0;
  objArgCount = 0;
  localIntCount = 0;
  localLongCount = 0;
  localObjCount = 0;
  switches;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getInstructions() {
    return this.instructions;
  }

  setInstructions(v) {
    this.instructions = v;
  }

  getIntOperands() {
    return this.intOperands;
  }

  setIntOperands(v) {
    this.intOperands = v;
  }

  getLongOperands() {
    return this.longOperands;
  }

  setLongOperands(v) {
    this.longOperands = v;
  }

  getStringOperands() {
    return this.stringOperands;
  }

  setStringOperands(v) {
    this.stringOperands = v;
  }

  getIntArgCount() {
    return this.intArgCount;
  }

  setIntArgCount(v) {
    this.intArgCount = v;
  }

  getLongArgCount() {
    return this.longArgCount;
  }

  setLongArgCount(v) {
    this.longArgCount = v;
  }

  getObjArgCount() {
    return this.objArgCount;
  }

  setObjArgCount(v) {
    this.objArgCount = v;
  }

  getLocalIntCount() {
    return this.localIntCount;
  }

  setLocalIntCount(v) {
    this.localIntCount = v;
  }

  getLocalLongCount() {
    return this.localLongCount;
  }

  setLocalLongCount(v) {
    this.localLongCount = v;
  }

  getLocalObjCount() {
    return this.localObjCount;
  }

  setLocalObjCount(v) {
    this.localObjCount = v;
  }

  getSwitches() {
    return this.switches;
  }

  setSwitches(v) {
    this.switches = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptDefinition.__clinitDone) return;
    ScriptDefinition.__clinitDone = true;
  }

}

