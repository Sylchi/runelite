import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Shapes } from './Shapes.js';
import { SimplePolygon } from './SimplePolygon.js';
import { ArrayList } from '../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class RectangleUnion {
  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
  }

  static __clinitDone = false;
  static __clinit() {
    if (RectangleUnion.__clinitDone) return;
    RectangleUnion.__clinitDone = true;
  }

  static union(lefts) {
    RectangleUnion.__clinit();
    if ((lefts.size() == 0))
    {
      return null;
    }
    let trace = RectangleUnion.log.isTraceEnabled();
    lefts.sort(Comparator.comparingInt(__mref(Rectangle, "getX1")));
    let rights = new ArrayList(lefts);
    rights.sort(Comparator.comparingInt(__mref(Rectangle, "getX2")));
    let segments = new Segments();
    let out = new Shapes(new ArrayList());
    let cs = new ChangingState(out);
    for (let l = 0, r = 0; ; )
    {
      let lr = null;
      let rr = null;
      if ((l < lefts.size()))
      {
        (lr = lefts.get_(l));
      }
      if ((r < rights.size()))
      {
        (rr = rights.get_(r));
      }
      if (((lr == null) && (rr == null)))
      {
        break;
      }
      let rect;
      let remove = ((lr == null) || ((rr != null) && (rr.x2 < lr.x1)));
      if (remove)
      {
        (cs.delta = (-1));
        (cs.x = rr.x2);
        (r++);
        (rect = rr);
      }
      else
      {
        (cs.delta = 1);
        (cs.x = lr.x1);
        (l++);
        (rect = lr);
      }
      if (trace)
      {
        RectangleUnion.log.trace("{}{}", (remove ? "-" : "+"), rect);
      }
      let y1 = rect.y1;
      let y2 = rect.y2;
      let n = segments.findLE(y1);
      if ((n == null))
      {
        (n = segments.insertAfter(null, y1));
      }
      if ((n.y != y1))
      {
        (n = segments.insertAfter(n, y1));
        (n.value_ = n.previous.value_);
      }
      for (; ; )
      {
        if (((n.next == null) || (n.next.y > y2)))
        {
          segments.insertAfter(n, y2);
        }
        cs.touch(n);
        (n = n.next);
        if ((n.y == y2))
        {
          cs.finish(n);
          if (trace)
          {
            for (let s = segments.first; (s != null); (s = s.next))
            {
              let chunk = "";
              if ((s.chunk != null))
              {
                (chunk = (((s.left ? ">" : "[") + System.identityHashCode(s.chunk)) + (s.left ? "]" : "<")));
              }
              RectangleUnion.log.trace("{} = {} {}", s.y, s.value_, chunk);
            }
            RectangleUnion.log.trace("");
          }
          break;
        }
      }
    }
    segments.allZero();
    return out;
  }

}


export class Rectangle {
  x1 = 0;
  x1 = 0;
  x1 = 0;
  x1 = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Rectangle.__clinitDone) return;
    Rectangle.__clinitDone = true;
  }

}


export class ChangingState {
  out;
  x = 0;
  delta = 0;
  first;

  static __clinitDone = false;
  static __clinit() {
    if (ChangingState.__clinitDone) return;
    ChangingState.__clinitDone = true;
  }

  touch(s) {
    let oldValue = s.value_;
    (s.value_ += this.delta);
    if (((oldValue <= 0) ^ (s.value_ <= 0)))
    {
      if ((this.first == null))
      {
        (this.first = s);
      }
    }
    else
    {
      this.finish(s);
    }
  }

