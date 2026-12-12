import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class AreaDefinition {
  id = 0;
  field3292 = 0;
  spriteId = (-1);
  field3294 = (-1);
  name;
  textColor = 0;
  category = (-1);
  field3298 = new Array(5);
  field3300 = 0;
  field3308;
  field3309;
  textScale = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getField3292() {
    return this.field3292;
  }

  setField3292(v) {
    this.field3292 = v;
  }

  getSpriteId() {
    return this.spriteId;
  }

  setSpriteId(v) {
    this.spriteId = v;
  }

  getField3294() {
    return this.field3294;
  }

  setField3294(v) {
    this.field3294 = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getTextColor() {
    return this.textColor;
  }

  setTextColor(v) {
    this.textColor = v;
  }

  getCategory() {
    return this.category;
  }

  setCategory(v) {
    this.category = v;
  }

  getField3298() {
    return this.field3298;
  }

  setField3298(v) {
    this.field3298 = v;
  }

  getField3300() {
    return this.field3300;
  }

  setField3300(v) {
    this.field3300 = v;
  }

  getField3308() {
    return this.field3308;
  }

  setField3308(v) {
    this.field3308 = v;
  }

  getField3309() {
    return this.field3309;
  }

  setField3309(v) {
    this.field3309 = v;
  }

  getTextScale() {
    return this.textScale;
  }

  setTextScale(v) {
    this.textScale = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AreaDefinition.__clinitDone) return;
    AreaDefinition.__clinitDone = true;
  }

}

