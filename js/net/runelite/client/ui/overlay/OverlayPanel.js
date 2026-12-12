import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Overlay } from './Overlay.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Plugin } from '../../plugins/Plugin.js';
import { FontManager } from '../FontManager.js';
import { ComponentConstants } from './components/ComponentConstants.js';
import { PanelComponent } from './components/PanelComponent.js';

export class OverlayPanel extends Overlay {
  panelComponent = new PanelComponent();
  clearChildren = true;
  dynamicFont = false;
  preferredColor = null;

  getPanelComponent() {
    return this.panelComponent;
  }

  setPanelComponent(v) {
    this.panelComponent = v;
  }

  isClearChildren() {
    return this.clearChildren;
  }

  setClearChildren(v) {
    this.clearChildren = v;
  }

  isDynamicFont() {
    return this.dynamicFont;
  }

  setDynamicFont(v) {
    this.dynamicFont = v;
  }

  getPreferredColor() {
    return this.preferredColor;
  }

  setPreferredColor(v) {
    this.preferredColor = v;
  }

  static __ctorParams = {
    0: [],
    1: [{ type: "Plugin", ctor: () => Plugin }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      super(...__args);
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Plugin) {
      super(plugin);
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done) super(...__args);
  }

  __ctor0() {
    setResizable(true);
  }

  __ctor1(plugin) {
    setResizable(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverlayPanel.__clinitDone) return;
    OverlayPanel.__clinitDone = true;
  }

  render(graphics) {
    let oldSize = this.panelComponent.getPreferredSize();
    if ((getPreferredSize() != null))
    {
      this.panelComponent.setPreferredSize(getPreferredSize());
      if (this.dynamicFont)
      {
        if ((getPreferredSize().width >= (ComponentConstants.STANDARD_WIDTH * 1.3)))
        {
          graphics.setFont(FontManager.getRunescapeBoldFont());
        }
        else
        if ((getPreferredSize().width <= (ComponentConstants.STANDARD_WIDTH * 0.8)))
        {
          graphics.setFont(FontManager.getRunescapeSmallFont());
        }
      }
    }
    let oldBackgroundColor = this.panelComponent.getBackgroundColor();
    if (((getPreferredColor() != null) && __eq(ComponentConstants.STANDARD_BACKGROUND_COLOR, oldBackgroundColor)))
    {
      this.panelComponent.setBackgroundColor(getPreferredColor());
    }
    let dimension;
    try {
      (dimension = this.panelComponent.render(graphics));
    }
    finally
    {
      if (this.clearChildren)
      {
        this.panelComponent.getChildren().clear();
      }
    }
    this.panelComponent.setPreferredSize(oldSize);
    this.panelComponent.setBackgroundColor(oldBackgroundColor);
    return dimension;
  }

}

