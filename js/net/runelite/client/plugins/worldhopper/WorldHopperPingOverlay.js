import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WorldHopperConfig } from './WorldHopperConfig.js';
import { WorldHopperPlugin } from './WorldHopperPlugin.js';

export class WorldHopperPingOverlay extends Overlay {
  static __f_Y_OFFSET_done = false;
  static get Y_OFFSET() {
    if (!WorldHopperPingOverlay.__f_Y_OFFSET_done) { WorldHopperPingOverlay.__f_Y_OFFSET_done = true; WorldHopperPingOverlay.__f_Y_OFFSET = 11; }
    return WorldHopperPingOverlay.__f_Y_OFFSET;
  }
  static set Y_OFFSET(v) { WorldHopperPingOverlay.__f_Y_OFFSET = v; WorldHopperPingOverlay.__f_Y_OFFSET_done = true; }
  static __f_X_OFFSET_done = false;
  static get X_OFFSET() {
    if (!WorldHopperPingOverlay.__f_X_OFFSET_done) { WorldHopperPingOverlay.__f_X_OFFSET_done = true; WorldHopperPingOverlay.__f_X_OFFSET = 1; }
    return WorldHopperPingOverlay.__f_X_OFFSET;
  }
  static set X_OFFSET(v) { WorldHopperPingOverlay.__f_X_OFFSET = v; WorldHopperPingOverlay.__f_X_OFFSET_done = true; }
  client;
  worldHopperPlugin;
  worldHopperConfig;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "WorldHopperPlugin", ctor: () => WorldHopperPlugin }, { type: "WorldHopperConfig", ctor: () => WorldHopperConfig }],
  };

  constructor(client, worldHopperPlugin, worldHopperConfig) {
    super(...arguments);
    (this.client = client);
    (this.worldHopperPlugin = worldHopperPlugin);
    (this.worldHopperConfig = worldHopperConfig);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGH);
    setPosition(OverlayPosition.DYNAMIC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldHopperPingOverlay.__clinitDone) return;
    WorldHopperPingOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.worldHopperConfig.displayPing()))
    {
      return null;
    }
    let xOffset = WorldHopperPingOverlay.X_OFFSET;
    let logoutButton = this.client.getWidget(InterfaceID.ToplevelPreEoc.ICON10);
    if (((logoutButton != null) && (!logoutButton.isHidden())))
    {
      (xOffset += logoutButton.getWidth());
    }
    let fm = graphics.getFontMetrics();
    let textHeight = (fm.getAscent() - fm.getDescent());
    let width = ((this.client.getRealDimensions().getWidth()) | 0);
    let ping = this.worldHopperPlugin.getCurrentPing();
    if ((ping >= 0))
    {
      let text = (ping + " ms");
      let textWidth = fm.stringWidth(text);
      let point = new Point(((width - textWidth) - xOffset), (textHeight + WorldHopperPingOverlay.Y_OFFSET));
      OverlayUtil.renderTextLocation(graphics, point, text, Color.YELLOW);
      (xOffset += (textWidth + fm.stringWidth(" ")));
    }
    let percRetransmit = this.worldHopperPlugin.retransmitCalculator.getRetransmitPercent();
    if ((percRetransmit > 0))
    {
      let text = (percRetransmit + "% loss");
      let point = new Point(((width - fm.stringWidth(text)) - xOffset), (textHeight + WorldHopperPingOverlay.Y_OFFSET));
      OverlayUtil.renderTextLocation(graphics, point, text, Color.RED);
    }
    return null;
  }

}

