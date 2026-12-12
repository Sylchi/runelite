import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WorldMap } from '../../../api/worldmap/WorldMap.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class WorldMapRegionOverlay extends Overlay {
  static __f_WHITE_TRANSLUCENT_done = false;
  static get WHITE_TRANSLUCENT() {
    if (!WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT_done) { WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT_done = true; WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT = new Color(255, 255, 255, 127); }
    return WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT;
  }
  static set WHITE_TRANSLUCENT(v) { WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT = v; WorldMapRegionOverlay.__f_WHITE_TRANSLUCENT_done = true; }
  static __f_LABEL_PADDING_done = false;
  static get LABEL_PADDING() {
    if (!WorldMapRegionOverlay.__f_LABEL_PADDING_done) { WorldMapRegionOverlay.__f_LABEL_PADDING_done = true; WorldMapRegionOverlay.__f_LABEL_PADDING = 4; }
    return WorldMapRegionOverlay.__f_LABEL_PADDING;
  }
  static set LABEL_PADDING(v) { WorldMapRegionOverlay.__f_LABEL_PADDING = v; WorldMapRegionOverlay.__f_LABEL_PADDING_done = true; }
  static __f_REGION_SIZE_done = false;
  static get REGION_SIZE() {
    if (!WorldMapRegionOverlay.__f_REGION_SIZE_done) { WorldMapRegionOverlay.__f_REGION_SIZE_done = true; WorldMapRegionOverlay.__f_REGION_SIZE = (1 << 6); }
    return WorldMapRegionOverlay.__f_REGION_SIZE;
  }
  static set REGION_SIZE(v) { WorldMapRegionOverlay.__f_REGION_SIZE = v; WorldMapRegionOverlay.__f_REGION_SIZE_done = true; }
  static __f_REGION_TRUNCATE_done = false;
  static get REGION_TRUNCATE() {
    if (!WorldMapRegionOverlay.__f_REGION_TRUNCATE_done) { WorldMapRegionOverlay.__f_REGION_TRUNCATE_done = true; WorldMapRegionOverlay.__f_REGION_TRUNCATE = (~((1 << 6) - 1)); }
    return WorldMapRegionOverlay.__f_REGION_TRUNCATE;
  }
  static set REGION_TRUNCATE(v) { WorldMapRegionOverlay.__f_REGION_TRUNCATE = v; WorldMapRegionOverlay.__f_REGION_TRUNCATE_done = true; }
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGH);
    setLayer(OverlayLayer.MANUAL);
    drawAfterInterface(InterfaceID.WORLDMAP);
    (this.client = client);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapRegionOverlay.__clinitDone) return;
    WorldMapRegionOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.getWorldMapLocation().isActive()))
    {
      return null;
    }
    this.drawRegionOverlay(graphics);
    return null;
  }

  drawRegionOverlay(graphics) {
    let worldMap = this.client.getWorldMap();
    let map = this.client.getWidget(InterfaceID.Worldmap.MAP_CONTAINER);
    let pixelsPerTile = worldMap.getWorldMapZoom();
    if ((map == null))
    {
      return;
    }
    let worldMapRect = map.getBounds();
    graphics.setClip(worldMapRect);
    let widthInTiles = ((Math.ceil((Math.trunc(worldMapRect.getWidth() / pixelsPerTile)))) | 0);
    let heightInTiles = ((Math.ceil((Math.trunc(worldMapRect.getHeight() / pixelsPerTile)))) | 0);
    let worldMapPosition = worldMap.getWorldMapPosition();
    let yTileMin = (worldMapPosition.getY() - (Math.trunc(heightInTiles / 2)));
    let xRegionMin = ((worldMapPosition.getX() - (Math.trunc(widthInTiles / 2))) & WorldMapRegionOverlay.REGION_TRUNCATE);
    let xRegionMax = (((worldMapPosition.getX() + (Math.trunc(widthInTiles / 2))) & WorldMapRegionOverlay.REGION_TRUNCATE) + WorldMapRegionOverlay.REGION_SIZE);
    let yRegionMin = (yTileMin & WorldMapRegionOverlay.REGION_TRUNCATE);
    let yRegionMax = (((worldMapPosition.getY() + (Math.trunc(heightInTiles / 2))) & WorldMapRegionOverlay.REGION_TRUNCATE) + WorldMapRegionOverlay.REGION_SIZE);
    let regionPixelSize = ((Math.ceil((WorldMapRegionOverlay.REGION_SIZE * pixelsPerTile))) | 0);
    for (let x = xRegionMin; (x < xRegionMax); (x += WorldMapRegionOverlay.REGION_SIZE))
    {
      for (let y = yRegionMin; (y < yRegionMax); (y += WorldMapRegionOverlay.REGION_SIZE))
      {
        graphics.setColor(WorldMapRegionOverlay.WHITE_TRANSLUCENT);
        let yTileOffset = (-(yTileMin - y));
        let xTileOffset = ((x + (Math.trunc(widthInTiles / 2))) - worldMapPosition.getX());
        let xPos = ((((xTileOffset * pixelsPerTile)) | 0) + ((worldMapRect.getX()) | 0));
        let yPos = ((worldMapRect.height - (((yTileOffset * pixelsPerTile)) | 0)) + ((worldMapRect.getY()) | 0));
        (yPos -= regionPixelSize);
        graphics.drawRect(xPos, yPos, regionPixelSize, regionPixelSize);
        let regionId = (((x >> 6) << 8) | (y >> 6));
        let regionText = String.valueOf(regionId);
        let fm = graphics.getFontMetrics();
        let textBounds = fm.getStringBounds(regionText, graphics);
        let labelWidth = (((textBounds.getWidth()) | 0) + (2 * WorldMapRegionOverlay.LABEL_PADDING));
        let labelHeight = (((textBounds.getHeight()) | 0) + (2 * WorldMapRegionOverlay.LABEL_PADDING));
        graphics.fillRect(xPos, yPos, labelWidth, labelHeight);
        graphics.setColor(Color.BLACK);
        graphics.drawString(regionText, (xPos + WorldMapRegionOverlay.LABEL_PADDING), ((yPos + ((textBounds.getHeight()) | 0)) + WorldMapRegionOverlay.LABEL_PADDING));
      }
    }
  }

}

