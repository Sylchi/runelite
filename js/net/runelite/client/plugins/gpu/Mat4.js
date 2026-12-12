import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';

export class Mat4 {
  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (Mat4.__clinitDone) return;
    Mat4.__clinitDone = true;
  }

  static identity() {
    Mat4.__clinit();
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  }

  static scale(sx, sy, sz) {
    Mat4.__clinit();
    return [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, 0, 0, 0, 1];
  }

  static translate(tx, ty, tz) {
    Mat4.__clinit();
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1];
  }

  static rotateX(rx) {
    Mat4.__clinit();
    let s = Math.sin(rx);
    let c = Math.cos(rx);
    return [1, 0, 0, 0, 0, c, s, 0, 0, (-s), c, 0, 0, 0, 0, 1];
  }

  static rotateY(ry) {
    Mat4.__clinit();
    let s = Math.sin(ry);
    let c = Math.cos(ry);
    return [c, 0, (-s), 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  }

  static projection(w, h, n) {
    Mat4.__clinit();
    return [(Math.trunc(2 / w)), 0, 0, 0, 0, (Math.trunc((-2) / h)), 0, 0, 0, 0, 0, 1, 0, 0, (2 * n), 0];
  }

  static mul(a, b) {
    Mat4.__clinit();
    let b00 = b[(0 + (0 * 4))];
    let b10 = b[(1 + (0 * 4))];
    let b20 = b[(2 + (0 * 4))];
    let b30 = b[(3 + (0 * 4))];
    let b01 = b[(0 + (1 * 4))];
    let b11 = b[(1 + (1 * 4))];
    let b21 = b[(2 + (1 * 4))];
    let b31 = b[(3 + (1 * 4))];
    let b02 = b[(0 + (2 * 4))];
    let b12 = b[(1 + (2 * 4))];
    let b22 = b[(2 + (2 * 4))];
    let b32 = b[(3 + (2 * 4))];
    let b03 = b[(0 + (3 * 4))];
    let b13 = b[(1 + (3 * 4))];
    let b23 = b[(2 + (3 * 4))];
    let b33 = b[(3 + (3 * 4))];
    let ai0 = a[(0 * 4)];
    let ai1 = a[(1 * 4)];
    let ai2 = a[(2 * 4)];
    let ai3 = a[(3 * 4)];
    (a[(0 * 4)] = ((((ai0 * b00) + (ai1 * b10)) + (ai2 * b20)) + (ai3 * b30)));
    (a[(1 * 4)] = ((((ai0 * b01) + (ai1 * b11)) + (ai2 * b21)) + (ai3 * b31)));
    (a[(2 * 4)] = ((((ai0 * b02) + (ai1 * b12)) + (ai2 * b22)) + (ai3 * b32)));
    (a[(3 * 4)] = ((((ai0 * b03) + (ai1 * b13)) + (ai2 * b23)) + (ai3 * b33)));
    (ai0 = a[(1 + (0 * 4))]);
    (ai1 = a[(1 + (1 * 4))]);
    (ai2 = a[(1 + (2 * 4))]);
    (ai3 = a[(1 + (3 * 4))]);
    (a[(1 + (0 * 4))] = ((((ai0 * b00) + (ai1 * b10)) + (ai2 * b20)) + (ai3 * b30)));
    (a[(1 + (1 * 4))] = ((((ai0 * b01) + (ai1 * b11)) + (ai2 * b21)) + (ai3 * b31)));
    (a[(1 + (2 * 4))] = ((((ai0 * b02) + (ai1 * b12)) + (ai2 * b22)) + (ai3 * b32)));
    (a[(1 + (3 * 4))] = ((((ai0 * b03) + (ai1 * b13)) + (ai2 * b23)) + (ai3 * b33)));
    (ai0 = a[(2 + (0 * 4))]);
    (ai1 = a[(2 + (1 * 4))]);
    (ai2 = a[(2 + (2 * 4))]);
    (ai3 = a[(2 + (3 * 4))]);
    (a[(2 + (0 * 4))] = ((((ai0 * b00) + (ai1 * b10)) + (ai2 * b20)) + (ai3 * b30)));
    (a[(2 + (1 * 4))] = ((((ai0 * b01) + (ai1 * b11)) + (ai2 * b21)) + (ai3 * b31)));
    (a[(2 + (2 * 4))] = ((((ai0 * b02) + (ai1 * b12)) + (ai2 * b22)) + (ai3 * b32)));
    (a[(2 + (3 * 4))] = ((((ai0 * b03) + (ai1 * b13)) + (ai2 * b23)) + (ai3 * b33)));
    (ai0 = a[(3 + (0 * 4))]);
    (ai1 = a[(3 + (1 * 4))]);
    (ai2 = a[(3 + (2 * 4))]);
    (ai3 = a[(3 + (3 * 4))]);
    (a[(3 + (0 * 4))] = ((((ai0 * b00) + (ai1 * b10)) + (ai2 * b20)) + (ai3 * b30)));
    (a[(3 + (1 * 4))] = ((((ai0 * b01) + (ai1 * b11)) + (ai2 * b21)) + (ai3 * b31)));
    (a[(3 + (2 * 4))] = ((((ai0 * b02) + (ai1 * b12)) + (ai2 * b22)) + (ai3 * b32)));
    (a[(3 + (3 * 4))] = ((((ai0 * b03) + (ai1 * b13)) + (ai2 * b23)) + (ai3 * b33)));
  }

}

