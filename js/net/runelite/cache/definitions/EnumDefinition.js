import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ScriptVarType } from '../util/ScriptVarType.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class EnumDefinition {
  id = 0;
  intVals = 0;
  keyType;
  valType;
  defaultString = "null";
  defaultInt = 0;
  size = 0;
  keys = 0;
  stringVals;
  longVals;
  defaultLong;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getIntVals() {
    return this.intVals;
  }

  setIntVals(v) {
    this.intVals = v;
  }

  getKeyType() {
    return this.keyType;
  }

  setKeyType(v) {
    this.keyType = v;
  }

  getValType() {
    return this.valType;
  }

  setValType(v) {
    this.valType = v;
  }

  getDefaultString() {
    return this.defaultString;
  }

  setDefaultString(v) {
    this.defaultString = v;
  }

  getDefaultInt() {
    return this.defaultInt;
  }

  setDefaultInt(v) {
    this.defaultInt = v;
  }

  getSize() {
    return this.size;
  }

  setSize(v) {
    this.size = v;
  }

  getKeys() {
    return this.keys;
  }

  setKeys(v) {
    this.keys = v;
  }

  getStringVals() {
    return this.stringVals;
  }

  setStringVals(v) {
    this.stringVals = v;
  }

  getLongVals() {
    return this.longVals;
  }

  setLongVals(v) {
    this.longVals = v;
  }

  getDefaultLong() {
    return this.defaultLong;
  }

  setDefaultLong(v) {
    this.defaultLong = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (EnumDefinition.__clinitDone) return;
    EnumDefinition.__clinitDone = true;
  }

}

