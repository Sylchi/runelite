import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Component } from '../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../tools/runtime/java/awt/GridLayout.js';

export class DynamicGridLayout extends GridLayout {
  static __ctorParams = {
    0: [],
    2: [{ type: "int" }, { type: "int" }],
    4: [{ type: "int" }, { type: "int" }, { type: "int" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number') {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'number') {
      super(rows, cols, hgap, vgap);
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
    this.__ctor2(1, 0, 0, 0);
  }

  __ctor1(rows, cols) {
    this.__ctor2(rows, cols, 0, 0);
  }

  __ctor2(rows, cols, hgap, vgap) {
  }

  static __clinitDone = false;
  static __clinit() {
    if (DynamicGridLayout.__clinitDone) return;
    DynamicGridLayout.__clinitDone = true;
  }

  preferredLayoutSize(parent) {
    {
      return this.calculateSize(parent, __mref(Component, "getPreferredSize"));
    }
  }

  minimumLayoutSize(parent) {
    {
      return this.calculateSize(parent, __mref(Component, "getMinimumSize"));
    }
  }

  layoutContainer(parent) {
    {
      let insets = parent.getInsets();
      let ncomponents = parent.getComponentCount();
      let nrows = getRows();
      let ncols = getColumns();
      if ((ncomponents == 0))
      {
        return;
      }
      if ((nrows > 0))
      {
        (ncols = (Math.trunc(((ncomponents + nrows) - 1) / nrows)));
      }
      else
      {
        (nrows = (Math.trunc(((ncomponents + ncols) - 1) / ncols)));
      }
      let hgap = getHgap();
      let vgap = getVgap();
      let pd = this.preferredLayoutSize(parent);
      let parentInsets = parent.getInsets();
      let wborder = (parentInsets.left + parentInsets.right);
      let hborder = (parentInsets.top + parentInsets.bottom);
      let sw = (((1 * parent.getWidth()) - wborder) / (pd.width - wborder));
      let sh = (((1 * parent.getHeight()) - hborder) / (pd.height - hborder));
      let w = new Int32Array(ncols);
      let h = new Int32Array(nrows);
      for (let i = 0; (i < ncomponents); (i++))
      {
        let r = (Math.trunc(i / ncols));
        let c = (i % ncols);
        let comp = parent.getComponent(i);
        let d = comp.getPreferredSize();
        (d.width = (((sw * d.width)) | 0));
        (d.height = (((sh * d.height)) | 0));
        if ((w[c] < d.width))
        {
          (w[c] = d.width);
        }
        if ((h[r] < d.height))
        {
          (h[r] = d.height);
        }
      }
      for (let c = 0, x = insets.left; (c < ncols); (c++))
      {
        for (let r = 0, y = insets.top; (r < nrows); (r++))
        {
          let i = ((r * ncols) + c);
          if ((i < ncomponents))
          {
            parent.getComponent(i).setBounds(x, y, w[c], h[r]);
          }
          (y += (h[r] + vgap));
        }
        (x += (w[c] + hgap));
      }
    }
  }

  calculateSize(parent, sizer) {
    let ncomponents = parent.getComponentCount();
    let nrows = getRows();
    let ncols = getColumns();
    if ((nrows > 0))
    {
      (ncols = (Math.trunc(((ncomponents + nrows) - 1) / nrows)));
    }
    else
    {
      (nrows = (Math.trunc(((ncomponents + ncols) - 1) / ncols)));
    }
    let w = new Int32Array(ncols);
    let h = new Int32Array(nrows);
    for (let i = 0; (i < ncomponents); (i++))
    {
      let r = (Math.trunc(i / ncols));
      let c = (i % ncols);
      let comp = parent.getComponent(i);
      let d = sizer.apply(comp);
      if ((w[c] < d.width))
      {
        (w[c] = d.width);
      }
      if ((h[r] < d.height))
      {
        (h[r] = d.height);
      }
    }
    let nw = 0;
    for (let j = 0; (j < ncols); (j++))
    {
      (nw += w[j]);
    }
    let nh = 0;
    for (let i = 0; (i < nrows); (i++))
    {
      (nh += h[i]);
    }
    let insets = parent.getInsets();
    return new Dimension((((insets.left + insets.right) + nw) + ((ncols - 1) * getHgap())), (((insets.top + insets.bottom) + nh) + ((nrows - 1) * getVgap())));
  }

}

