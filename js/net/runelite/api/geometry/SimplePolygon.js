import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Point } from '../Point.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class SimplePolygon {
  static __f_GROW_done = false;
  static get GROW() {
    if (!SimplePolygon.__f_GROW_done) { SimplePolygon.__f_GROW_done = true; SimplePolygon.__f_GROW = 16; }
    return SimplePolygon.__f_GROW;
  }
  static set GROW(v) { SimplePolygon.__f_GROW = v; SimplePolygon.__f_GROW_done = true; }
  x = 0;
  x = 0;
  left = 0;
  left = 0;

  setX(v) {
    this.x = v;
  }

  setX(v) {
    this.x = v;
  }

  getLeft() {
    return this.left;
  }

  setLeft(v) {
    this.left = v;
  }

  getLeft() {
    return this.left;
  }

  setLeft(v) {
    this.left = v;
  }

  static __ctorParams = {
    0: [],
    3: [{ type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0() {
    this.__chain4(new Int32Array(32), new Int32Array(32), 16, 15);
  }

  __ctor1(x, y, length) {
    this.__chain4(x, y, 0, (length - 1));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SimplePolygon.__clinitDone) return;
    SimplePolygon.__clinitDone = true;
  }

  pushLeft(xCoord, yCoord) {
    (this.left--);
    if ((this.left < 0))
    {
      this.expandLeft(SimplePolygon.GROW);
    }
    (this.x[this.left] = xCoord);
    (y[this.left] = yCoord);
  }

  popLeft() {
    (this.left++);
  }

  expandLeft(grow) {
    let nx = new Int32Array((this.x.length + grow));
    System.arraycopy(this.x, 0, nx, grow, this.x.length);
    (this.x = nx);
    let ny = new Int32Array(nx.length);
    System.arraycopy(y, 0, ny, grow, y.length);
    (y = ny);
    (this.left += grow);
    (right += grow);
  }

  pushRight(xCoord, yCoord) {
    (right++);
    if ((right >= this.x.length))
    {
      this.expandRight(SimplePolygon.GROW);
    }
    (this.x[right] = xCoord);
    (y[right] = yCoord);
  }

  popRight() {
    (right--);
  }

  expandRight(grow) {
    let nx = new Int32Array((this.x.length + grow));
    System.arraycopy(this.x, 0, nx, 0, this.x.length);
    (this.x = nx);
    let ny = new Int32Array(nx.length);
    System.arraycopy(y, 0, ny, 0, y.length);
    (y = ny);
  }

  getX(index) {
    return this.x[(this.left + index)];
  }

  getY(index) {
    return y[(this.left + index)];
  }

  size() {
    return ((right - this.left) + 1);
  }

  toRuneLitePointList() {
    let out = new ArrayList(this.size());
    for (let i = this.left; (i <= right); (i++))
    {
      out.add(new Point(this.x[i], y[i]));
    }
    return out;
  }

  copyTo(xDest, yDest, offset) {
    System.arraycopy(this.x, this.left, xDest, offset, this.size());
    System.arraycopy(y, this.left, yDest, offset, this.size());
  }

  appendTo(other) {
    let size = size();
    if ((size <= 0))
    {
      return;
    }
    other.expandRight(size);
    this.copyTo(other.x, other.y, (other.right + 1));
    (other.right += size);
  }

  reverse() {
    let half = (Math.trunc(this.size() / 2));
    for (let i = 0; (i < half); (i++))
    {
      let li = (this.left + i);
      let ri = (right - i);
      let tx = this.x[li];
      let ty = y[li];
      (this.x[li] = this.x[ri]);
      (y[li] = y[ri]);
      (this.x[ri] = tx);
      (y[ri] = ty);
    }
  }

  intersectWithConvex(convex) {
    let tx = new Int32Array(this.size());
    let ty = new Int32Array(tx.length);
    let cx1 = convex.x[convex.right];
    let cy1 = convex.y[convex.right];
    for (let ci = convex.left; (ci <= convex.right); (ci++))
    {
      if ((this.size() < 3))
      {
        return;
      }
      let tRight = this.right;
      let tLeft = this.left;
      let tmpX = this.x;
      let tmpY = y;
      (this.x = tx);
      (this.y = ty);
      (this.left = 0);
      (this.right = (-1));
      (tx = tmpX);
      (ty = tmpY);
      let cx2 = convex.x[ci];
      let cy2 = convex.y[ci];
      let tx1 = tx[tRight];
      let ty1 = ty[tRight];
      for (let ti = tLeft; (ti <= tRight); (ti++))
      {
        let tx2 = tx[ti];
        let ty2 = ty[ti];
        let p1 = (((cx2 - cx1) * (ty1 - cy1)) - ((cy2 - cy1) * (tx1 - cx1)));
        let p2 = (((cx2 - cx1) * (ty2 - cy1)) - ((cy2 - cy1) * (tx2 - cx1)));
        if (((p1 < 0) && (p2 < 0)))
        {
          this.pushRight(tx2, ty2);
        }
        else
        if (((p1 >= 0) != (p2 >= 0)))
        {
          let nota = ((cx1 * cy2) - (cy1 * cx2));
          let clue = ((tx1 * ty2) - (ty1 * tx2));
          let div = (((cx1 - cx2) * (ty1 - ty2)) - ((cy1 - cy2) * (tx1 - tx2)));
          this.pushRight((((Math.trunc(((nota * (tx1 - tx2)) - ((cx1 - cx2) * clue)) / div))) | 0), (((Math.trunc(((nota * (ty1 - ty2)) - ((cy1 - cy2) * clue)) / div))) | 0));
          if ((p1 >= 0))
          {
            this.pushRight(tx2, ty2);
          }
        }
        (tx1 = tx2);
        (ty1 = ty2);
      }
      (cx1 = cx2);
      (cy1 = cy2);
    }
  }

  getBounds() {
    let minX = Integer.MAX_VALUE;
    let minY = Integer.MAX_VALUE;
    let maxX = Integer.MIN_VALUE;
    let maxY = Integer.MIN_VALUE;
    for (let i = this.left; (i <= right); (i++))
    {
      let xs = this.x[i];
      let ys = y[i];
      if ((xs < minX))
      {
        (minX = xs);
      }
      if ((xs > maxX))
      {
        (maxX = xs);
      }
      if ((ys < minY))
      {
        (minY = ys);
      }
      if ((ys > maxY))
      {
        (maxY = ys);
      }
    }
    return new Rectangle(minX, minY, (maxX - minX), (maxY - minY));
  }

  getBounds2D() {
    let b = this.getBounds();
    return new Rectangle2D.Float(b.x, b.y, b.width, b.height);
  }

  contains(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.contains$2(...__args);
    }
    if (__args.length === 1) {
      return this.contains$1(...__args);
      return this.contains$1(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.contains$4(...__args);
    }
  }

  contains$2(cx, cy) {
    if ((this.size() < 3))
    {
      return false;
    }
    return ((this.crossings(cx, cy, false) & 1) != 0);
  }

  contains$1(p) {
    return this.contains(p.getX(), p.getY());
  }

  contains$4(x, y, w, h) {
    if ((!this.getBounds().contains(x, y, w, h)))
    {
      return false;
    }
    return (!this.intersects(x, y, w, h));
  }

  contains$1(r) {
    return this.contains(r.getX(), r.getY(), r.getWidth(), r.getHeight());
  }

  crossings(cx, cy, swap) {
    let collisions = 0;
    let x = this.x;
    let y = this.y;
    if (swap)
    {
      (y = this.x);
      (x = this.y);
    }
    for (let x0 = x[right], y0 = y[right], x1 = undefined, y1 = undefined, i = left; (i <= right); (i++), (x0 = x1), (y0 = y1))
    {
      (x1 = x[i]);
      (y1 = y[i]);
      if ((y0 == y1))
      {
        continue;
      }
      let dy0 = y0;
      let dy1 = y1;
      if (((cy <= dy0) == (cy <= dy1)))
      {
        continue;
      }
      let dx0 = x0;
      let dx1 = x1;
      let left = (cx < dx0);
      if ((left == (cx < dx1)))
      {
        if ((!left))
        {
          (collisions++);
        }
        continue;
      }
      if ((((((dx1 - dx0) * (cy - dy0)) - ((cx - dx0) * (dy1 - dy0))) > 0) == (dy0 > dy1)))
      {
        (collisions++);
      }
    }
    return collisions;
  }

  intersects(...__args) {
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.intersects$4(...__args);
    }
    if (__args.length === 1) {
      return this.intersects$1(...__args);
    }
  }

  intersects$4(x0, y0, w, h) {
    let x1 = (x0 + w);
    let y1 = (y0 + h);
    return ((((this.crossings(x0, y0, false) != this.crossings(x1, y0, false)) || (this.crossings(x0, y1, false) != this.crossings(x1, y1, false))) || (this.crossings(x0, y0, true) != this.crossings(x0, y1, true))) || (this.crossings(x1, y0, true) != this.crossings(x1, y1, true)));
  }

  intersects$1(r) {
    return this.intersects(r.getX(), r.getY(), r.getWidth(), r.getHeight());
  }

  getPathIterator(...__args) {
    if (__args.length === 1) {
      return this.getPathIterator$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[1] === 'number') return this.getPathIterator$2(...__args);
    }
  }

  getPathIterator$1(at) {
    if ((at == null))
    {
      return new SimpleIterator();
    }
    return new TransformIterator(at);
  }

  getPathIterator$2(at, flatness) {
    return this.getPathIterator(at);
  }

}


