import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class AbstractWorldMapDataDefinition {
  minLevel = 0;
  levels = 0;
  sourceSquareX = 0;
  sourceSquareZ = 0;
  displaySquareX = 0;
  displaySquareZ = 0;
  groupId = 0;
  fileId = 0;

  getMinLevel() {
    return this.minLevel;
  }

  setMinLevel(v) {
    this.minLevel = v;
  }

  getLevels() {
    return this.levels;
  }

  setLevels(v) {
    this.levels = v;
  }

  getSourceSquareX() {
    return this.sourceSquareX;
  }

  setSourceSquareX(v) {
    this.sourceSquareX = v;
  }

  getSourceSquareZ() {
    return this.sourceSquareZ;
  }

  setSourceSquareZ(v) {
    this.sourceSquareZ = v;
  }

  getDisplaySquareX() {
    return this.displaySquareX;
  }

  setDisplaySquareX(v) {
    this.displaySquareX = v;
  }

  getDisplaySquareZ() {
    return this.displaySquareZ;
  }

  setDisplaySquareZ(v) {
    this.displaySquareZ = v;
  }

  getGroupId() {
    return this.groupId;
  }

  setGroupId(v) {
    this.groupId = v;
  }

  getFileId() {
    return this.fileId;
  }

  setFileId(v) {
    this.fileId = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AbstractWorldMapDataDefinition.__clinitDone) return;
    AbstractWorldMapDataDefinition.__clinitDone = true;
  }

}

