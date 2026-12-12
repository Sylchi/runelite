import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class KitDefinition {
  id = 0;
  recolorToReplace;
  recolorToFind;
  retextureToFind;
  retextureToReplace;
  bodyPartId = (-1);
  models = 0;
  chatheadModels = [(-1), (-1), (-1), (-1), (-1)];
  nonSelectable = false;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getRecolorToReplace() {
    return this.recolorToReplace;
  }

  setRecolorToReplace(v) {
    this.recolorToReplace = v;
  }

  getRecolorToFind() {
    return this.recolorToFind;
  }

  setRecolorToFind(v) {
    this.recolorToFind = v;
  }

  getRetextureToFind() {
    return this.retextureToFind;
  }

  setRetextureToFind(v) {
    this.retextureToFind = v;
  }

  getRetextureToReplace() {
    return this.retextureToReplace;
  }

  setRetextureToReplace(v) {
    this.retextureToReplace = v;
  }

  getBodyPartId() {
    return this.bodyPartId;
  }

  setBodyPartId(v) {
    this.bodyPartId = v;
  }

  getModels() {
    return this.models;
  }

  setModels(v) {
    this.models = v;
  }

  getChatheadModels() {
    return this.chatheadModels;
  }

  setChatheadModels(v) {
    this.chatheadModels = v;
  }

  isNonSelectable() {
    return this.nonSelectable;
  }

  setNonSelectable(v) {
    this.nonSelectable = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (KitDefinition.__clinitDone) return;
    KitDefinition.__clinitDone = true;
  }

}

