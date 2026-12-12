import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../../tools/runtime/java/lang/System.js';

export class Layout {
  tag;
  layout = 0;

  static __fieldAnns = {
    tag: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
    1: [{ type: "Layout" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor2(...__args);
    }
  }

  __ctor0(tag) {
    (this.tag = tag);
    (this.layout = new Int32Array(0));
  }

  __ctor1(tag, layout) {
    (this.tag = tag);
    (this.layout = layout);
  }

  __ctor2(other) {
    (this.tag = other.tag);
    (this.layout = other.layout.clone());
  }

  static __clinitDone = false;
  static __clinit() {
    if (Layout.__clinitDone) return;
    Layout.__clinitDone = true;
  }

  getLayout() {
    return this.layout.clone();
  }

  getItemAtPos(pos) {
    if (((pos < 0) || (pos >= this.layout.length)))
    {
      return (-1);
    }
    return this.layout[pos];
  }

  setItemAtPos(itemId, pos) {
    if ((pos < 0))
    {
      return;
    }
    if ((this.layout == null))
    {
      (this.layout = new Int32Array((pos + 1)));
      Arrays.fill(this.layout, (-1));
    }
    else
    if ((pos >= this.layout.length))
    {
      let n = Arrays.copyOf(this.layout, (pos + 1));
      Arrays.fill(n, this.layout.length, n.length, (-1));
      (this.layout = n);
    }
    (this.layout[pos] = itemId);
  }

  addItem(itemId) {
    this.addItemAfter(itemId, 0);
  }

  addItemAfter(itemId, pos) {
    let i;
    for ((i = pos); (i < this.layout.length); (i++))
    {
      if ((this.layout[i] == (-1)))
      {
        (this.layout[i] = itemId);
        return;
      }
    }
    this.resize(Math.max((pos + 1), (this.layout.length + 1)));
    (this.layout[i] = itemId);
  }

  removeItem(itemId) {
    for (let i = 0; (i < this.layout.length); (i++))
    {
      if ((this.layout[i] == itemId))
      {
        (this.layout[i] = (-1));
      }
    }
  }

  removeItemAtPos(pos) {
    if (((pos < 0) || (pos >= this.layout.length)))
    {
      return;
    }
    (this.layout[pos] = (-1));
  }

  swap(sidx, tidx) {
    let sid = this.layout[sidx];
    (this.layout[sidx] = this.layout[tidx]);
    (this.layout[tidx] = sid);
  }

  insert(sidx, tidx) {
    let sid = this.layout[sidx];
    if ((sidx < tidx))
    {
      let i = tidx;
      while (((i > sidx) && (this.layout[i] > (-1))))
      {
        (i--);
      }
      (this.layout[sidx] = (-1));
      System.arraycopy(this.layout, (i + 1), this.layout, i, (tidx - i));
      (this.layout[tidx] = sid);
    }
    else
    if ((sidx > tidx))
    {
      let i = tidx;
      while (((i < sidx) && (this.layout[i] > (-1))))
      {
        (i++);
      }
      (this.layout[sidx] = (-1));
      System.arraycopy(this.layout, tidx, this.layout, (tidx + 1), (i - tidx));
      (this.layout[tidx] = sid);
    }
  }

  count(itemId) {
    let c = 0;
    for (const value_ of this.layout)
    {
      if ((value_ == itemId))
      {
        (c++);
      }
    }
    return c;
  }

  size() {
    return this.layout.length;
  }

  resize(size) {
    let n = Arrays.copyOf(this.layout, size);
    if ((size > this.layout.length))
    {
      Arrays.fill(n, this.layout.length, size, (-1));
    }
    (this.layout = n);
  }

  lastItemIndex() {
    for (let i = (this.layout.length - 1); (i >= 0); (i--))
    {
      if ((this.layout[i] != (-1)))
      {
        return i;
      }
    }
    return (-1);
  }

}

