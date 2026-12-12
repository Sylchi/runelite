import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Obstacles } from './Obstacles.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { CameraFocusableEntity } from '../../../api/CameraFocusableEntity.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { Point } from '../../../api/Point.js';
import { Tile } from '../../../api/Tile.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { AgilityShortcut } from '../../game/AgilityShortcut.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { AgilityConfig } from './AgilityConfig.js';
import { AgilityPlugin } from './AgilityPlugin.js';

export class AgilityOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!AgilityOverlay.__f_MAX_DISTANCE_done) { AgilityOverlay.__f_MAX_DISTANCE_done = true; AgilityOverlay.__f_MAX_DISTANCE = 5000; }
    return AgilityOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { AgilityOverlay.__f_MAX_DISTANCE = v; AgilityOverlay.__f_MAX_DISTANCE_done = true; }
  static __f_SHORTCUT_HIGH_LEVEL_COLOR_done = false;
  static get SHORTCUT_HIGH_LEVEL_COLOR() {
    if (!AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR_done) { AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR_done = true; AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR = Color.ORANGE; }
    return AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR;
  }
  static set SHORTCUT_HIGH_LEVEL_COLOR(v) { AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR = v; AgilityOverlay.__f_SHORTCUT_HIGH_LEVEL_COLOR_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "AgilityPlugin", ctor: () => AgilityPlugin }, { type: "AgilityConfig", ctor: () => AgilityConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AgilityOverlay.__clinitDone) return;
    AgilityOverlay.__clinitDone = true;
  }

  render(graphics) {
    let cameraFocus = this.client.getCameraFocusEntity();
    if ((cameraFocus == null))
    {
      return null;
    }
    let playerLocation = cameraFocus.getCameraFocus();
    let mousePosition = this.client.getMouseCanvasPosition();
    let marksOfGrace = this.plugin.getMarksOfGrace();
    let stickTile = this.plugin.getStickTile();
    this.plugin.getObstacles().forEach((object, obstacle) => {
      if ((((((Obstacles.SHORTCUT_OBSTACLE_IDS.containsKey(object.getId()) && (!this.config.highlightShortcuts())) || (Obstacles.TRAP_OBSTACLE_IDS.contains(object.getId()) && (!this.config.showTrapOverlay()))) || (Obstacles.OBSTACLE_IDS.contains(object.getId()) && (!this.config.showClickboxes()))) || (Obstacles.SEPULCHRE_OBSTACLE_IDS.contains(object.getId()) && (!this.config.highlightSepulchreObstacles()))) || (Obstacles.SEPULCHRE_SKILL_OBSTACLE_IDS.contains(object.getId()) && (!this.config.highlightSepulchreSkilling()))))
      {
        return;
      }
      let tile = obstacle.getTile();
      if (((tile.getPlane() == this.client.getPlane()) && (object.getLocalLocation().distanceTo(playerLocation) < AgilityOverlay.MAX_DISTANCE)))
      {
        if (Obstacles.TRAP_OBSTACLE_IDS.contains(object.getId()))
        {
          let polygon = object.getCanvasTilePoly();
          if ((polygon != null))
          {
            OverlayUtil.renderPolygon(graphics, polygon, this.config.getTrapColor());
          }
          return;
        }
        if (((object.getId() >= ObjectID.GRAVEYARD_POR_STEPPINGSTONE_0_WEST) && (object.getId() <= ObjectID.GRAVEYARD_POR_STEPPINGSTONE_27_EAST)))
        {
          let objconfig = this.client.getObjectDefinition(object.getId());
          (objconfig = objconfig.getImpostor());
          if ((objconfig.getId() == ObjectID.GRAVEYARD_POR_STEPPINGSTONE_DANGEROUS))
          {
            return;
          }
        }
        let objectClickbox = object.getClickbox();
        if ((objectClickbox != null))
        {
          let agilityShortcut = obstacle.getShortcut();
          let configColor = (((agilityShortcut == null) || (agilityShortcut.getLevel() <= this.plugin.getAgilityLevel())) ? this.config.getOverlayColor() : AgilityOverlay.SHORTCUT_HIGH_LEVEL_COLOR);
          if ((this.config.highlightMarks() && (!__isEmpty(marksOfGrace))))
          {
            (configColor = this.config.getMarkColor());
          }
          if (Obstacles.PORTAL_OBSTACLE_IDS.contains(object.getId()))
          {
            if (this.config.highlightPortals())
            {
              (configColor = this.config.getPortalsColor());
            }
            else
            {
              return;
            }
          }
          if (objectClickbox.contains(mousePosition.getX(), mousePosition.getY()))
          {
            graphics.setColor(configColor.darker());
          }
          else
          {
            graphics.setColor(configColor);
          }
          graphics.draw(objectClickbox);
          graphics.setColor(ColorUtil.colorWithAlpha(configColor, (Math.trunc(configColor.getAlpha() / 5))));
          graphics.fill(objectClickbox);
        }
      }
});
    if (((!__isEmpty(marksOfGrace)) && this.config.highlightMarks()))
    {
      for (const markOfGraceTile of marksOfGrace)
      {
        this.highlightTile(graphics, playerLocation, markOfGraceTile, this.config.getMarkColor());
      }
    }
    if (((stickTile != null) && this.config.highlightStick()))
    {
      this.highlightTile(graphics, playerLocation, stickTile, this.config.stickHighlightColor());
    }
    let npcs = this.plugin.getNpcs();
    if (((!__isEmpty(npcs)) && this.config.highlightSepulchreNpcs()))
    {
      let color = this.config.sepulchreHighlightColor();
      for (const npc of npcs)
      {
        let tilePoly = npc.getCanvasTilePoly();
        if ((tilePoly != null))
        {
          OverlayUtil.renderPolygon(graphics, tilePoly, color);
        }
      }
    }
    return null;
  }

  highlightTile(graphics, playerLocation, tile, color) {
    if ((((tile.getPlane() == this.client.getPlane()) && (tile.getItemLayer() != null)) && (tile.getLocalLocation().distanceTo(playerLocation) < AgilityOverlay.MAX_DISTANCE)))
    {
      let poly = tile.getItemLayer().getCanvasTilePoly();
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, color);
      }
    }
  }

}

