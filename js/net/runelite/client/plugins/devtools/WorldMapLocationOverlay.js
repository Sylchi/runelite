import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WorldMap } from '../../../api/worldmap/WorldMap.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { WorldMapOverlay } from '../../ui/overlay/worldmap/WorldMapOverlay.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class WorldMapLocationOverlay extends Overlay {
  client;
  worldMapOverlay;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "WorldMapOverlay", ctor: () => WorldMapOverlay }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }],
  };

  constructor(client, worldMapOverlay, plugin) {
    super(...arguments);
    (this.client = client);
    (this.worldMapOverlay = worldMapOverlay);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGHEST);
    setLayer(OverlayLayer.MANUAL);
    drawAfterInterface(InterfaceID.WORLDMAP);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapLocationOverlay.__clinitDone) return;
    WorldMapLocationOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.getWorldMapLocation().isActive()))
    {
      return null;
    }
    let worldMap = this.client.getWorldMap();
    let worldMapWidget = this.client.getWidget(InterfaceID.Worldmap.MAP_CONTAINER);
    if (((worldMap == null) || (worldMapWidget == null)))
    {
      return null;
    }
    let worldMapRectangle = worldMapWidget.getBounds();
    graphics.setClip(worldMapRectangle);
    graphics.setColor(Color.CYAN);
    let mapCenterPoint = new WorldPoint(worldMap.getWorldMapPosition().getX(), worldMap.getWorldMapPosition().getY(), 0);
    let middle = this.worldMapOverlay.mapWorldPointToGraphicsPoint(mapCenterPoint);
    if ((middle == null))
    {
      return null;
    }
    graphics.drawLine(middle.getX(), worldMapRectangle.y, middle.getX(), (worldMapRectangle.y + worldMapRectangle.height));
    graphics.drawLine(worldMapRectangle.x, middle.getY(), (worldMapRectangle.x + worldMapRectangle.width), middle.getY());
    let output = ((("Center: " + mapCenterPoint.getX()) + ", ") + mapCenterPoint.getY());
    graphics.setColor(Color.white);
    let fm = graphics.getFontMetrics();
    let height = fm.getHeight();
    let width = fm.stringWidth(output);
    graphics.fillRect(((worldMapRectangle.getX()) | 0), ((((worldMapRectangle.getY()) | 0) + worldMapRectangle.height) - height), (((worldMapRectangle.getX()) | 0) + width), (((worldMapRectangle.getY()) | 0) + worldMapRectangle.height));
    graphics.setColor(Color.BLACK);
    graphics.drawString(output, ((worldMapRectangle.getX()) | 0), (((worldMapRectangle.getY()) | 0) + worldMapRectangle.height));
    return null;
  }

}

