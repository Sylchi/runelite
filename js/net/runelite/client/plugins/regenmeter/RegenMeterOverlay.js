import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Double } from '../../../../../../tools/runtime/java/lang/Double.js';
import { RegenMeterConfig } from './RegenMeterConfig.js';
import { RegenMeterPlugin } from './RegenMeterPlugin.js';

export class RegenMeterOverlay extends Overlay {
  static __f_HITPOINTS_COLOR_done = false;
  static get HITPOINTS_COLOR() {
    if (!RegenMeterOverlay.__f_HITPOINTS_COLOR_done) { RegenMeterOverlay.__f_HITPOINTS_COLOR_done = true; RegenMeterOverlay.__f_HITPOINTS_COLOR = RegenMeterOverlay.brighter(10159875); }
    return RegenMeterOverlay.__f_HITPOINTS_COLOR;
  }
  static set HITPOINTS_COLOR(v) { RegenMeterOverlay.__f_HITPOINTS_COLOR = v; RegenMeterOverlay.__f_HITPOINTS_COLOR_done = true; }
  static __f_SPECIAL_COLOR_done = false;
  static get SPECIAL_COLOR() {
    if (!RegenMeterOverlay.__f_SPECIAL_COLOR_done) { RegenMeterOverlay.__f_SPECIAL_COLOR_done = true; RegenMeterOverlay.__f_SPECIAL_COLOR = RegenMeterOverlay.brighter(2004400); }
    return RegenMeterOverlay.__f_SPECIAL_COLOR;
  }
  static set SPECIAL_COLOR(v) { RegenMeterOverlay.__f_SPECIAL_COLOR = v; RegenMeterOverlay.__f_SPECIAL_COLOR_done = true; }
  static __f_DIAMETER_done = false;
  static get DIAMETER() {
    if (!RegenMeterOverlay.__f_DIAMETER_done) { RegenMeterOverlay.__f_DIAMETER_done = true; RegenMeterOverlay.__f_DIAMETER = 26; }
    return RegenMeterOverlay.__f_DIAMETER;
  }
  static set DIAMETER(v) { RegenMeterOverlay.__f_DIAMETER = v; RegenMeterOverlay.__f_DIAMETER_done = true; }
  static __f_OFFSET_done = false;
  static get OFFSET() {
    if (!RegenMeterOverlay.__f_OFFSET_done) { RegenMeterOverlay.__f_OFFSET_done = true; RegenMeterOverlay.__f_OFFSET = 27; }
    return RegenMeterOverlay.__f_OFFSET;
  }
  static set OFFSET(v) { RegenMeterOverlay.__f_OFFSET = v; RegenMeterOverlay.__f_OFFSET_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "RegenMeterPlugin", ctor: () => RegenMeterPlugin }, { type: "RegenMeterConfig", ctor: () => RegenMeterConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RegenMeterOverlay.__clinitDone) return;
    RegenMeterOverlay.__clinitDone = true;
  }

  static brighter(color) {
    RegenMeterOverlay.__clinit();
    let hsv = new Float32Array(3);
    Color.RGBtoHSB((color >>> 16), ((color >> 8) & 255), (color & 255), hsv);
    return Color.getHSBColor(hsv[0], 1, 1);
  }

  render(g) {
    g.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);
    if (this.config.showHitpoints())
    {
      this.renderRegen(g, InterfaceID.Orbs.ORB_HEALTH, InterfaceID.OrbsNomap.ORB_HEALTH, this.plugin.getHitpointsPercentage(), RegenMeterOverlay.HITPOINTS_COLOR);
    }
    if (this.config.showSpecial())
    {
      this.renderRegen(g, InterfaceID.Orbs.ORB_SPECENERGY, InterfaceID.OrbsNomap.ORB_SPECENERGY, this.plugin.getSpecialPercentage(), RegenMeterOverlay.SPECIAL_COLOR);
    }
    return null;
  }

  renderRegen(g, componentId, noOrbComponentId, percent, color) {
    let widget = this.client.getWidget(componentId);
    if (((widget == null) || widget.isHidden()))
    {
      (widget = this.client.getWidget(noOrbComponentId));
    }
    if (((widget == null) || widget.isHidden()))
    {
      return;
    }
    let bounds = widget.getBounds();
    let arc = new Arc2D.Double((bounds.x + RegenMeterOverlay.OFFSET), (bounds.y + ((Math.trunc(bounds.height / 2)) - (Math.trunc(RegenMeterOverlay.DIAMETER / 2)))), RegenMeterOverlay.DIAMETER, RegenMeterOverlay.DIAMETER, 90, ((-360) * percent), Arc2D.OPEN);
    let STROKE = new BasicStroke(2, BasicStroke.CAP_BUTT, BasicStroke.JOIN_MITER);
    g.setStroke(STROKE);
    g.setColor(color);
    g.draw(arc);
  }

}

