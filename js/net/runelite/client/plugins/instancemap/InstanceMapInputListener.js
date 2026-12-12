import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { KeyListener } from '../../input/KeyListener.js';
import { MouseAdapter } from '../../input/MouseAdapter.js';
import { MouseWheelListener } from '../../input/MouseWheelListener.js';
import { InstanceMapOverlay } from './InstanceMapOverlay.js';
import { InstanceMapPlugin } from './InstanceMapPlugin.js';

export class InstanceMapInputListener extends MouseAdapter {
  plugin;
  overlay;

  static __fieldAnns = {
    plugin: { type: "InstanceMapPlugin", anns: ["Inject"], ctor: () => InstanceMapPlugin },
    overlay: { type: "InstanceMapOverlay", anns: ["Inject"], ctor: () => InstanceMapOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InstanceMapInputListener.__clinitDone) return;
    InstanceMapInputListener.__clinitDone = true;
  }

  keyTyped(event) {
  }

  keyPressed(event) {
    if ((!this.overlay.isMapShown()))
    {
      return;
    }
    if ((event.getKeyCode() == KeyEvent.VK_ESCAPE))
    {
      this.plugin.closeMap();
      event.consume();
    }
  }

  keyReleased(event) {
  }

  mouseWheelMoved(event) {
    if (((!this.overlay.isMapShown()) || this.isNotWithinOverlay(event.getPoint())))
    {
      return event;
    }
    let direction = event.getWheelRotation();
    if ((direction > 0))
    {
      this.plugin.ascendMap();
    }
    else
    {
      this.plugin.descendMap();
    }
    event.consume();
    return event;
  }

  mouseClicked(event) {
    if (((!this.overlay.isMapShown()) || this.isNotWithinOverlay(event.getPoint())))
    {
      return event;
    }
    event.consume();
    return event;
  }

  mousePressed(event) {
    if (((!this.overlay.isMapShown()) || this.isNotWithinOverlay(event.getPoint())))
    {
      return event;
    }
    if ((SwingUtilities.isLeftMouseButton(event) && this.isWithinCloseButton(event.getPoint())))
    {
      this.plugin.closeMap();
    }
    event.consume();
    return event;
  }

  mouseMoved(event) {
    if (this.overlay.isMapShown())
    {
      this.overlay.setCloseButtonHovered(this.isWithinCloseButton(event.getPoint()));
    }
    return event;
  }

  isNotWithinOverlay(point) {
    return (!this.overlay.getBounds().contains(point));
  }

  isWithinCloseButton(point) {
    let overlayPoint = new Point((point.x - ((this.overlay.getBounds().getX()) | 0)), (point.y - ((this.overlay.getBounds().getY()) | 0)));
    return ((this.overlay.getCloseButtonBounds() != null) && this.overlay.getCloseButtonBounds().contains(overlayPoint));
  }

}