  finish(s) {
    if ((this.first == null))
    {
      return;
    }
    if (((this.first.chunk != null) && (s.chunk != null)))
    {
      this.push(this.first);
      this.push(s);
      if ((this.first.chunk == s.chunk))
      {
        let c = this.first.chunk;
        (this.first.chunk = null);
        (s.chunk = null);
        (c.left = null);
        (c.right = null);
        this.out.getShapes().add(c);
      }
      else
      {
        let leftChunk;
        let rightChunk;
        if ((!s.left))
        {
          (leftChunk = s.chunk);
          (rightChunk = this.first.chunk);
        }
        else
        {
          (leftChunk = this.first.chunk);
          (rightChunk = s.chunk);
        }
        log.trace("Joining {} onto {}", System.identityHashCode(rightChunk), System.identityHashCode(leftChunk));
        if ((this.first.left == s.left))
        {
          log.trace("reverse");
          if (this.first.left)
          {
            leftChunk.reverse();
          }
          else
          {
            rightChunk.reverse();
          }
        }
        log.trace("{} {}", this.first.y, s.y);
        rightChunk.appendTo(leftChunk);
        (this.first.chunk = null);
        (s.chunk = null);
        (leftChunk.right.chunk = null);
        (rightChunk.left.chunk = null);
        (leftChunk.right = rightChunk.right);
        (leftChunk.left.chunk = leftChunk);
        (leftChunk.right.chunk = leftChunk);
      }
    }
    else
    if (((this.first.chunk == null) && (s.chunk == null)))
    {
      (this.first.chunk = new Chunk());
      (this.first.chunk.right = this.first);
      (this.first.left = false);
      (s.chunk = this.first.chunk);
      (this.first.chunk.left = s);
      (s.left = true);
      this.push(this.first);
      this.push(s);
    }
    else
    if ((this.first.chunk == null))
    {
      this.push(s);
      this.move(this.first, s);
      this.push(this.first);
    }
    else
    {
      this.push(this.first);
      this.move(s, this.first);
      this.push(s);
    }
    (this.first = null);
  }

  move(dst, src) {
    (dst.chunk = src.chunk);
    (dst.left = src.left);
    (src.chunk = null);
    if (dst.left)
    {
      (dst.chunk.left == src);
      (dst.chunk.left = dst);
    }
    else
    {
      (dst.chunk.right == src);
      (dst.chunk.right = dst);
    }
  }

  push(s) {
    if (s.left)
    {
      s.chunk.pushLeft(this.x, s.y);
      (s.chunk.left == s);
    }
    else
    {
      s.chunk.pushRight(this.x, s.y);
      (s.chunk.right == s);
    }
  }

}


export class Segment {
  next;
  next;
  chunk;
  left;
  y = 0;
  value_ = 0;

  static __clinitDone = false;
  static __clinit() {
    if (Segment.__clinitDone) return;
    Segment.__clinitDone = true;
  }

}


export class Segments {
  first;

  static __clinitDone = false;
  static __clinit() {
    if (Segments.__clinitDone) return;
    Segments.__clinitDone = true;
  }

  findLE(y) {
    let s = this.first;
    if (((s == null) || (s.y > y)))
    {
      return null;
    }
    for (; ; )
    {
      if ((s.y == y))
      {
        return s;
      }
      let n = s.next;
      if (((n == null) || (n.y > y)))
      {
        return s;
      }
      (s = n);
    }
  }

  insertAfter(before, y) {
    let n = new Segment();
    (n.y = y);
    if ((before != null))
    {
      if ((before.next != null))
      {
        (n.next = before.next);
        (n.next.previous = n);
      }
      (n.value_ = before.value_);
      (before.next = n);
      (n.previous = before);
    }
    else
    {
      if ((this.first != null))
      {
        (n.next = this.first);
        (this.first.previous = n);
      }
      (this.first = n);
    }
    return n;
  }

  allZero() {
    for (let s = this.first; (s != null); (s = s.next))
    {
      if (((s.value_ != 0) || (s.chunk != null)))
      {
        return false;
      }
    }
    return true;
  }

}


export class Chunk extends SimplePolygon {
  left;
  left;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (Chunk.__clinitDone) return;
    Chunk.__clinitDone = true;
  }

  reverse() {
    super.reverse();
    (right.left == false);
    (this.left.left == true);
    let tr = this.left;
    (this.left = right);
    (right = tr);
    (right.left = false);
    (this.left.left = true);
  }

}

