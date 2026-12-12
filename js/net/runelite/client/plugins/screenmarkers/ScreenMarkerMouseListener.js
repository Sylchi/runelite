import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { MouseAdapter } from '../../input/MouseAdapter.js';
import { ScreenMarkerPlugin } from './ScreenMarkerPlugin.js';

export class ScreenMarkerMouseListener extends MouseAdapter {
  plugin;

  static __ctorParams = {
    1: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerMouseListener.__clinitDone) return;
    ScreenMarkerMouseListener.__clinitDone = true;
  }

  mouseClicked(event) {
    if (SwingUtilities.isMiddleMouseButton(event))
    {
      return event;
    }
    event.consume();
    return event;
  }

  mousePressed(event) {
    if (SwingUtilities.isMiddleMouseButton(event))
    {
      return event;
    }
    if (SwingUtilities.isLeftMouseButton(event))
    {
      let bounds = this.plugin.getSelectedWidgetBounds();
      if ((bounds != null))
      {
        this.plugin.startCreation(bounds.getLocation(), bounds.getSize());
      }
      else
      {
        this.plugin.startCreation(event.getPoint());
      }
    }
    else
    if (this.plugin.isCreatingScreenMarker())
    {
      this.plugin.finishCreation(true);
    }
    event.consume();
    return event;
  }

  mouseReleased(event) {
    if (SwingUtilities.isMiddleMouseButton(event))
    {
      return event;
    }
    if ((SwingUtilities.isLeftMouseButton(event) && this.plugin.isCreatingScreenMarker()))
    {
      this.plugin.completeSelection();
    }
    event.consume();
    return event;
  }

  mouseDragged(event) {
    if ((!this.plugin.isCreatingScreenMarker()))
    {
      return event;
    }
    if (SwingUtilities.isLeftMouseButton(event))
    {
      this.plugin.resizeMarker(event.getPoint());
    }
    return event;
  }

}