export class SimpleIterator {
  i = (-1);

  static __clinitDone = false;
  static __clinit() {
    if (SimpleIterator.__clinitDone) return;
    SimpleIterator.__clinitDone = true;
  }

  getWindingRule() {
    return WIND_EVEN_ODD;
  }

  isDone() {
    return ((size() == 0) || (this.i > right));
  }

  next() {
    if ((this.i == (-1)))
    {
      (this.i = left);
    }
    else
    {
      (this.i++);
    }
  }

  currentSegment(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
    }
  }

  currentSegment$1(coords) {
    if ((this.i == (-1)))
    {
      (coords[0] = x[right]);
      (coords[1] = y[right]);
      return SEG_MOVETO;
    }
    (coords[0] = x[this.i]);
    (coords[1] = y[this.i]);
    return SEG_LINETO;
  }

  currentSegment$1(coords) {
    if ((this.i == (-1)))
    {
      (coords[0] = x[right]);
      (coords[1] = y[right]);
      return SEG_MOVETO;
    }
    (coords[0] = x[this.i]);
    (coords[1] = y[this.i]);
    return SEG_LINETO;
  }

}


export class TransformIterator extends SimpleIterator {
  transform;

  static __ctorParams = {
    1: [{ type: "AffineTransform" }],
  };

  constructor(transform) {
    super(...arguments);
    (this.transform = transform);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TransformIterator.__clinitDone) return;
    TransformIterator.__clinitDone = true;
  }

  currentSegment(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
    }
  }

  currentSegment$1(coords) {
    let v = super.currentSegment(coords);
    this.transform.transform(coords, 0, coords, 0, 2);
    return v;
  }

  currentSegment$1(coords) {
    let v = super.currentSegment(coords);
    this.transform.transform(coords, 0, coords, 0, 2);
    return v;
  }

}

