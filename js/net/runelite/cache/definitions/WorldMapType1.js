import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldMapTypeBase } from './WorldMapTypeBase.js';

export class WorldMapType1 {
  numberOfPlanes = 0;
  xLowerLeft = 0;
  yLowerLeft = 0;
  xLowerRight = 0;
  yLowerRight = 0;
  xUpperLeft = 0;
  yUpperLeft = 0;
  xUpperRight = 0;
  plane = 0;
  yUpperRight = 0;

  getNumberOfPlanes() {
    return this.numberOfPlanes;
  }

  setNumberOfPlanes(v) {
    this.numberOfPlanes = v;
  }

  getXLowerLeft() {
    return this.xLowerLeft;
  }

  setXLowerLeft(v) {
    this.xLowerLeft = v;
  }

  getYLowerLeft() {
    return this.yLowerLeft;
  }

  setYLowerLeft(v) {
    this.yLowerLeft = v;
  }

  getXLowerRight() {
    return this.xLowerRight;
  }

  setXLowerRight(v) {
    this.xLowerRight = v;
  }

  getYLowerRight() {
    return this.yLowerRight;
  }

  setYLowerRight(v) {
    this.yLowerRight = v;
  }

  getXUpperLeft() {
    return this.xUpperLeft;
  }

  setXUpperLeft(v) {
    this.xUpperLeft = v;
  }

  getYUpperLeft() {
    return this.yUpperLeft;
  }

  setYUpperLeft(v) {
    this.yUpperLeft = v;
  }

  getXUpperRight() {
    return this.xUpperRight;
  }

  setXUpperRight(v) {
    this.xUpperRight = v;
  }

  getPlane() {
    return this.plane;
  }

  setPlane(v) {
    this.plane = v;
  }

  getYUpperRight() {
    return this.yUpperRight;
  }

  setYUpperRight(v) {
    this.yUpperRight = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapType1.__clinitDone) return;
    WorldMapType1.__clinitDone = true;
  }

}

