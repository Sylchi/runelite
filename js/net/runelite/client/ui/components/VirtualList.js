import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Component } from '../../../../../../tools/runtime/java/awt/Component.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Short } from '../../../../../../tools/runtime/java/lang/Short.js';

export class VirtualList extends JPanel {
  model = new ArrayList();
  recycledVI = new ArrayDeque();
  visible = new IdentityHashMap();
  keepUnused = 1;
  viewport;
  changeListener = (ev) => this.updateViewport();

  static __fieldAnns = {
    model: { type: "List", anns: ["Getter"], ctor: () => List },
    keepUnused: { type: "int", anns: ["Setter"] },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    setLayout(null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (VirtualList.__clinitDone) return;
    VirtualList.__clinitDone = true;
  }

  getIndexNearPosition(y) {
  }

  getItemPosition(index) {
  }

  createView(recycle, model) {
  }

  setModel(model) {
    if ((model == null))
    {
      this.visible.clear();
      removeAll();
      (model = new ArrayList());
    }
    (this.model = model);
    revalidate();
    this.updateViewport();
  }

  getPreferredSize() {
    if (isPreferredSizeSet())
    {
      return super.getPreferredSize();
    }
    for (let i = (this.model.size() - 1); (i >= 0); (i--))
    {
      let bounds = this.getItemPosition(i);
      if ((bounds != null))
      {
        return new Dimension(Short.MAX_VALUE, (bounds.y + bounds.height));
      }
    }
    return new Dimension();
  }

  getMaximumSize() {
    if (isMaximumSizeSet())
    {
      return super.getMaximumSize();
    }
    return new Dimension(Short.MAX_VALUE, 16777216);
  }

  addNotify() {
    super.addNotify();
    for (let c = getParent(); (c != null); (c = c.getParent()))
    {
      if ((c instanceof JViewport))
      {
        (this.viewport = c);
        this.viewport.addChangeListener(this.changeListener);
        this.updateViewport();
        return;
      }
    }
    (this.viewport = null);
  }

  removeNotify() {
    super.removeNotify();
    if ((this.viewport != null))
    {
      this.viewport.removeChangeListener(this.changeListener);
      (this.viewport = null);
    }
  }

  doLayout() {
    this.updateViewport();
  }

  updateViewport() {
    let visIndex = (-1);
    let visRect = getVisibleRect();
    for (let it = this.visible.values().iterator(); it.hasNext(); )
    {
      let visItem = it.next();
      let idx = visItem.getIndex();
      if (((visItem.view != null) && (idx != (-1))))
      {
        let pos = this.getItemPosition(idx);
        if (((pos != null) && visRect.intersects(pos)))
        {
          (visIndex = idx);
          visItem.view.setBounds(pos);
          continue;
        }
      }
      it.remove();
      (visItem.item = null);
      if ((visItem.view != null))
      {
        this.recycledVI.offerLast(visItem);
      }
    }
    if ((visIndex == (-1)))
    {
      (visIndex = this.getIndexNearPosition(visRect.y));
    }
    (visIndex = Math.max(0, Math.min((this.model.size() - 1), visIndex)));
    for (let i = visIndex; (((i >= 0) && (i < this.model.size())) && this.addItem(visRect, i)); )
    {
      (i--);
    }
    for (let i = (visIndex + 1); ((i < this.model.size()) && this.addItem(visRect, i)); )
    {
      (i++);
    }
    for (const vi of this.recycledVI)
    {
      if ((vi.view.getParent() == this))
      {
        remove(vi.view);
      }
    }
    while ((this.recycledVI.size() > this.keepUnused))
    {
      this.recycledVI.removeLast();
    }
    repaint();
  }

  addItem(visRect, idx) {
    let bounds = this.getItemPosition(idx);
    if ((bounds == null))
    {
      return true;
    }
    if ((!visRect.intersects(bounds)))
    {
      return false;
    }
    let item = this.model.get_(idx);
    if (this.visible.containsKey(item))
    {
      return true;
    }
    let vi = this.recycledVI.pollLast();
    if ((vi == null))
    {
      (vi = new ViewItem());
    }
    (vi.item = item);
    (vi.index = idx);
    let oldView = vi.view;
    (vi.view = this.createView(vi.view, item));
    vi.view.setBounds(bounds);
    this.visible.put(item, vi);
    if (((vi.view != oldView) && (oldView != null)))
    {
      remove(oldView);
    }
    if ((vi.view.getParent() != this))
    {
      add(vi.view);
    }
    vi.view.validate();
    return true;
  }

}


export class ViewItem {
  item;
  index = 0;
  view;

  static __clinitDone = false;
  static __clinit() {
    if (ViewItem.__clinitDone) return;
    ViewItem.__clinitDone = true;
  }

  getIndex() {
    if ((((this.index >= 0) && (this.index < model.size())) && (model.get_(this.index) == this.item)))
    {
      return this.index;
    }
    for (let i = 0; (i < model.size()); (i++))
    {
      if ((model.get_(i) == this.item))
      {
        return (this.index = i);
      }
    }
    return (-1);
  }

}

