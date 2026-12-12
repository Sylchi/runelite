import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Point } from '../Point.js';
import { SimplePolygon } from '../geometry/SimplePolygon.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';

export class Jarvis {
  static __clinitDone = false;
  static __clinit() {
    if (Jarvis.__clinitDone) return;
    Jarvis.__clinitDone = true;
  }

  static convexHull(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof List) return Jarvis.convexHull$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return Jarvis.convexHull$2(...__args);
    }
  }

  static convexHull$1(points) {
    Jarvis.__clinit();
    let xs = new Int32Array(points.size());
    let ys = new Int32Array(xs.length);
    for (let i = 0; (i < xs.length); (i++))
    {
      let p = points.get_(i);
      (xs[i] = p.getX());
      (ys[i] = p.getY());
    }
    let poly = Jarvis.convexHull(xs, ys);
    if ((poly == null))
    {
      return null;
    }
    return poly.toRuneLitePointList();
  }

  static convexHull$2(xs, ys) {
    Jarvis.__clinit();
    let length = xs.length;
    {
      let i = 0;
      let offset = 0;
      for (; (i < length); (i++))
      {
        if ((xs[i] == Integer.MIN_VALUE))
        {
          (offset++);
          (i++);
          break;
        }
      }
      for (; (i < length); (i++))
      {
        if ((xs[i] == Integer.MIN_VALUE))
        {
          (offset++);
          continue;
        }
        (xs[(i - offset)] = xs[i]);
        (ys[(i - offset)] = ys[i]);
      }
      (length -= offset);
    }
    if ((length < 3))
    {
      return null;
    }
    let left = Jarvis.findLeftMost(xs, ys, length);
    let current = left;
    let out = new SimplePolygon(new Int32Array(16), new Int32Array(16), 0);
    do
    {
      let cx = xs[current];
      let cy = ys[current];
      out.pushRight(cx, cy);
      if ((out.size() > length))
      {
        return null;
      }
      let next = 0;
      let nx = xs[next];
      let ny = ys[next];
      for (let i = 1; (i < length); (i++))
      {
        let cp = Jarvis.crossProduct(cx, cy, xs[i], ys[i], nx, ny);
        if (((cp > 0) || ((cp == 0) && ((Jarvis.square((cx - xs[i])) + Jarvis.square((cy - ys[i]))) > (Jarvis.square((cx - nx)) + Jarvis.square((cy - ny)))))))
        {
          (next = i);
          (nx = xs[next]);
          (ny = ys[next]);
        }
      }
      (current = next);
    }
    while ((current != left));
    return out;
  }

  static square(x) {
    Jarvis.__clinit();
    return (x * x);
  }

  static findLeftMost(xs, ys, length) {
    Jarvis.__clinit();
    let idx = 0;
    let x = xs[idx];
    let y = ys[idx];
    for (let i = 1; (i < length); (i++))
    {
      let ix = xs[i];
      if (((ix < x) || ((ix == x) && (ys[i] < y))))
      {
        (idx = i);
        (x = xs[idx]);
        (y = ys[idx]);
      }
    }
    return idx;
  }

  static crossProduct(px, py, qx, qy, rx, ry) {
    Jarvis.__clinit();
    let val = ((qy - py) * (rx - qx));
    ((-(qx - px)) * (ry - qy));
    return val;
  }

}

