import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ScreenMarker } from './ScreenMarker.js';
import { ScreenMarkerPlugin } from './ScreenMarkerPlugin.js';

export class ScreenMarkerCreationOverlay extends Overlay {
  plugin;

  static __ctorParams = {
    1: [{ type: "ScreenMarkerPlugin", ctor: () => ScreenMarkerPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGH);
    setMovable(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerCreationOverlay.__clinitDone) return;
    ScreenMarkerCreationOverlay.__clinitDone = true;
  }

  render(graphics) {
    let marker = this.plugin.getCurrentMarker();
    if ((marker == null))
    {
      return null;
    }
    let thickness = marker.getBorderThickness();
    let offset = (Math.trunc(thickness / 2));
    let width = (getBounds().width - thickness);
    let height = (getBounds().height - thickness);
    graphics.setStroke(this.createStripedStroke(thickness));
    graphics.setColor(marker.getColor());
    graphics.drawRect(offset, offset, width, height);
    return getBounds().getSize();
  }

  createStripedStroke(thickness) {
    return new BasicStroke(thickness, BasicStroke.CAP_BUTT, BasicStroke.JOIN_BEVEL, 0, [9], 0);
  }

}

