import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { PluginPanel } from './PluginPanel.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../tools/runtime/java/lang/System.js';

export class MultiplexingPluginPanel extends PluginPanel {
  layout;
  active = false;
  current;

  static __ctorParams = {
    1: [{ type: "PluginPanel", ctor: () => PluginPanel }],
  };

  constructor(root) {
    super(false);
    (this.layout = new CardLayout());
    setLayout(this.layout);
    this.pushState(root);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MultiplexingPluginPanel.__clinitDone) return;
    MultiplexingPluginPanel.__clinitDone = true;
  }

  destroy() {
    for (let i = (getComponentCount() - 1); (i > 0); (i--))
    {
      this.onRemove(getComponent(i));
      remove(i);
    }
  }

  pushState(subpanel) {
    let index = (-1);
    for (let i = (getComponentCount() - 1); (i >= 0); (i--))
    {
      if ((getComponent(i) == subpanel))
      {
        (index = i);
        break;
      }
    }
    if (this.active)
    {
      this.current.onDeactivate();
      subpanel.onActivate();
    }
    (this.current = subpanel);
    let name = (System.identityHashCode(subpanel) + "");
    if ((index != (-1)))
    {
      for (let i = (getComponentCount() - 1); (i > index); (i--))
      {
        this.popState();
      }
    }
    else
    {
      add(subpanel, name);
      this.onAdd(subpanel);
    }
    this.layout.show(this, name);
    revalidate();
  }

  popState() {
    let count = getComponentCount();
    if ((count <= 1))
    {
      false;
      return;
    }
    let subpanel = getComponent((count - 2));
    if (this.active)
    {
      this.current.onDeactivate();
      subpanel.onActivate();
      (this.current = subpanel);
    }
    this.layout.show(this, (System.identityHashCode(subpanel) + ""));
    this.onRemove(getComponent((count - 1)));
    remove((count - 1));
    revalidate();
  }

  onAdd(p) {
  }

  onRemove(p) {
  }

  onActivate() {
    (this.active = true);
    this.current.onActivate();
  }

  onDeactivate() {
    (this.active = false);
    this.current.onDeactivate();
  }

}

