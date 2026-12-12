import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Rectangle } from '../../../../../tools/runtime/java/awt/Rectangle.js';
import { Arrays } from '../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { Double } from '../../../../../tools/runtime/java/lang/Double.js';
import { Integer } from '../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class Shapes {
  shapes;

  static __fieldAnns = {
    shapes: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    1: [{ type: "T" }],
  };

  __chain1(a0) {
    this.shapes = a0;
    if (typeof a0 === 'function') a0.test = a0;
  }

  constructor(shape) {
    this.__ctor0(Arrays.asList(shape));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Shapes.__clinitDone) return;
    Shapes.__clinitDone = true;
  }

  getBounds() {
    let minX = Integer.MAX_VALUE;
    let minY = Integer.MAX_VALUE;
    let maxX = Integer.MIN_VALUE;
    let maxY = Integer.MIN_VALUE;
    for (const shape of this.shapes)
    {
      let bounds = shape.getBounds();
      (minX = Math.min(bounds.x, minX));
      (minY = Math.min(bounds.y, minY));
      (maxX = Math.max((bounds.x + bounds.width), maxX));
      (maxY = Math.max((bounds.y + bounds.height), maxY));
    }
    return new Rectangle(minX, minY, (maxX - minX), (maxY - minY));
  }

  getBounds2D() {
    let minX = Double.MAX_VALUE;
    let minY = Double.MAX_VALUE;
    let maxX = Double.MIN_VALUE;
    let maxY = Double.MIN_VALUE;
    for (const shape of this.shapes)
    {
      let bounds = shape.getBounds2D();
      (minX = Math.min(bounds.getX(), minX));
      (minY = Math.min(bounds.getY(), minY));
      (maxX = Math.max(bounds.getMaxX(), maxX));
      (maxY = Math.max(bounds.getMaxY(), maxY));
    }
    return new Rectangle2D.Double(minX, minY, (maxX - minX), (maxY - minY));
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

  contains$2(x, y) {
    return this.shapes.stream().anyMatch((s) => s.contains(x, y));
  }

  contains$1(p) {
    return this.shapes.stream().anyMatch((s) => s.contains(p));
  }

  contains$4(x, y, w, h) {
    return this.shapes.stream().anyMatch((s) => s.contains(x, y, w, h));
  }

  contains$1(r) {
    return this.shapes.stream().anyMatch((s) => s.contains(r));
  }

  intersects(...__args) {
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') return this.intersects$4(...__args);
    }
    if (__args.length === 1) {
      return this.intersects$1(...__args);
    }
  }

  intersects$4(x, y, w, h) {
    return this.shapes.stream().anyMatch((s) => s.intersects(x, y, w, h));
  }

  intersects$1(r) {
    return this.shapes.stream().anyMatch((s) => s.intersects(r));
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
    return new ShapeIterator(this.shapes.stream().map((s) => s.getPathIterator(at)).iterator());
  }

  getPathIterator$2(at, flatness) {
    return new ShapeIterator(this.shapes.stream().map((s) => s.getPathIterator(at, flatness)).iterator());
  }

}


export class ShapeIterator {
  iter;
  current = null;
  windingRule = 0;

  static __ctorParams = {
    1: [{ type: "Iterator" }],
  };

  constructor(iter) {
    (this.iter = iter);
    if (iter.hasNext())
    {
      (this.current = iter.next());
      (this.windingRule = this.current.getWindingRule());
      this.checkDone();
    }
    else
    {
      (this.windingRule = 0);
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (ShapeIterator.__clinitDone) return;
    ShapeIterator.__clinitDone = true;
  }

  getWindingRule() {
    return this.windingRule;
  }

  isDone() {
    return (this.current == null);
  }

  next() {
    this.current.next();
    this.checkDone();
  }

  checkDone() {
    for (; ((this.current != null) && this.current.isDone()); )
    {
      if (this.iter.hasNext())
      {
        (this.current = this.iter.next());
        (this.windingRule == this.current.getWindingRule());
      }
      else
      {
        (this.current = null);
      }
    }
  }

  currentSegment(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
      if (typeof __args[0] === 'number') return this.currentSegment$1(...__args);
    }
  }

  currentSegment$1(coords) {
    return this.current.currentSegment(coords);
  }

  currentSegment$1(coords) {
    return this.current.currentSegment(coords);
  }

}

