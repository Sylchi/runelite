import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldMapTypeBase } from './WorldMapTypeBase.js';

export class WorldMapType0 {
  chunk_xHigh = 0;
  xLow = 0;
  chunk_xLow = 0;
  yLow = 0;
  xHigh = 0;
  numberOfPlanes = 0;
  plane = 0;
  chunk_yLow = 0;
  yHigh = 0;
  chunk_yHigh = 0;

  getChunk_xHigh() {
    return this.chunk_xHigh;
  }

  setChunk_xHigh(v) {
    this.chunk_xHigh = v;
  }

  getXLow() {
    return this.xLow;
  }

  setXLow(v) {
    this.xLow = v;
  }

  getChunk_xLow() {
    return this.chunk_xLow;
  }

  setChunk_xLow(v) {
    this.chunk_xLow = v;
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

  getNumberOfPlanes() {
    return this.numberOfPlanes;
  }

  setNumberOfPlanes(v) {
    this.numberOfPlanes = v;
  }

  getPlane() {
    return this.plane;
  }

  setPlane(v) {
    this.plane = v;
  }

  getChunk_yLow() {
    return this.chunk_yLow;
  }

  setChunk_yLow(v) {
    this.chunk_yLow = v;
  }

  getYHigh() {
    return this.yHigh;
  }

  setYHigh(v) {
    this.yHigh = v;
  }

  getChunk_yHigh() {
    return this.chunk_yHigh;
  }

  setChunk_yHigh(v) {
    this.chunk_yHigh = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapType0.__clinitDone) return;
    WorldMapType0.__clinitDone = true;
  }

}

