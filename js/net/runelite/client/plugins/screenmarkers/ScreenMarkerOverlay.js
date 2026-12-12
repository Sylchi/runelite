import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScreenMarkerRenderable } from './ScreenMarkerRenderable.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ScreenMarker } from './ScreenMarker.js';

export class ScreenMarkerOverlay extends Overlay {
  marker;
  screenMarkerRenderable;

  static __fieldAnns = {
    marker: { type: "ScreenMarker", anns: ["Getter"], ctor: () => ScreenMarker },
  };

  static __ctorParams = {
    1: [{ type: "ScreenMarker", ctor: () => ScreenMarker }],
  };

  constructor(marker) {
    super(...arguments);
    (this.marker = marker);
    (this.screenMarkerRenderable = new ScreenMarkerRenderable());
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ALWAYS_ON_TOP);
    setPriority(PRIORITY_HIGH);
    setMovable(true);
    setResizable(true);
    setMinimumSize(16);
    setResettable(false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenMarkerOverlay.__clinitDone) return;
    ScreenMarkerOverlay.__clinitDone = true;
  }

  getName() {
    return ("marker" + this.marker.getId());
  }

  render(graphics) {
    if ((!this.marker.isVisible()))
    {
      return null;
    }
    let preferredSize = getPreferredSize();
    if ((preferredSize == null))
    {
      return null;
    }
    this.screenMarkerRenderable.setBorderThickness(this.marker.getBorderThickness());
    this.screenMarkerRenderable.setColor(this.marker.getColor());
    this.screenMarkerRenderable.setFill(this.marker.getFill());
    this.screenMarkerRenderable.setStroke(new BasicStroke(this.marker.getBorderThickness()));
    this.screenMarkerRenderable.setSize(preferredSize);
    this.screenMarkerRenderable.setLabel((this.marker.isLabelled() ? this.marker.getName() : ""));
    return this.screenMarkerRenderable.render(graphics);
  }

}

