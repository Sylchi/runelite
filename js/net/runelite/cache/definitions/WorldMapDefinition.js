import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Position } from '../region/Position.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class WorldMapDefinition {
  safeName;
  name;
  emptyTileColor = 0;
  backgroundColor = 0;
  defaultZoom = 0;
  fileId = 0;
  isSurface;
  regionList;
  position;

  getSafeName() {
    return this.safeName;
  }

  setSafeName(v) {
    this.safeName = v;
  }

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getEmptyTileColor() {
    return this.emptyTileColor;
  }

  setEmptyTileColor(v) {
    this.emptyTileColor = v;
  }

  getBackgroundColor() {
    return this.backgroundColor;
  }

  setBackgroundColor(v) {
    this.backgroundColor = v;
  }

  getDefaultZoom() {
    return this.defaultZoom;
  }

  setDefaultZoom(v) {
    this.defaultZoom = v;
  }

  getFileId() {
    return this.fileId;
  }

  setFileId(v) {
    this.fileId = v;
  }

  isIsSurface() {
    return this.isSurface;
  }

  setIsSurface(v) {
    this.isSurface = v;
  }

  getRegionList() {
    return this.regionList;
  }

  setRegionList(v) {
    this.regionList = v;
  }

  getPosition() {
    return this.position;
  }

  setPosition(v) {
    this.position = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapDefinition.__clinitDone) return;
    WorldMapDefinition.__clinitDone = true;
  }

}

