import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Mesh } from './Mesh.js';
import { Renderable } from './Renderable.js';

export class ModelData extends Mesh {
  DEFAULT_AMBIENT = 64;
  DEFAULT_CONTRAST = 768;
  DEFAULT_X = (-50);
  DEFAULT_Y = (-10);
  DEFAULT_Z = (-50);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ModelData.__clinitDone) return;
    ModelData.__clinitDone = true;
  }

  getFaceColors() {
  }

  light(...__args) {
    if (__args.length === 5) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number' && typeof __args[4] === 'number') return this.light$5(...__args);
    }
    if (__args.length === 0) {
      return this.light$0(...__args);
    }
  }

  light$5(ambient, contrast, x, y, z) {
  }

  light$0() {
  }

  recolor(colorToReplace, colorToReplaceWith) {
  }

  retexture(find, replace) {
  }

  shallowCopy() {
  }

  cloneVertices() {
  }

  cloneColors() {
  }

  cloneTextures() {
  }

  cloneTransparencies(...__args) {
    if (__args.length === 0) {
      return this.cloneTransparencies$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'boolean') return this.cloneTransparencies$1(...__args);
    }
  }

  cloneTransparencies$0() {
  }

  cloneTransparencies$1(force) {
  }

}

