import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { MoreObjects } from '../../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Splitter } from '../../../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { FontMetrics } from '../../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../../api/Client.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { Point } from '../../../../api/Point.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { JavaScriptCallback } from '../../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { WorldMap } from '../../../../api/worldmap/WorldMap.js';
import { FontManager } from '../../FontManager.js';
import { JagexColors } from '../../JagexColors.js';
import { Overlay } from '../Overlay.js';
import { OverlayLayer } from '../OverlayLayer.js';
import { OverlayPosition } from '../OverlayPosition.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { WorldMapPoint } from './WorldMapPoint.js';
import { WorldMapPointManager } from './WorldMapPointManager.js';

export class WorldMapOverlay extends Overlay {
  static __f_FOCUS_ON_done = false;
  static get FOCUS_ON() {
    if (!WorldMapOverlay.__f_FOCUS_ON_done) { WorldMapOverlay.__f_FOCUS_ON_done = true; WorldMapOverlay.__f_FOCUS_ON = "Focus on"; }
    return WorldMapOverlay.__f_FOCUS_ON;
  }
  static set FOCUS_ON(v) { WorldMapOverlay.__f_FOCUS_ON = v; WorldMapOverlay.__f_FOCUS_ON_done = true; }
  static __f_TOOLTIP_OFFSET_HEIGHT_done = false;
  static get TOOLTIP_OFFSET_HEIGHT() {
    if (!WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT_done) { WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT_done = true; WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT = 25; }
    return WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT;
  }
  static set TOOLTIP_OFFSET_HEIGHT(v) { WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT = v; WorldMapOverlay.__f_TOOLTIP_OFFSET_HEIGHT_done = true; }
  static __f_TOOLTIP_OFFSET_WIDTH_done = false;
  static get TOOLTIP_OFFSET_WIDTH() {
    if (!WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH_done) { WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH_done = true; WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH = 5; }
    return WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH;
  }
  static set TOOLTIP_OFFSET_WIDTH(v) { WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH = v; WorldMapOverlay.__f_TOOLTIP_OFFSET_WIDTH_done = true; }
  static __f_TOOLTIP_PADDING_HEIGHT_done = false;
  static get TOOLTIP_PADDING_HEIGHT() {
    if (!WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT_done) { WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT_done = true; WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT = 1; }
    return WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT;
  }
  static set TOOLTIP_PADDING_HEIGHT(v) { WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT = v; WorldMapOverlay.__f_TOOLTIP_PADDING_HEIGHT_done = true; }
  static __f_TOOLTIP_PADDING_WIDTH_done = false;
  static get TOOLTIP_PADDING_WIDTH() {
    if (!WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH_done) { WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH_done = true; WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH = 2; }
    return WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH;
  }
  static set TOOLTIP_PADDING_WIDTH(v) { WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH = v; WorldMapOverlay.__f_TOOLTIP_PADDING_WIDTH_done = true; }
  static __f_TOOLTIP_TEXT_OFFSET_HEIGHT_done = false;
  static get TOOLTIP_TEXT_OFFSET_HEIGHT() {
    if (!WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT_done) { WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT_done = true; WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT = (-2); }
    return WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT;
  }
  static set TOOLTIP_TEXT_OFFSET_HEIGHT(v) { WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT = v; WorldMapOverlay.__f_TOOLTIP_TEXT_OFFSET_HEIGHT_done = true; }
  static __f_TOOLTIP_SPLITTER_done = false;
  static get TOOLTIP_SPLITTER() {
    if (!WorldMapOverlay.__f_TOOLTIP_SPLITTER_done) { WorldMapOverlay.__f_TOOLTIP_SPLITTER_done = true; WorldMapOverlay.__f_TOOLTIP_SPLITTER = Splitter.on("<br>").trimResults().omitEmptyStrings(); }
    return WorldMapOverlay.__f_TOOLTIP_SPLITTER;
  }
  static set TOOLTIP_SPLITTER(v) { WorldMapOverlay.__f_TOOLTIP_SPLITTER = v; WorldMapOverlay.__f_TOOLTIP_SPLITTER_done = true; }
  worldMapPointManager;
  client;
  hoveredPoint;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "WorldMapPointManager", ctor: () => WorldMapPointManager }],
  };

  constructor(client, worldMapPointManager) {
    super(...arguments);
    (this.client = client);
    (this.worldMapPointManager = worldMapPointManager);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGHEST);
    setLayer(OverlayLayer.MANUAL);
    drawAfterInterface(InterfaceID.WORLDMAP);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldMapOverlay.__clinitDone) return;
    WorldMapOverlay.__clinitDone = true;
  }

  render(graphics) {
    let points = this.worldMapPointManager.getWorldMapPoints();
    if (__isEmpty(points))
    {
      return null;
    }
    let widget = this.client.getWidget(InterfaceID.Worldmap.MAP_CONTAINER);
    let bottomBar = this.client.getWidget(InterfaceID.Worldmap.BOTTOM_GRAPHIC0);
    if (((widget == null) || (bottomBar == null)))
    {
      return null;
    }
    bottomBar.setOnTimerListener((ev) => {
      let worldPoint = this.hoveredPoint;
      if ((this.client.isMenuOpen() || (worldPoint == null)))
      {
        return;
      }
      this.client.createMenuEntry((-1)).setTarget(ColorUtil.wrapWithColorTag(worldPoint.getName(), JagexColors.MENU_TARGET)).setOption(WorldMapOverlay.FOCUS_ON).setType(MenuAction.RUNELITE).onClick((m) => this.client.getWorldMap().setWorldMapPositionTarget(MoreObjects.firstNonNull(worldPoint.getTarget(), worldPoint.getWorldPoint())));
});
    bottomBar.setHasListener(true);
    let worldMapRectangle = widget.getBounds();
    let mapViewArea = this.getWorldMapClipArea(worldMapRectangle);
    let canvasBounds = new Rectangle(0, 0, this.client.getCanvasWidth(), this.client.getCanvasHeight());
    let canvasViewArea = this.getWorldMapClipArea(canvasBounds);
    let currentClip = null;
    let mousePos = this.client.getMouseCanvasPosition();
    if ((!mapViewArea.contains(mousePos.getX(), mousePos.getY())))
    {
      (mousePos = null);
    }
    (this.hoveredPoint = null);
    let tooltipPoint = null;
    for (const worldPoint of points)
    {
      let image = worldPoint.getImage();
      let point = worldPoint.getWorldPoint();
      if (((image != null) && (point != null)))
      {
        let drawPoint = this.mapWorldPointToGraphicsPoint(point);
        if ((drawPoint == null))
        {
          continue;
        }
        if ((worldPoint.isSnapToEdge() && (canvasViewArea != currentClip)))
        {
          graphics.setClip(canvasViewArea);
          (currentClip = canvasViewArea);
        }
        else
        if (((!worldPoint.isSnapToEdge()) && (mapViewArea != currentClip)))
        {
          graphics.setClip(mapViewArea);
          (currentClip = mapViewArea);
        }
        if (worldPoint.isSnapToEdge())
        {
          let snappedRect = widget.getBounds();
          snappedRect.grow((Math.trunc((-image.getWidth()) / 2)), (Math.trunc((-image.getHeight()) / 2)));
          let unsnappedRect = new Rectangle(snappedRect);
          if ((worldPoint.getImagePoint() != null))
          {
            let dx = (worldPoint.getImagePoint().getX() - (Math.trunc(image.getWidth() / 2)));
            let dy = (worldPoint.getImagePoint().getY() - (Math.trunc(image.getHeight() / 2)));
            unsnappedRect.translate(dx, dy);
          }
          if (worldPoint.isCurrentlyEdgeSnapped())
          {
            unsnappedRect.grow((-image.getWidth()), (-image.getHeight()));
          }
          if (unsnappedRect.contains(drawPoint.getX(), drawPoint.getY()))
          {
            if (worldPoint.isCurrentlyEdgeSnapped())
            {
              worldPoint.setCurrentlyEdgeSnapped(false);
              worldPoint.onEdgeUnsnap();
            }
          }
          else
          {
            (drawPoint = this.clipToRectangle(drawPoint, snappedRect));
            if ((!worldPoint.isCurrentlyEdgeSnapped()))
            {
              worldPoint.setCurrentlyEdgeSnapped(true);
              worldPoint.onEdgeSnap();
            }
          }
        }
        let drawX = drawPoint.getX();
        let drawY = drawPoint.getY();
        if ((worldPoint.getImagePoint() == null))
        {
          (drawX -= (Math.trunc(image.getWidth() / 2)));
          (drawY -= (Math.trunc(image.getHeight() / 2)));
        }
        else
        {
          (drawX -= worldPoint.getImagePoint().getX());
          (drawY -= worldPoint.getImagePoint().getY());
        }
        graphics.drawImage(image, drawX, drawY, null);
        let clickbox = new Rectangle(drawX, drawY, image.getWidth(), image.getHeight());
        if (((mousePos != null) && clickbox.contains(mousePos.getX(), mousePos.getY())))
        {
          if ((!Strings.isNullOrEmpty(worldPoint.getTooltip())))
          {
            (tooltipPoint = worldPoint);
          }
          if (worldPoint.isJumpOnClick())
          {
            (worldPoint.getName() != null);
            (this.hoveredPoint = worldPoint);
          }
        }
      }
    }
    let rsTooltip = this.client.getWidget(InterfaceID.Worldmap.TOOLTIP);
    if ((rsTooltip != null))
    {
      rsTooltip.setHidden((tooltipPoint != null));
    }
    if ((tooltipPoint != null))
    {
      this.drawTooltip(graphics, tooltipPoint);
    }
    return null;
  }

  mapWorldPointToGraphicsPoint(worldPoint) {
    let worldMap = this.client.getWorldMap();
    if ((!worldMap.getWorldMapData().surfaceContainsPosition(worldPoint.getX(), worldPoint.getY())))
    {
      return null;
    }
    let pixelsPerTile = worldMap.getWorldMapZoom();
    let map = this.client.getWidget(InterfaceID.Worldmap.MAP_CONTAINER);
    if ((map != null))
    {
      let worldMapRect = map.getBounds();
      let widthInTiles = ((Math.ceil((Math.trunc(worldMapRect.getWidth() / pixelsPerTile)))) | 0);
      let heightInTiles = ((Math.ceil((Math.trunc(worldMapRect.getHeight() / pixelsPerTile)))) | 0);
      let worldMapPosition = worldMap.getWorldMapPosition();
      let yTileMax = (worldMapPosition.getY() - (Math.trunc(heightInTiles / 2)));
      let yTileOffset = (((yTileMax - worldPoint.getY()) - 1) * (-1));
      let xTileOffset = ((worldPoint.getX() + (Math.trunc(widthInTiles / 2))) - worldMapPosition.getX());
      let xGraphDiff = (((xTileOffset * pixelsPerTile)) | 0);
      let yGraphDiff = (((yTileOffset * pixelsPerTile)) | 0);
      (yGraphDiff -= (pixelsPerTile - Math.ceil((Math.trunc(pixelsPerTile / 2)))));
      (xGraphDiff += (pixelsPerTile - Math.ceil((Math.trunc(pixelsPerTile / 2)))));
      (yGraphDiff = (worldMapRect.height - yGraphDiff));
      (yGraphDiff += ((worldMapRect.getY()) | 0));
      (xGraphDiff += ((worldMapRect.getX()) | 0));
      return new Point(xGraphDiff, yGraphDiff);
    }
    return null;
  }

  getWorldMapClipArea(baseRectangle) {
    let overview = this.client.getWidget(InterfaceID.Worldmap.OVERVIEW_CONTAINER);
    let surfaceSelector = this.client.getWidget(InterfaceID.Worldmap.MAPLIST_BOX_GRAPHIC0);
    let clipArea = new Area(baseRectangle);
    let subtracted = false;
    if (((overview != null) && (!overview.isHidden())))
    {
      clipArea.subtract(new Area(overview.getBounds()));
      (subtracted = true);
    }
    if (((surfaceSelector != null) && (!surfaceSelector.isHidden())))
    {
      clipArea.subtract(new Area(surfaceSelector.getBounds()));
      (subtracted = true);
    }
    return (subtracted ? clipArea : baseRectangle);
  }

  drawTooltip(graphics, worldPoint) {
    let tooltip = worldPoint.getTooltip();
    let drawPoint = this.mapWorldPointToGraphicsPoint(worldPoint.getWorldPoint());
    if ((((tooltip == null) || (tooltip.length <= 0)) || (drawPoint == null)))
    {
      return;
    }
    let rows = WorldMapOverlay.TOOLTIP_SPLITTER.splitToList(tooltip);
    if (__isEmpty(rows))
    {
      return;
    }
    (drawPoint = new Point((drawPoint.getX() + WorldMapOverlay.TOOLTIP_OFFSET_WIDTH), (drawPoint.getY() + WorldMapOverlay.TOOLTIP_OFFSET_HEIGHT)));
    let bounds = new Rectangle(0, 0, this.client.getCanvasWidth(), this.client.getCanvasHeight());
    let mapArea = this.getWorldMapClipArea(bounds);
    graphics.setClip(mapArea);
    graphics.setColor(JagexColors.TOOLTIP_BACKGROUND);
    graphics.setFont(FontManager.getRunescapeFont());
    let fm = graphics.getFontMetrics();
    let width = rows.stream().map(__mref(fm, "stringWidth")).max(__mref(Integer, "compareTo")).get_();
    let height = fm.getHeight();
    let tooltipRect = new Rectangle((drawPoint.getX() - WorldMapOverlay.TOOLTIP_PADDING_WIDTH), (drawPoint.getY() - WorldMapOverlay.TOOLTIP_PADDING_HEIGHT), (width + (WorldMapOverlay.TOOLTIP_PADDING_WIDTH * 2)), ((height * rows.size()) + (WorldMapOverlay.TOOLTIP_PADDING_HEIGHT * 2)));
    graphics.fillRect(((tooltipRect.getX()) | 0), ((tooltipRect.getY()) | 0), ((tooltipRect.getWidth()) | 0), ((tooltipRect.getHeight()) | 0));
    graphics.setColor(JagexColors.TOOLTIP_BORDER);
    graphics.drawRect(((tooltipRect.getX()) | 0), ((tooltipRect.getY()) | 0), ((tooltipRect.getWidth()) | 0), ((tooltipRect.getHeight()) | 0));
    graphics.setColor(JagexColors.TOOLTIP_TEXT);
    for (let i = 0; (i < rows.size()); (i++))
    {
      graphics.drawString(rows.get_(i), drawPoint.getX(), ((drawPoint.getY() + WorldMapOverlay.TOOLTIP_TEXT_OFFSET_HEIGHT) + ((i + 1) * height)));
    }
  }

  clipToRectangle(drawPoint, mapDisplayRectangle) {
    let clippedX = drawPoint.getX();
    if ((drawPoint.getX() < mapDisplayRectangle.getX()))
    {
      (clippedX = ((mapDisplayRectangle.getX()) | 0));
    }
    if ((drawPoint.getX() > (mapDisplayRectangle.getX() + mapDisplayRectangle.getWidth())))
    {
      (clippedX = (((mapDisplayRectangle.getX() + mapDisplayRectangle.getWidth())) | 0));
    }
    let clippedY = drawPoint.getY();
    if ((drawPoint.getY() < mapDisplayRectangle.getY()))
    {
      (clippedY = ((mapDisplayRectangle.getY()) | 0));
    }
    if ((drawPoint.getY() > (mapDisplayRectangle.getY() + mapDisplayRectangle.getHeight())))
    {
      (clippedY = (((mapDisplayRectangle.getY() + mapDisplayRectangle.getHeight())) | 0));
    }
    return new Point(clippedX, clippedY);
  }

}

