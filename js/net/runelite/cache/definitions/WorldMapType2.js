import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldMapTypeBase } from './WorldMapTypeBase.js';

export class WorldMapType2 {
  xLow = 0;
  numberOfPlanes = 0;
  yLow = 0;
  xHigh = 0;
  yHigh = 0;
  plane = 0;

  getXLow() {
    return this.xLow;
  }

  setXLow(v) {
    this.xLow = v;
  }

  getNumberOfPlanes() {
    return this.numberOfPlanes;
  }

  setNumberOfPlanes(v) {
    this.numberOfPlanes = v;
  }

  getYLow() {
    return this.yLow;
  }

  setYLow(v) {
    this.yLow = v;
  }

  getXHigh() {
    return this.xHigh;
  }

  setXHigh(v) {
    this.xHigh = v;
  }

  getYHigh() {
    return this.yHigh;
  }

  setYHigh(v) {
    this.yHigh = v;
  }

  getPlane() {
    return this.plane;
  }

  setPlane(v) {
    this.plane = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapType2.__clinitDone) return;
    WorldMapType2.__clinitDone = true;
  }

}

