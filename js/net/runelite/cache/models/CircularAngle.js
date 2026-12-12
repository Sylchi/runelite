import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class CircularAngle {
  static __f_UNIT_done = false;
  static get UNIT() {
    if (!CircularAngle.__f_UNIT_done) { CircularAngle.__f_UNIT_done = true; CircularAngle.__f_UNIT = (Math.PI / 1024); }
    return CircularAngle.__f_UNIT;
  }
  static set UNIT(v) { CircularAngle.__f_UNIT = v; CircularAngle.__f_UNIT_done = true; }
  static __f_SINE_done = false;
  static get SINE() {
    if (!CircularAngle.__f_SINE_done) { CircularAngle.__f_SINE_done = true; CircularAngle.__f_SINE = new Int32Array(2048); }
    return CircularAngle.__f_SINE;
  }
  static set SINE(v) { CircularAngle.__f_SINE = v; CircularAngle.__f_SINE_done = true; }
  static __f_COSINE_done = false;
  static get COSINE() {
    if (!CircularAngle.__f_COSINE_done) { CircularAngle.__f_COSINE_done = true; CircularAngle.__f_COSINE = new Int32Array(2048); }
    return CircularAngle.__f_COSINE;
  }
  static set COSINE(v) { CircularAngle.__f_COSINE = v; CircularAngle.__f_COSINE_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (CircularAngle.__clinitDone) return;
    CircularAngle.__clinitDone = true;
    for (let i = 0; (i < 2048); (i++))
    {
      (CircularAngle.SINE[i] = (((65536 * Math.sin((i * CircularAngle.UNIT)))) | 0));
      (CircularAngle.COSINE[i] = (((65536 * Math.cos((i * CircularAngle.UNIT)))) | 0));
    }
  }

}

