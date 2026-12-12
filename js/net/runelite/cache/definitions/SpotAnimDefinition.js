import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class SpotAnimDefinition {
  debugName;
  rotaton = 0;
  textureToReplace;
  id = 0;
  textureToFind;
  resizeY = 128;
  animationId = (-1);
  recolorToFind;
  recolorToReplace;
  fullRecolor = (-1);
  resizeX = 128;
  modelId = 0;
  ambient = 0;
  contrast = 0;
  clickable = true;

  getDebugName() {
    return this.debugName;
  }

  setDebugName(v) {
    this.debugName = v;
  }

  getRotaton() {
    return this.rotaton;
  }

  setRotaton(v) {
    this.rotaton = v;
  }

  getTextureToReplace() {
    return this.textureToReplace;
  }

  setTextureToReplace(v) {
    this.textureToReplace = v;
  }

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getTextureToFind() {
    return this.textureToFind;
  }

  setTextureToFind(v) {
    this.textureToFind = v;
  }

  getResizeY() {
    return this.resizeY;
  }

  setResizeY(v) {
    this.resizeY = v;
  }

  getAnimationId() {
    return this.animationId;
  }

  setAnimationId(v) {
    this.animationId = v;
  }

  getRecolorToFind() {
    return this.recolorToFind;
  }

  setRecolorToFind(v) {
    this.recolorToFind = v;
  }

  getRecolorToReplace() {
    return this.recolorToReplace;
  }

  setRecolorToReplace(v) {
    this.recolorToReplace = v;
  }

  getFullRecolor() {
    return this.fullRecolor;
  }

  setFullRecolor(v) {
    this.fullRecolor = v;
  }

  getResizeX() {
    return this.resizeX;
  }

  setResizeX(v) {
    this.resizeX = v;
  }

  getModelId() {
    return this.modelId;
  }

  setModelId(v) {
    this.modelId = v;
  }

  getAmbient() {
    return this.ambient;
  }

  setAmbient(v) {
    this.ambient = v;
  }

  getContrast() {
    return this.contrast;
  }

  setContrast(v) {
    this.contrast = v;
  }

  isClickable() {
    return this.clickable;
  }

  setClickable(v) {
    this.clickable = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpotAnimDefinition.__clinitDone) return;
    SpotAnimDefinition.__clinitDone = true;
  }

}

