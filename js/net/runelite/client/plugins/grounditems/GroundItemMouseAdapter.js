import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { MouseAdapter } from '../../input/MouseAdapter.js';
import { GroundItemsPlugin } from './GroundItemsPlugin.js';

export class GroundItemMouseAdapter extends MouseAdapter {
  plugin;

  static __fieldAnns = {
    plugin: { type: "GroundItemsPlugin", anns: ["Inject"], ctor: () => GroundItemsPlugin },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemMouseAdapter.__clinitDone) return;
    GroundItemMouseAdapter.__clinitDone = true;
  }

  mousePressed(e) {
    let mousePos = e.getPoint();
    if (this.plugin.isHotKeyPressed())
    {
      if (SwingUtilities.isLeftMouseButton(e))
      {
        if (((this.plugin.getHiddenBoxBounds() != null) && this.plugin.getHiddenBoxBounds().getKey().contains(mousePos)))
        {
          this.plugin.updateList(this.plugin.getHiddenBoxBounds().getValue().getName(), true);
          e.consume();
          return e;
        }
        if (((this.plugin.getHighlightBoxBounds() != null) && this.plugin.getHighlightBoxBounds().getKey().contains(mousePos)))
        {
          this.plugin.updateList(this.plugin.getHighlightBoxBounds().getValue().getName(), false);
          e.consume();
          return e;
        }
        if (((this.plugin.getTextBoxBounds() != null) && this.plugin.getTextBoxBounds().getKey().contains(mousePos)))
        {
          this.plugin.updateList(this.plugin.getTextBoxBounds().getValue().getName(), false);
          e.consume();
          return e;
        }
      }
      else
      if (SwingUtilities.isRightMouseButton(e))
      {
        if (((this.plugin.getTextBoxBounds() != null) && this.plugin.getTextBoxBounds().getKey().contains(mousePos)))
        {
          this.plugin.updateList(this.plugin.getTextBoxBounds().getValue().getName(), true);
          e.consume();
          return e;
        }
      }
    }
    return e;
  }

}

