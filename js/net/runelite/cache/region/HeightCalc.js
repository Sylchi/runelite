import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class HeightCalc {
  static __f_JAGEX_CIRCULAR_ANGLE_done = false;
  static get JAGEX_CIRCULAR_ANGLE() {
    if (!HeightCalc.__f_JAGEX_CIRCULAR_ANGLE_done) { HeightCalc.__f_JAGEX_CIRCULAR_ANGLE_done = true; HeightCalc.__f_JAGEX_CIRCULAR_ANGLE = 2048; }
    return HeightCalc.__f_JAGEX_CIRCULAR_ANGLE;
  }
  static set JAGEX_CIRCULAR_ANGLE(v) { HeightCalc.__f_JAGEX_CIRCULAR_ANGLE = v; HeightCalc.__f_JAGEX_CIRCULAR_ANGLE_done = true; }
  static __f_ANGULAR_RATIO_done = false;
  static get ANGULAR_RATIO() {
    if (!HeightCalc.__f_ANGULAR_RATIO_done) { HeightCalc.__f_ANGULAR_RATIO_done = true; HeightCalc.__f_ANGULAR_RATIO = (Math.trunc(360 / HeightCalc.JAGEX_CIRCULAR_ANGLE)); }
    return HeightCalc.__f_ANGULAR_RATIO;
  }
  static set ANGULAR_RATIO(v) { HeightCalc.__f_ANGULAR_RATIO = v; HeightCalc.__f_ANGULAR_RATIO_done = true; }
  static __f_JAGEX_RADIAN_done = false;
  static get JAGEX_RADIAN() {
    if (!HeightCalc.__f_JAGEX_RADIAN_done) { HeightCalc.__f_JAGEX_RADIAN_done = true; HeightCalc.__f_JAGEX_RADIAN = Math.toRadians(HeightCalc.ANGULAR_RATIO); }
    return HeightCalc.__f_JAGEX_RADIAN;
  }
  static set JAGEX_RADIAN(v) { HeightCalc.__f_JAGEX_RADIAN = v; HeightCalc.__f_JAGEX_RADIAN_done = true; }
  static __f_SIN_done = false;
  static get SIN() {
    if (!HeightCalc.__f_SIN_done) { HeightCalc.__f_SIN_done = true; HeightCalc.__f_SIN = new Int32Array(HeightCalc.JAGEX_CIRCULAR_ANGLE); }
    return HeightCalc.__f_SIN;
  }
  static set SIN(v) { HeightCalc.__f_SIN = v; HeightCalc.__f_SIN_done = true; }
  static __f_COS_done = false;
  static get COS() {
    if (!HeightCalc.__f_COS_done) { HeightCalc.__f_COS_done = true; HeightCalc.__f_COS = new Int32Array(HeightCalc.JAGEX_CIRCULAR_ANGLE); }
    return HeightCalc.__f_COS;
  }
  static set COS(v) { HeightCalc.__f_COS = v; HeightCalc.__f_COS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HeightCalc.__clinitDone) return;
    HeightCalc.__clinitDone = true;
    for (let i = 0; (i < HeightCalc.JAGEX_CIRCULAR_ANGLE); (i++))
    {
      (HeightCalc.SIN[i] = (((65536 * Math.sin((i * HeightCalc.JAGEX_RADIAN)))) | 0));
      (HeightCalc.COS[i] = (((65536 * Math.cos((i * HeightCalc.JAGEX_RADIAN)))) | 0));
    }
  }

  static calculate(x, y) {
    HeightCalc.__clinit();
    let n = (HeightCalc.interpolateNoise((x + 45365), (y + 91923), 4) - 128);
    ((HeightCalc.interpolateNoise((10294 + x), (y + 37821), 2) - 128) >> 1);
    ((HeightCalc.interpolateNoise(x, y, 1) - 128) >> 2);
    (n = (35 + (((n * 0.3)) | 0)));
    if ((n < 10))
    {
      (n = 10);
    }
    else
    if ((n > 60))
    {
      (n = 60);
    }
    return n;
  }

  static interpolateNoise(x, y, frequency) {
    HeightCalc.__clinit();
    let intX = (Math.trunc(x / frequency));
    let fracX = (x & (frequency - 1));
    let intY = (Math.trunc(y / frequency));
    let fracY = (y & (frequency - 1));
    let v1 = HeightCalc.smoothedNoise1(intX, intY);
    let v2 = HeightCalc.smoothedNoise1((intX + 1), intY);
    let v3 = HeightCalc.smoothedNoise1(intX, (intY + 1));
    let v4 = HeightCalc.smoothedNoise1((1 + intX), (1 + intY));
    let i1 = HeightCalc.interpolate(v1, v2, fracX, frequency);
    let i2 = HeightCalc.interpolate(v3, v4, fracX, frequency);
    return HeightCalc.interpolate(i1, i2, fracY, frequency);
  }

  static smoothedNoise1(x, y) {
    HeightCalc.__clinit();
    let corners = (((HeightCalc.noise((x - 1), (y - 1)) + HeightCalc.noise((x + 1), (y - 1))) + HeightCalc.noise((x - 1), (1 + y))) + HeightCalc.noise((x + 1), (y + 1)));
    let sides = (((HeightCalc.noise((x - 1), y) + HeightCalc.noise((1 + x), y)) + HeightCalc.noise(x, (y - 1))) + HeightCalc.noise(x, (1 + y)));
    let center = HeightCalc.noise(x, y);
    return (((Math.trunc(center / 4)) + (Math.trunc(sides / 8))) + (Math.trunc(corners / 16)));
  }

  static noise(x, y) {
    HeightCalc.__clinit();
    let n = (x + (y * 57));
    (n ^= (n << 13));
    return (((((n * (((n * n) * 15731) + 789221)) + 1376312589) & Integer.MAX_VALUE) >> 19) & 255);
  }

  static interpolate(a, b, x, y) {
    HeightCalc.__clinit();
    let f = ((65536 - HeightCalc.COS[(Math.trunc((1024 * x) / y))]) >> 1);
    return (((f * b) >> 16) + ((a * (65536 - f)) >> 16));
  }

}

