import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ObjectPoint {
  id = (-1);
  name;
  regionId = 0;
  regionX = 0;
  regionY = 0;
  z = 0;
  borderColor;
  fillColor;
  hull;
  outline;
  clickbox;
  tile;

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

  getRegionId() {
    return this.regionId;
  }

  setRegionId(v) {
    this.regionId = v;
  }

  getRegionX() {
    return this.regionX;
  }

  setRegionX(v) {
    this.regionX = v;
  }

  getRegionY() {
    return this.regionY;
  }

  setRegionY(v) {
    this.regionY = v;
  }

  getZ() {
    return this.z;
  }

  setZ(v) {
    this.z = v;
  }

  getBorderColor() {
    return this.borderColor;
  }

  setBorderColor(v) {
    this.borderColor = v;
  }

  getFillColor() {
    return this.fillColor;
  }

  setFillColor(v) {
    this.fillColor = v;
  }

  isHull() {
    return this.hull;
  }

  setHull(v) {
    this.hull = v;
  }

  isOutline() {
    return this.outline;
  }

  setOutline(v) {
    this.outline = v;
  }

  isClickbox() {
    return this.clickbox;
  }

  setClickbox(v) {
    this.clickbox = v;
  }

  isTile() {
    return this.tile;
  }

  setTile(v) {
    this.tile = v;
  }

  static __fieldAnns = {
    borderColor: { type: "Color", anns: ["Nullable","SerializedName(color)"], ctor: () => Color },
    fillColor: { type: "Color", anns: ["Nullable"], ctor: () => Color },
  };

  constructor(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) {
    this.id = a0;
    this.name = a1;
    this.regionId = a2;
    this.regionX = a3;
    this.regionY = a4;
    this.z = a5;
    this.borderColor = a6;
    this.fillColor = a7;
    this.hull = a8;
    this.outline = a9;
    this.clickbox = a10;
    this.tile = a11;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ObjectPoint.__clinitDone) return;
    ObjectPoint.__clinitDone = true;
  }

}

