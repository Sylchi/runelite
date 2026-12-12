import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class MapDefinition {
  static __f_X_done = false;
  static get X() {
    if (!MapDefinition.__f_X_done) { MapDefinition.__f_X_done = true; MapDefinition.__f_X = 64; }
    return MapDefinition.__f_X;
  }
  static set X(v) { MapDefinition.__f_X = v; MapDefinition.__f_X_done = true; }
  static __f_Y_done = false;
  static get Y() {
    if (!MapDefinition.__f_Y_done) { MapDefinition.__f_Y_done = true; MapDefinition.__f_Y = 64; }
    return MapDefinition.__f_Y;
  }
  static set Y(v) { MapDefinition.__f_Y = v; MapDefinition.__f_Y_done = true; }
  static __f_Z_done = false;
  static get Z() {
    if (!MapDefinition.__f_Z_done) { MapDefinition.__f_Z_done = true; MapDefinition.__f_Z = 4; }
    return MapDefinition.__f_Z;
  }
  static set Z(v) { MapDefinition.__f_Z = v; MapDefinition.__f_Z_done = true; }
  regionX = 0;
  regionY = 0;
  tiles = new Array(MapDefinition.Z);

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

  getTiles() {
    return this.tiles;
  }

  setTiles(v) {
    this.tiles = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (MapDefinition.__clinitDone) return;
    MapDefinition.__clinitDone = true;
  }

}


export class Tile {
  height;
  attrOpcode = 0;
  settings;
  overlayId;
  overlayPath;
  overlayRotation;
  underlayId;

  static __clinitDone = false;
  static __clinit() {
    if (Tile.__clinitDone) return;
    Tile.__clinitDone = true;
  }

}

