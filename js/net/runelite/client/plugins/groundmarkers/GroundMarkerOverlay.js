import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Multimap } from '../../../../../../tools/runtime/com/google/common/collect/Multimap.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ColorTileMarker } from './ColorTileMarker.js';
import { GroundMarkerConfig } from './GroundMarkerConfig.js';
import { GroundMarkerPlugin } from './GroundMarkerPlugin.js';

export class GroundMarkerOverlay extends Overlay {
  static __f_MAX_DRAW_DISTANCE_done = false;
  static get MAX_DRAW_DISTANCE() {
    if (!GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE_done) { GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE_done = true; GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE = 32; }
    return GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE;
  }
  static set MAX_DRAW_DISTANCE(v) { GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE = v; GroundMarkerOverlay.__f_MAX_DRAW_DISTANCE_done = true; }
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "GroundMarkerConfig", ctor: () => GroundMarkerConfig }, { type: "GroundMarkerPlugin", ctor: () => GroundMarkerPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_LOW);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerOverlay.__clinitDone) return;
    GroundMarkerOverlay.__clinitDone = true;
  }

  render(graphics) {
    let points = this.plugin.getPoints();
    if (__isEmpty(points))
    {
      return null;
    }
    let stroke = new BasicStroke(this.config.borderWidth());
    for (const wv of points.keySet())
    {
      for (const point of points.get_(wv))
      {
        let worldPoint = point.getWorldPoint();
        if ((worldPoint.getPlane() != wv.getPlane()))
        {
          continue;
        }
        let tileColor = point.getColor();
        if ((tileColor == null))
        {
          (tileColor = this.config.markerColor());
        }
        this.drawTile(graphics, wv, worldPoint, tileColor, point.getLabel(), stroke);
      }
    }
    return null;
  }

  drawTile(graphics, wv, point, color, label, borderStroke) {
    if (this.client.getLocalPlayer().getWorldView().isTopLevel())
    {
      let playerLocation = this.client.getLocalPlayer().getWorldLocation();
      if ((point.distanceTo(playerLocation) >= GroundMarkerOverlay.MAX_DRAW_DISTANCE))
      {
        return;
      }
    }
    let lp = LocalPoint.fromWorld(wv, point);
    if ((lp == null))
    {
      return;
    }
    let poly = Perspective.getCanvasTilePoly(this.client, lp);
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color, new Color(0, 0, 0, this.config.fillOpacity()), borderStroke);
    }
    if ((!Strings.isNullOrEmpty(label)))
    {
      let canvasTextLocation = Perspective.getCanvasTextLocation(this.client, graphics, lp, label, 0);
      if ((canvasTextLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, canvasTextLocation, label, color);
      }
    }
  }

}

