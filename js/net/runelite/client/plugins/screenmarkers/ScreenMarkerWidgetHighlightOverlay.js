import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ScreenMarkerPlugin } from './ScreenMarkerPlugin.js';

export class ScreenMarkerWidgetHighlightOverlay extends Overlay {
  plugin;
  client;

  static __ctorParams = {
    2: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }, { type: "Client" }],
  };

  constructor(plugin, client) {
    super(...arguments);
    (this.plugin = plugin);
    (this.client = client);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGH);
    setMovable(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerWidgetHighlightOverlay.__clinitDone) return;
    ScreenMarkerWidgetHighlightOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.plugin.isCreatingScreenMarker()) || this.plugin.isDrawingScreenMarker()))
    {
      return null;
    }
    let menuEntries = this.client.getMenuEntries();
    if ((this.client.isMenuOpen() || (menuEntries.length == 0)))
    {
      this.plugin.setSelectedWidgetBounds(null);
      return null;
    }
    let menuEntry = menuEntries[(menuEntries.length - 1)];
    let childIdx = menuEntry.getParam0();
    let widgetId = menuEntry.getParam1();
    let widget = this.client.getWidget(widgetId);
    if ((widget == null))
    {
      this.plugin.setSelectedWidgetBounds(null);
      return null;
    }
    let bounds = null;
    if ((childIdx > (-1)))
    {
      let child = widget.getChild(childIdx);
      if ((child != null))
      {
        (bounds = child.getBounds());
      }
    }
    else
    {
      (bounds = widget.getBounds());
    }
    if ((bounds == null))
    {
      this.plugin.setSelectedWidgetBounds(null);
      return null;
    }
    ScreenMarkerWidgetHighlightOverlay.drawHighlight(graphics, bounds);
    this.plugin.setSelectedWidgetBounds(bounds);
    return null;
  }

  static drawHighlight(graphics, bounds) {
    ScreenMarkerWidgetHighlightOverlay.__clinit();
    graphics.setColor(Color.GREEN);
    graphics.draw(bounds);
  }

}

