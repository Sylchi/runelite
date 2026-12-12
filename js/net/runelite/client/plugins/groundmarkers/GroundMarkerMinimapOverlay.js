import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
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
import { ColorTileMarker } from './ColorTileMarker.js';
import { GroundMarkerConfig } from './GroundMarkerConfig.js';
import { GroundMarkerPlugin } from './GroundMarkerPlugin.js';

export class GroundMarkerMinimapOverlay extends Overlay {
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
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundMarkerMinimapOverlay.__clinitDone) return;
    GroundMarkerMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    let points = this.plugin.getPoints();
    if ((__isEmpty(points) || (!this.config.drawTileOnMinimmap())))
    {
      return null;
    }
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
        this.drawOnMinimap(graphics, wv, worldPoint, tileColor);
      }
    }
    return null;
  }

  drawOnMinimap(graphics, wv, point, color) {
    let lp = LocalPoint.fromWorld(wv, point);
    if ((lp == null))
    {
      return;
    }
    let x = (lp.getX() & (-Perspective.LOCAL_TILE_SIZE));
    let y = (lp.getY() & (-Perspective.LOCAL_TILE_SIZE));
    let mp1 = Perspective.localToMinimap(this.client, new LocalPoint(x, y, wv.getId()));
    let mp2 = Perspective.localToMinimap(this.client, new LocalPoint(x, (y + Perspective.LOCAL_TILE_SIZE), wv.getId()));
    let mp3 = Perspective.localToMinimap(this.client, new LocalPoint((x + Perspective.LOCAL_TILE_SIZE), (y + Perspective.LOCAL_TILE_SIZE), wv.getId()));
    let mp4 = Perspective.localToMinimap(this.client, new LocalPoint((x + Perspective.LOCAL_TILE_SIZE), y, wv.getId()));
    if (((((mp1 == null) || (mp2 == null)) || (mp3 == null)) || (mp4 == null)))
    {
      return;
    }
    let poly = new Polygon();
    poly.addPoint(mp1.getX(), mp1.getY());
    poly.addPoint(mp2.getX(), mp2.getY());
    poly.addPoint(mp3.getX(), mp3.getY());
    poly.addPoint(mp4.getX(), mp4.getY());
    let stroke = new BasicStroke(1);
    graphics.setStroke(stroke);
    graphics.setColor(color);
    graphics.drawPolygon(poly);
  }

}

