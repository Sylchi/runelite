import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScreenMarker {
  id;
  name;
  borderThickness = 0;
  color;
  fill;
  visible;
  labelled;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getBorderThickness() {
    return this.borderThickness;
  }

  setBorderThickness(v) {
    this.borderThickness = v;
  }

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  getFill() {
    return this.fill;
  }

  setFill(v) {
    this.fill = v;
  }

  isVisible() {
    return this.visible;
  }

  setVisible(v) {
    this.visible = v;
  }

  isLabelled() {
    return this.labelled;
  }

  setLabelled(v) {
    this.labelled = v;
  }

  constructor(a0, a1, a2, a3, a4, a5, a6) {
    this.id = a0;
    this.name = a1;
    this.borderThickness = a2;
    this.color = a3;
    this.fill = a4;
    this.visible = a5;
    this.labelled = a6;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarker.__clinitDone) return;
    ScreenMarker.__clinitDone = true;
  }

}

