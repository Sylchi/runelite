import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
export class FramemapDefinition {
  id = 0;
  types = 0;
  frameMaps = 0;
  length = 0;

  getId() {
    return this.id;
  }

  setId(v) {
    this.id = v;
  }

  getTypes() {
    return this.types;
  }

  setTypes(v) {
    this.types = v;
  }

  getFrameMaps() {
    return this.frameMaps;
  }

  setFrameMaps(v) {
    this.frameMaps = v;
  }

  getLength() {
    return this.length;
  }

  setLength(v) {
    this.length = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (FramemapDefinition.__clinitDone) return;
    FramemapDefinition.__clinitDone = true;
  }

}

