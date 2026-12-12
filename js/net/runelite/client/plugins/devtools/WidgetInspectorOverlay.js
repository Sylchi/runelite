import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WidgetInspector } from './WidgetInspector.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';

export class WidgetInspectorOverlay extends Overlay {
  client;
  inspector;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "WidgetInspector", ctor: () => WidgetInspector }],
  };

  constructor(client, inspector) {
    super(...arguments);
    (this.client = client);
    (this.inspector = inspector);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGHEST);
    drawAfterInterface(InterfaceID.TOPLEVEL_DISPLAY);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetInspectorOverlay.__clinitDone) return;
    WidgetInspectorOverlay.__clinitDone = true;
  }

  render(g) {
    {
      let w = this.inspector.getSelectedWidget();
      if ((w != null))
      {
        this.renderWidget(g, w, WidgetInspector.SELECTED_WIDGET_COLOR);
      }
    }
    if (this.inspector.isPickerSelected())
    {
      let menuOpen = this.client.isMenuOpen();
      let entries = this.client.getMenuEntries();
      for (let i = (menuOpen ? 0 : (entries.length - 1)); (i < entries.length); (i++))
      {
        let e = entries[i];
        let w = this.inspector.getWidgetForMenuOption(e.getType(), e.getParam0(), e.getParam1());
        if ((w == null))
        {
          continue;
        }
        let color = this.inspector.colorForWidget(i, entries.length);
        this.renderWidget(g, w, color);
      }
    }
    return null;
  }

  renderWidget(g, w, color) {
    g.setColor(color);
    g.draw(w.getBounds());
  }

}

