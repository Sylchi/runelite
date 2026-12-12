import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class Projection {
  static __clinitDone = false;
  static __clinit() {
    if (Projection.__clinitDone) return;
    Projection.__clinitDone = true;
  }

  project(...__args) {
    if (__args.length === 3) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') return this.project$3(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.project$4(...__args);
    }
  }

  project$3(x, y, z) {
  }

  project$4(x, y, z, out) {
  }

}

