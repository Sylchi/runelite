import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FpsConfig } from './FpsConfig.js';

export class FpsOverlay extends Overlay {
  static __f_Y_OFFSET_done = false;
  static get Y_OFFSET() {
    if (!FpsOverlay.__f_Y_OFFSET_done) { FpsOverlay.__f_Y_OFFSET_done = true; FpsOverlay.__f_Y_OFFSET = 1; }
    return FpsOverlay.__f_Y_OFFSET;
  }
  static set Y_OFFSET(v) { FpsOverlay.__f_Y_OFFSET = v; FpsOverlay.__f_Y_OFFSET_done = true; }
  static __f_X_OFFSET_done = false;
  static get X_OFFSET() {
    if (!FpsOverlay.__f_X_OFFSET_done) { FpsOverlay.__f_X_OFFSET_done = true; FpsOverlay.__f_X_OFFSET = 1; }
    return FpsOverlay.__f_X_OFFSET;
  }
  static set X_OFFSET(v) { FpsOverlay.__f_X_OFFSET = v; FpsOverlay.__f_X_OFFSET_done = true; }
  static __f_FPS_STRING_done = false;
  static get FPS_STRING() {
    if (!FpsOverlay.__f_FPS_STRING_done) { FpsOverlay.__f_FPS_STRING_done = true; FpsOverlay.__f_FPS_STRING = " FPS"; }
    return FpsOverlay.__f_FPS_STRING;
  }
  static set FPS_STRING(v) { FpsOverlay.__f_FPS_STRING = v; FpsOverlay.__f_FPS_STRING_done = true; }
  config;
  client;
  isFocused = true;

  static __ctorParams = {
    2: [{ type: "FpsConfig", ctor: () => FpsConfig }, { type: "Client" }],
  };

  constructor(config, client) {
    super(...arguments);
    (this.config = config);
    (this.client = client);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGH);
    setPosition(OverlayPosition.DYNAMIC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FpsOverlay.__clinitDone) return;
    FpsOverlay.__clinitDone = true;
  }

  onFocusChanged(event) {
    (this.isFocused = event.isFocused());
  }

  isEnforced() {
    return (this.config.limitFps() || (this.config.limitFpsUnfocused() && (!this.isFocused)));
  }

  getFpsValueColor() {
    return (this.isEnforced() ? Color.red : Color.yellow);
  }

  render(graphics) {
    if ((!this.config.drawFps()))
    {
      return null;
    }
    let logoutButton = this.client.getWidget(InterfaceID.ToplevelPreEoc.ICON10);
    let xOffset = FpsOverlay.X_OFFSET;
    if (((logoutButton != null) && (!logoutButton.isHidden())))
    {
      (xOffset += logoutButton.getWidth());
    }
    let text = (this.client.getFPS() + FpsOverlay.FPS_STRING);
    let textWidth = graphics.getFontMetrics().stringWidth(text);
    let textHeight = (graphics.getFontMetrics().getAscent() - graphics.getFontMetrics().getDescent());
    let width = ((this.client.getRealDimensions().getWidth()) | 0);
    let point = new Point(((width - textWidth) - xOffset), (textHeight + FpsOverlay.Y_OFFSET));
    OverlayUtil.renderTextLocation(graphics, point, text, this.getFpsValueColor());
    return null;
  }

}

