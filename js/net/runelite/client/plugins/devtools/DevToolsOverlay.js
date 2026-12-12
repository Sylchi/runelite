import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MovementFlag } from './MovementFlag.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Animation } from '../../../api/Animation.js';
import { CameraFocusableEntity } from '../../../api/CameraFocusableEntity.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { DynamicObject } from '../../../api/DynamicObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GraphicsObject } from '../../../api/GraphicsObject.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { NPC } from '../../../api/NPC.js';
import { NPCComposition } from '../../../api/NPCComposition.js';
import { Node } from '../../../api/Node.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { Projectile } from '../../../api/Projectile.js';
import { Scene } from '../../../api/Scene.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { TileObject } from '../../../api/TileObject.js';
import { WorldEntity } from '../../../api/WorldEntity.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { FontManager } from '../../ui/FontManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class DevToolsOverlay extends Overlay {
  static __f_FONT_done = false;
  static get FONT() {
    if (!DevToolsOverlay.__f_FONT_done) { DevToolsOverlay.__f_FONT_done = true; DevToolsOverlay.__f_FONT = FontManager.getRunescapeFont().deriveFont(Font.BOLD, 16); }
    return DevToolsOverlay.__f_FONT;
  }
  static set FONT(v) { DevToolsOverlay.__f_FONT = v; DevToolsOverlay.__f_FONT_done = true; }
  static __f_RED_done = false;
  static get RED() {
    if (!DevToolsOverlay.__f_RED_done) { DevToolsOverlay.__f_RED_done = true; DevToolsOverlay.__f_RED = new Color(221, 44, 0); }
    return DevToolsOverlay.__f_RED;
  }
  static set RED(v) { DevToolsOverlay.__f_RED = v; DevToolsOverlay.__f_RED_done = true; }
  static __f_GREEN_done = false;
  static get GREEN() {
    if (!DevToolsOverlay.__f_GREEN_done) { DevToolsOverlay.__f_GREEN_done = true; DevToolsOverlay.__f_GREEN = new Color(0, 200, 83); }
    return DevToolsOverlay.__f_GREEN;
  }
  static set GREEN(v) { DevToolsOverlay.__f_GREEN = v; DevToolsOverlay.__f_GREEN_done = true; }
  static __f_ORANGE_done = false;
  static get ORANGE() {
    if (!DevToolsOverlay.__f_ORANGE_done) { DevToolsOverlay.__f_ORANGE_done = true; DevToolsOverlay.__f_ORANGE = new Color(255, 109, 0); }
    return DevToolsOverlay.__f_ORANGE;
  }
  static set ORANGE(v) { DevToolsOverlay.__f_ORANGE = v; DevToolsOverlay.__f_ORANGE_done = true; }
  static __f_YELLOW_done = false;
  static get YELLOW() {
    if (!DevToolsOverlay.__f_YELLOW_done) { DevToolsOverlay.__f_YELLOW_done = true; DevToolsOverlay.__f_YELLOW = new Color(255, 214, 0); }
    return DevToolsOverlay.__f_YELLOW;
  }
  static set YELLOW(v) { DevToolsOverlay.__f_YELLOW = v; DevToolsOverlay.__f_YELLOW_done = true; }
  static __f_CYAN_done = false;
  static get CYAN() {
    if (!DevToolsOverlay.__f_CYAN_done) { DevToolsOverlay.__f_CYAN_done = true; DevToolsOverlay.__f_CYAN = new Color(0, 184, 212); }
    return DevToolsOverlay.__f_CYAN;
  }
  static set CYAN(v) { DevToolsOverlay.__f_CYAN = v; DevToolsOverlay.__f_CYAN_done = true; }
  static __f_BLUE_done = false;
  static get BLUE() {
    if (!DevToolsOverlay.__f_BLUE_done) { DevToolsOverlay.__f_BLUE_done = true; DevToolsOverlay.__f_BLUE = new Color(41, 98, 255); }
    return DevToolsOverlay.__f_BLUE;
  }
  static set BLUE(v) { DevToolsOverlay.__f_BLUE = v; DevToolsOverlay.__f_BLUE_done = true; }
  static __f_DEEP_PURPLE_done = false;
  static get DEEP_PURPLE() {
    if (!DevToolsOverlay.__f_DEEP_PURPLE_done) { DevToolsOverlay.__f_DEEP_PURPLE_done = true; DevToolsOverlay.__f_DEEP_PURPLE = new Color(98, 0, 234); }
    return DevToolsOverlay.__f_DEEP_PURPLE;
  }
  static set DEEP_PURPLE(v) { DevToolsOverlay.__f_DEEP_PURPLE = v; DevToolsOverlay.__f_DEEP_PURPLE_done = true; }
  static __f_PURPLE_done = false;
  static get PURPLE() {
    if (!DevToolsOverlay.__f_PURPLE_done) { DevToolsOverlay.__f_PURPLE_done = true; DevToolsOverlay.__f_PURPLE = new Color(170, 0, 255); }
    return DevToolsOverlay.__f_PURPLE;
  }
  static set PURPLE(v) { DevToolsOverlay.__f_PURPLE = v; DevToolsOverlay.__f_PURPLE_done = true; }
  static __f_GRAY_done = false;
  static get GRAY() {
    if (!DevToolsOverlay.__f_GRAY_done) { DevToolsOverlay.__f_GRAY_done = true; DevToolsOverlay.__f_GRAY = new Color(158, 158, 158); }
    return DevToolsOverlay.__f_GRAY;
  }
  static set GRAY(v) { DevToolsOverlay.__f_GRAY = v; DevToolsOverlay.__f_GRAY_done = true; }
  client;
  plugin;
  toolTipManager;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(client, plugin, toolTipManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    setPriority(PRIORITY_HIGHEST);
    (this.client = client);
    (this.plugin = plugin);
    (this.toolTipManager = toolTipManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsOverlay.__clinitDone) return;
    DevToolsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let cameraFocusable = this.client.getCameraFocusEntity();
    if ((cameraFocusable == null))
    {
      return null;
    }
    let tlwv = this.client.getTopLevelWorldView();
    let cameraFocusWv = cameraFocusable.getWorldView();
    graphics.setFont(DevToolsOverlay.FONT);
    if (this.plugin.getPlayers().isActive())
    {
      this.renderPlayers(tlwv, graphics);
      if ((cameraFocusWv != tlwv))
      {
        this.renderPlayers(cameraFocusWv, graphics);
      }
    }
    if (this.plugin.getNpcs().isActive())
    {
      this.renderNpcs(tlwv, graphics);
      if ((cameraFocusWv != tlwv))
      {
        this.renderNpcs(cameraFocusWv, graphics);
      }
    }
    if (((((((this.plugin.getGroundItems().isActive() || this.plugin.getGroundObjects().isActive()) || this.plugin.getGameObjects().isActive()) || this.plugin.getWalls().isActive()) || this.plugin.getDecorations().isActive()) || this.plugin.getTileLocation().isActive()) || this.plugin.getMovementFlags().isActive()))
    {
      this.renderTileObjects(tlwv, graphics);
      if ((cameraFocusWv != tlwv))
      {
        this.renderTileObjects(cameraFocusWv, graphics);
      }
    }
    if (this.plugin.getProjectiles().isActive())
    {
      this.renderProjectiles(graphics);
    }
    if (this.plugin.getGraphicsObjects().isActive())
    {
      this.renderGraphicsObjects(tlwv, graphics);
      if ((cameraFocusWv != tlwv))
      {
        this.renderGraphicsObjects(cameraFocusWv, graphics);
      }
    }
    if (this.plugin.getTileFlags().isActive())
    {
      this.renderTileFlags(tlwv, graphics);
      if ((cameraFocusWv != tlwv))
      {
        this.renderTileFlags(cameraFocusWv, graphics);
      }
    }
    if (this.plugin.getWorldEntities().isActive())
    {
      this.renderWorldEntities(graphics);
    }
    return null;
  }

  renderTileFlags(wv, graphics) {
    let settings = wv.getTileSettings();
    let z = wv.getPlane();
    for (let x = 0; (x < Constants.SCENE_SIZE); (x++))
    {
      for (let y = 0; (y < Constants.SCENE_SIZE); (y++))
      {
        let isbridge = ((settings[1][x][y] & Constants.TILE_FLAG_BRIDGE) != 0);
        let flag = settings[z][x][y];
        let isvisbelow = ((flag & Constants.TILE_FLAG_VIS_BELOW) != 0);
        let hasroof = ((flag & Constants.TILE_FLAG_UNDER_ROOF) != 0);
        if ((((!isbridge) && (!isvisbelow)) && (!hasroof)))
        {
          continue;
        }
        let s = "";
        if (isbridge)
        {
          (s += "B");
        }
        if (isvisbelow)
        {
          (s += "V");
        }
        if (hasroof)
        {
          (s += "R");
        }
        let lp = new LocalPoint((x << Perspective.LOCAL_COORD_BITS), (y << Perspective.LOCAL_COORD_BITS), wv);
        let loc = Perspective.getCanvasTextLocation(this.client, graphics, lp, s, z);
        if ((loc == null))
        {
          continue;
        }
        OverlayUtil.renderTextLocation(graphics, loc, s, Color.RED);
      }
    }
  }

  renderPlayers(wv, graphics) {
    let local = this.client.getLocalPlayer();
    for (const p of wv.players())
    {
      if ((p != local))
      {
        let text = (((((((p.getName() + " (A: ") + p.getAnimation()) + ") (P: ") + p.getPoseAnimation()) + ") (G: ") + p.getGraphic()) + ")");
        OverlayUtil.renderActorOverlay(graphics, p, text, DevToolsOverlay.BLUE);
      }
    }
    if ((local != null))
    {
      let text = (((((((local.getName() + " (A: ") + local.getAnimation()) + ") (P: ") + local.getPoseAnimation()) + ") (G: ") + local.getGraphic()) + ")");
      OverlayUtil.renderActorOverlay(graphics, local, text, DevToolsOverlay.CYAN);
    }
  }

  renderNpcs(wv, graphics) {
    for (const npc of wv.npcs())
    {
      let composition = npc.getComposition();
      let color = ((composition.getCombatLevel() > 1) ? DevToolsOverlay.YELLOW : DevToolsOverlay.ORANGE);
      if ((composition.getConfigs() != null))
      {
        let transformedComposition = composition.transform();
        if ((transformedComposition == null))
        {
          (color = DevToolsOverlay.GRAY);
        }
        else
        {
          (composition = transformedComposition);
        }
      }
      let text = ((((((((((composition.getName() + " (ID:") + composition.getId()) + ")") + " (A: ") + npc.getAnimation()) + ") (P: ") + npc.getPoseAnimation()) + ") (G: ") + npc.getGraphic()) + ")");
      if ((npc.getModelOverrides() != null))
      {
        let mo = npc.getModelOverrides();
        if ((mo.getModelIds() != null))
        {
          (text += ((" (M: " + Arrays.toString(mo.getModelIds())) + ")"));
        }
        if ((mo.getColorToReplaceWith() != null))
        {
          (text += ((" (C: " + Arrays.toString(mo.getColorToReplaceWith())) + ")"));
        }
        if ((mo.getTextureToReplaceWith() != null))
        {
          (text += ((" (T: " + Arrays.toString(mo.getTextureToReplaceWith())) + ")"));
        }
        if (mo.useLocalPlayer())
        {
          (text += " (LocalPlayer)");
        }
      }
      OverlayUtil.renderActorOverlay(graphics, npc, text, color);
    }
  }

  renderTileObjects(wv, graphics) {
    let scene = wv.getScene();
    let tiles = scene.getTiles();
    let z = wv.getPlane();
    for (let x = 0; (x < tiles[z].length); (x++))
    {
      for (let y = 0; (y < tiles[z][x].length); (y++))
      {
        let tile = tiles[z][x][y];
        if ((tile == null))
        {
          continue;
        }
        if (this.plugin.getGroundItems().isActive())
        {
          this.renderGroundItems(graphics, tile);
        }
        if (this.plugin.getGroundObjects().isActive())
        {
          this.renderTileObject(graphics, tile.getGroundObject(), DevToolsOverlay.PURPLE);
        }
        if (this.plugin.getGameObjects().isActive())
        {
          this.renderGameObjects(graphics, tile);
        }
        if (this.plugin.getWalls().isActive())
        {
          this.renderTileObject(graphics, tile.getWallObject(), DevToolsOverlay.GRAY);
        }
        if (this.plugin.getDecorations().isActive())
        {
          this.renderDecorObject(graphics, tile);
        }
        if (this.plugin.getTileLocation().isActive())
        {
          this.renderTileTooltip(graphics, tile);
        }
        if (this.plugin.getMovementFlags().isActive())
        {
          this.renderMovementInfo(graphics, tile);
        }
      }
    }
  }

  renderTileTooltip(graphics, tile) {
    let tileLocalLocation = tile.getLocalLocation();
    let poly = Perspective.getCanvasTilePoly(this.client, tileLocalLocation);
    if (((poly != null) && poly.contains(this.client.getMouseCanvasPosition().getX(), this.client.getMouseCanvasPosition().getY())))
    {
      let worldLocation = WorldPoint.fromLocalInstance(this.client, tileLocalLocation);
      let flags = this.client.getTileSettings()[tile.getRenderLevel()][tile.getSceneLocation().getX()][tile.getSceneLocation().getY()];
      let tooltip = String.format("World location: %d, %d, %d<br>Region ID: %d location: %d, %d<br>Flags: %d", worldLocation.getX(), worldLocation.getY(), worldLocation.getPlane(), worldLocation.getRegionID(), worldLocation.getRegionX(), worldLocation.getRegionY(), flags);
      this.toolTipManager.add(new Tooltip(tooltip));
      OverlayUtil.renderPolygon(graphics, poly, DevToolsOverlay.GREEN);
    }
  }

  renderMovementInfo(graphics, tile) {
    let poly = Perspective.getCanvasTilePoly(this.client, tile.getLocalLocation());
    if (((poly == null) || (!poly.contains(this.client.getMouseCanvasPosition().getX(), this.client.getMouseCanvasPosition().getY()))))
    {
      return;
    }
    if ((this.client.getCollisionMaps() != null))
    {
      let flags = this.client.getCollisionMaps()[this.client.getPlane()].getFlags();
      let data = flags[tile.getSceneLocation().getX()][tile.getSceneLocation().getY()];
      let movementFlags = MovementFlag.getSetFlags(data);
      if (__isEmpty(movementFlags))
      {
        this.toolTipManager.add(new Tooltip("No movement flags"));
      }
      else
      {
        movementFlags.forEach((flag) => this.toolTipManager.add(new Tooltip(flag.toString())));
      }
      OverlayUtil.renderPolygon(graphics, poly, DevToolsOverlay.GREEN);
    }
  }

  renderGroundItems(graphics, tile) {
    let itemLayer = tile.getItemLayer();
    if ((itemLayer != null))
    {
      let current = itemLayer.getTop();
      while ((current instanceof TileItem))
      {
        let item = current;
        OverlayUtil.renderTileOverlay(graphics, itemLayer, ((("ID: " + item.getId()) + " Qty:") + item.getQuantity()), DevToolsOverlay.RED);
        (current = current.getNext());
      }
    }
  }

  renderGameObjects(graphics, tile) {
    let gameObjects = tile.getGameObjects();
    if ((gameObjects != null))
    {
      for (const gameObject of gameObjects)
      {
        if (((gameObject != null) && __eq(gameObject.getSceneMinLocation(), tile.getSceneLocation())))
        {
          let stringBuilder = new StringBuilder();
          stringBuilder.append("ID: ").append(gameObject.getId());
          if ((gameObject.getRenderable() instanceof DynamicObject))
          {
            let animation = gameObject.getRenderable().getAnimation();
            if ((animation != null))
            {
              stringBuilder.append(" A: ").append(animation.getId());
            }
          }
          OverlayUtil.renderTileOverlay(graphics, gameObject, stringBuilder.toString(), DevToolsOverlay.GREEN);
        }
      }
    }
  }

  renderTileObject(graphics, tileObject, color) {
    if ((tileObject != null))
    {
      OverlayUtil.renderTileOverlay(graphics, tileObject, ("ID: " + tileObject.getId()), color);
    }
  }

  renderDecorObject(graphics, tile) {
    let decorObject = tile.getDecorativeObject();
    if ((decorObject != null))
    {
      OverlayUtil.renderTileOverlay(graphics, decorObject, ("ID: " + decorObject.getId()), DevToolsOverlay.DEEP_PURPLE);
      let p = decorObject.getConvexHull();
      if ((p != null))
      {
        graphics.draw(p);
      }
      (p = decorObject.getConvexHull2());
      if ((p != null))
      {
        graphics.draw(p);
      }
    }
  }

  renderProjectiles(graphics) {
    for (const projectile of this.client.getProjectiles())
    {
      let projectileId = projectile.getId();
      let text = (("(ID: " + projectileId) + ")");
      let x = ((projectile.getX()) | 0);
      let y = ((projectile.getY()) | 0);
      let projectilePoint = new LocalPoint(x, y);
      let textLocation = Perspective.getCanvasTextLocation(this.client, graphics, projectilePoint, text, 0);
      if ((textLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, textLocation, text, Color.RED);
      }
    }
  }

  renderGraphicsObjects(wv, graphics) {
    for (const graphicsObject of wv.getGraphicsObjects())
    {
      let lp = graphicsObject.getLocation();
      let poly = Perspective.getCanvasTilePoly(this.client, lp);
      if ((poly != null))
      {
        OverlayUtil.renderPolygon(graphics, poly, Color.MAGENTA);
      }
      let infoString = (("(ID: " + graphicsObject.getId()) + ")");
      let textLocation = Perspective.getCanvasTextLocation(this.client, graphics, lp, infoString, 0);
      if ((textLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, textLocation, infoString, Color.WHITE);
      }
    }
  }

  renderWorldEntities(graphics) {
    let toplevel = this.client.getTopLevelWorldView();
    for (const we of toplevel.worldEntities())
    {
      if (we.isHiddenForOverlap())
      {
        continue;
      }
      let location = we.getLocalLocation();
      let text = ((("ID: " + we.getWorldView().getId()) + " Type: ") + we.getConfig().getId());
      let p = Perspective.getCanvasTextLocation(this.client, graphics, location, text, 0);
      if ((p != null))
      {
        OverlayUtil.renderTextLocation(graphics, p, text, Color.BLUE);
      }
    }
  }

}

