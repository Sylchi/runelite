import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { AbstractWorldMapDataDefinition } from './AbstractWorldMapDataDefinition.js';

export class ZoneDefinition extends AbstractWorldMapDataDefinition {
  sourceZoneX = 0;
  sourceZoneZ = 0;
  displayZoneX = 0;
  displayZoneZ = 0;

  getSourceZoneX() {
    return this.sourceZoneX;
  }

  setSourceZoneX(v) {
    this.sourceZoneX = v;
  }

  getSourceZoneZ() {
    return this.sourceZoneZ;
  }

  setSourceZoneZ(v) {
    this.sourceZoneZ = v;
  }

  getDisplayZoneX() {
    return this.displayZoneX;
  }

  setDisplayZoneX(v) {
    this.displayZoneX = v;
  }

  getDisplayZoneZ() {
    return this.displayZoneZ;
  }

  setDisplayZoneZ(v) {
    this.displayZoneZ = v;
  }

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ZoneDefinition.__clinitDone) return;
    ZoneDefinition.__clinitDone = true;
  }

  equals(obj) {
    if ((!(obj instanceof ZoneDefinition)))
    {
      return false;
    }
    else
    {
      let other = obj;
      return ((((other.displaySquareX == this.displaySquareX) && (other.displaySquareZ == this.displaySquareZ)) && (other.displayZoneX == this.displayZoneX)) && (other.displayZoneZ == this.displayZoneZ));
    }
  }

  hashCode() {
    return (((this.displaySquareX | (this.displaySquareZ << 8)) | (this.displayZoneX << 16)) | (this.displayZoneZ << 24));
  }

}

