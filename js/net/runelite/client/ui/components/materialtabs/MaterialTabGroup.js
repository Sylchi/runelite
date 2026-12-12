import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { JPanel } from '../../../../../../../tools/runtime/javax/swing/JPanel.js';
import { MaterialTab } from './MaterialTab.js';

export class MaterialTabGroup extends JPanel {
  display;
  tabs = new ArrayList();

  static __ctorParams = {
    1: [{ type: "JPanel", ctor: () => JPanel }],
    0: [],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof JPanel) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0(display) {
    (this.display = display);
    if ((display != null))
    {
      this.display.setLayout(new BorderLayout());
    }
    setLayout(new FlowLayout(FlowLayout.CENTER, 8, 0));
    setOpaque(false);
  }

  __ctor1() {
    this.__ctor0(null);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MaterialTabGroup.__clinitDone) return;
    MaterialTabGroup.__clinitDone = true;
  }

  getTab(index) {
    if (((this.tabs == null) || __isEmpty(this.tabs)))
    {
      return null;
    }
    return this.tabs.get_(index);
  }

  addTab(tab) {
    this.tabs.add(tab);
    add(tab, BorderLayout.NORTH);
  }

  select(selectedTab) {
    if (((!this.tabs.contains(selectedTab)) || selectedTab.isSelected()))
    {
      return false;
    }
    if ((!selectedTab.select()))
    {
      return false;
    }
    if ((this.display != null))
    {
      this.display.removeAll();
      this.display.add(selectedTab.getContent());
      this.display.revalidate();
      this.display.repaint();
    }
    for (const tab of this.tabs)
    {
      if ((!__eq(tab, selectedTab)))
      {
        tab.unselect();
      }
    }
    return true;
  }

}

