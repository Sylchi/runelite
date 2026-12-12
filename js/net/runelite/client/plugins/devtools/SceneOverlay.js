import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { IndexedObjectSet } from '../../../api/IndexedObjectSet.js';
import { NPC } from '../../../api/NPC.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldArea } from '../../../api/coords/WorldArea.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { DevToolsPlugin } from './DevToolsPlugin.js';

export class SceneOverlay extends Overlay {
  static __f_MAP_SQUARE_COLOR_done = false;
  static get MAP_SQUARE_COLOR() {
    if (!SceneOverlay.__f_MAP_SQUARE_COLOR_done) { SceneOverlay.__f_MAP_SQUARE_COLOR_done = true; SceneOverlay.__f_MAP_SQUARE_COLOR = Color.GREEN; }
    return SceneOverlay.__f_MAP_SQUARE_COLOR;
  }
  static set MAP_SQUARE_COLOR(v) { SceneOverlay.__f_MAP_SQUARE_COLOR = v; SceneOverlay.__f_MAP_SQUARE_COLOR_done = true; }
  static __f_CHUNK_BORDER_COLOR_done = false;
  static get CHUNK_BORDER_COLOR() {
    if (!SceneOverlay.__f_CHUNK_BORDER_COLOR_done) { SceneOverlay.__f_CHUNK_BORDER_COLOR_done = true; SceneOverlay.__f_CHUNK_BORDER_COLOR = Color.BLUE; }
    return SceneOverlay.__f_CHUNK_BORDER_COLOR;
  }
  static set CHUNK_BORDER_COLOR(v) { SceneOverlay.__f_CHUNK_BORDER_COLOR = v; SceneOverlay.__f_CHUNK_BORDER_COLOR_done = true; }
  static __f_LOCAL_VALID_MOVEMENT_COLOR_done = false;
  static get LOCAL_VALID_MOVEMENT_COLOR() {
    if (!SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR_done) { SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR_done = true; SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR = new Color(141, 220, 26); }
    return SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR;
  }
  static set LOCAL_VALID_MOVEMENT_COLOR(v) { SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR = v; SceneOverlay.__f_LOCAL_VALID_MOVEMENT_COLOR_done = true; }
  static __f_VALID_MOVEMENT_COLOR_done = false;
  static get VALID_MOVEMENT_COLOR() {
    if (!SceneOverlay.__f_VALID_MOVEMENT_COLOR_done) { SceneOverlay.__f_VALID_MOVEMENT_COLOR_done = true; SceneOverlay.__f_VALID_MOVEMENT_COLOR = new Color(73, 122, 18); }
    return SceneOverlay.__f_VALID_MOVEMENT_COLOR;
  }
  static set VALID_MOVEMENT_COLOR(v) { SceneOverlay.__f_VALID_MOVEMENT_COLOR = v; SceneOverlay.__f_VALID_MOVEMENT_COLOR_done = true; }
  static __f_LINE_OF_SIGHT_COLOR_done = false;
  static get LINE_OF_SIGHT_COLOR() {
    if (!SceneOverlay.__f_LINE_OF_SIGHT_COLOR_done) { SceneOverlay.__f_LINE_OF_SIGHT_COLOR_done = true; SceneOverlay.__f_LINE_OF_SIGHT_COLOR = new Color(204, 42, 219); }
    return SceneOverlay.__f_LINE_OF_SIGHT_COLOR;
  }
  static set LINE_OF_SIGHT_COLOR(v) { SceneOverlay.__f_LINE_OF_SIGHT_COLOR = v; SceneOverlay.__f_LINE_OF_SIGHT_COLOR_done = true; }
  static __f_INTERACTING_COLOR_done = false;
  static get INTERACTING_COLOR() {
    if (!SceneOverlay.__f_INTERACTING_COLOR_done) { SceneOverlay.__f_INTERACTING_COLOR_done = true; SceneOverlay.__f_INTERACTING_COLOR = Color.CYAN; }
    return SceneOverlay.__f_INTERACTING_COLOR;
  }
  static set INTERACTING_COLOR(v) { SceneOverlay.__f_INTERACTING_COLOR = v; SceneOverlay.__f_INTERACTING_COLOR_done = true; }
  static __f_LOCAL_TILE_SIZE_done = false;
  static get LOCAL_TILE_SIZE() {
    if (!SceneOverlay.__f_LOCAL_TILE_SIZE_done) { SceneOverlay.__f_LOCAL_TILE_SIZE_done = true; SceneOverlay.__f_LOCAL_TILE_SIZE = Perspective.LOCAL_TILE_SIZE; }
    return SceneOverlay.__f_LOCAL_TILE_SIZE;
  }
  static set LOCAL_TILE_SIZE(v) { SceneOverlay.__f_LOCAL_TILE_SIZE = v; SceneOverlay.__f_LOCAL_TILE_SIZE_done = true; }
  static __f_MAP_SQUARE_SIZE_done = false;
  static get MAP_SQUARE_SIZE() {
    if (!SceneOverlay.__f_MAP_SQUARE_SIZE_done) { SceneOverlay.__f_MAP_SQUARE_SIZE_done = true; SceneOverlay.__f_MAP_SQUARE_SIZE = (Constants.CHUNK_SIZE * Constants.CHUNK_SIZE); }
    return SceneOverlay.__f_MAP_SQUARE_SIZE;
  }
  static set MAP_SQUARE_SIZE(v) { SceneOverlay.__f_MAP_SQUARE_SIZE = v; SceneOverlay.__f_MAP_SQUARE_SIZE_done = true; }
  static __f_CULL_CHUNK_BORDERS_RANGE_done = false;
  static get CULL_CHUNK_BORDERS_RANGE() {
    if (!SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE_done) { SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE_done = true; SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE = 16; }
    return SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE;
  }
  static set CULL_CHUNK_BORDERS_RANGE(v) { SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE = v; SceneOverlay.__f_CULL_CHUNK_BORDERS_RANGE_done = true; }
  static __f_STROKE_WIDTH_done = false;
  static get STROKE_WIDTH() {
    if (!SceneOverlay.__f_STROKE_WIDTH_done) { SceneOverlay.__f_STROKE_WIDTH_done = true; SceneOverlay.__f_STROKE_WIDTH = 4; }
    return SceneOverlay.__f_STROKE_WIDTH;
  }
  static set STROKE_WIDTH(v) { SceneOverlay.__f_STROKE_WIDTH = v; SceneOverlay.__f_STROKE_WIDTH_done = true; }
  static __f_CULL_LINE_OF_SIGHT_RANGE_done = false;
  static get CULL_LINE_OF_SIGHT_RANGE() {
    if (!SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE_done) { SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE_done = true; SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE = 10; }
    return SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE;
  }
  static set CULL_LINE_OF_SIGHT_RANGE(v) { SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE = v; SceneOverlay.__f_CULL_LINE_OF_SIGHT_RANGE_done = true; }
  static __f_INTERACTING_SHIFT_done = false;
  static get INTERACTING_SHIFT() {
    if (!SceneOverlay.__f_INTERACTING_SHIFT_done) { SceneOverlay.__f_INTERACTING_SHIFT_done = true; SceneOverlay.__f_INTERACTING_SHIFT = (-16); }
    return SceneOverlay.__f_INTERACTING_SHIFT;
  }
  static set INTERACTING_SHIFT(v) { SceneOverlay.__f_INTERACTING_SHIFT = v; SceneOverlay.__f_INTERACTING_SHIFT_done = true; }
  static __f_ARROW_HEAD_done = false;
  static get ARROW_HEAD() {
    if (!SceneOverlay.__f_ARROW_HEAD_done) { SceneOverlay.__f_ARROW_HEAD_done = true; SceneOverlay.__f_ARROW_HEAD = new Polygon([0, (-3), 3], [0, (-5), (-5)], 3); }
    return SceneOverlay.__f_ARROW_HEAD;
  }
  static set ARROW_HEAD(v) { SceneOverlay.__f_ARROW_HEAD = v; SceneOverlay.__f_ARROW_HEAD_done = true; }
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "DevToolsPlugin", ctor: () => DevToolsPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SceneOverlay.__clinitDone) return;
    SceneOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.plugin.getZoneBorders().isActive())
    {
      this.renderZoneBorders(graphics);
    }
    if (this.plugin.getMapSquares().isActive())
    {
      this.renderMapSquares(graphics);
    }
    if (this.plugin.getLoadingLines().isActive())
    {
      this.renderLoadingLines(graphics);
    }
    if (this.plugin.getLineOfSight().isActive())
    {
      this.renderLineOfSight(graphics);
    }
    if (this.plugin.getValidMovement().isActive())
    {
      this.renderValidMovement(graphics);
    }
    if (this.plugin.getInteracting().isActive())
    {
      this.renderInteracting(graphics);
    }
    return null;
  }

  renderZoneBorders(graphics) {
    let startX = Constants.CHUNK_SIZE;
    let startZ = Constants.CHUNK_SIZE;
    let endX = (Constants.SCENE_SIZE - Constants.CHUNK_SIZE);
    let endZ = (Constants.SCENE_SIZE - Constants.CHUNK_SIZE);
    graphics.setStroke(new BasicStroke(SceneOverlay.STROKE_WIDTH));
    graphics.setColor(SceneOverlay.CHUNK_BORDER_COLOR);
    let path = new GeneralPath();
    for (let x = startX; (x <= endX); (x += Constants.CHUNK_SIZE))
    {
      let first = true;
      for (let z = startZ; (z <= endZ); (z += Constants.CHUNK_SIZE))
      {
        let lp = new LocalPoint((x << Perspective.LOCAL_COORD_BITS), (z << Perspective.LOCAL_COORD_BITS));
        let p = Perspective.localToCanvas(this.client, lp, this.client.getPlane());
        if ((p != null))
        {
          if (first)
          {
            path.moveTo(p.getX(), p.getY());
            (first = false);
          }
          else
          {
            path.lineTo(p.getX(), p.getY());
          }
        }
      }
    }
    for (let z = startZ; (z <= endZ); (z += Constants.CHUNK_SIZE))
    {
      let first = true;
      for (let x = startX; (x <= endX); (x += Constants.CHUNK_SIZE))
      {
        let lp = new LocalPoint((x << Perspective.LOCAL_COORD_BITS), (z << Perspective.LOCAL_COORD_BITS));
        let p = Perspective.localToCanvas(this.client, lp, this.client.getPlane());
        if ((p != null))
        {
          if (first)
          {
            path.moveTo(p.getX(), p.getY());
            (first = false);
          }
          else
          {
            path.lineTo(p.getX(), p.getY());
          }
        }
      }
    }
    graphics.draw(path);
  }

  renderLoadingLines(graphics) {
    graphics.setStroke(new BasicStroke(SceneOverlay.STROKE_WIDTH));
    graphics.setColor(SceneOverlay.CHUNK_BORDER_COLOR);
    let off = (16 * Perspective.LOCAL_TILE_SIZE);
    let max = (Perspective.SCENE_SIZE * Perspective.LOCAL_TILE_SIZE);
    let points = [new LocalPoint(off, off), new LocalPoint(off, (max - off)), new LocalPoint((max - off), (max - off)), new LocalPoint((max - off), off)];
    for (let i = 0; (i < 4); (i++))
    {
      let lp0 = points[i];
      let lp1 = points[((i + 1) % 4)];
      let p0 = Perspective.localToCanvas(this.client, lp0, this.client.getPlane());
      let p1 = Perspective.localToCanvas(this.client, lp1, this.client.getPlane());
      if (((p0 != null) && (p1 != null)))
      {
        graphics.drawLine(p0.getX(), p0.getY(), p1.getX(), p1.getY());
      }
    }
  }

  renderMapSquares(graphics) {
    let wp = this.client.getLocalPlayer().getWorldLocation();
    let startX = ((Math.trunc((((wp.getX() - SceneOverlay.CULL_CHUNK_BORDERS_RANGE) + SceneOverlay.MAP_SQUARE_SIZE) - 1) / SceneOverlay.MAP_SQUARE_SIZE)) * SceneOverlay.MAP_SQUARE_SIZE);
    let startY = ((Math.trunc((((wp.getY() - SceneOverlay.CULL_CHUNK_BORDERS_RANGE) + SceneOverlay.MAP_SQUARE_SIZE) - 1) / SceneOverlay.MAP_SQUARE_SIZE)) * SceneOverlay.MAP_SQUARE_SIZE);
    let endX = ((Math.trunc((wp.getX() + SceneOverlay.CULL_CHUNK_BORDERS_RANGE) / SceneOverlay.MAP_SQUARE_SIZE)) * SceneOverlay.MAP_SQUARE_SIZE);
    let endY = ((Math.trunc((wp.getY() + SceneOverlay.CULL_CHUNK_BORDERS_RANGE) / SceneOverlay.MAP_SQUARE_SIZE)) * SceneOverlay.MAP_SQUARE_SIZE);
    graphics.setStroke(new BasicStroke(SceneOverlay.STROKE_WIDTH));
    graphics.setColor(SceneOverlay.MAP_SQUARE_COLOR);
    let path = new GeneralPath();
    for (let x = startX; (x <= endX); (x += SceneOverlay.MAP_SQUARE_SIZE))
    {
      let lp1 = LocalPoint.fromWorld(this.client, x, (wp.getY() - SceneOverlay.CULL_CHUNK_BORDERS_RANGE));
      let lp2 = LocalPoint.fromWorld(this.client, x, (wp.getY() + SceneOverlay.CULL_CHUNK_BORDERS_RANGE));
      let first = true;
      for (let y = lp1.getY(); (y <= lp2.getY()); (y += SceneOverlay.LOCAL_TILE_SIZE))
      {
        let p = Perspective.localToCanvas(this.client, new LocalPoint((lp1.getX() - (Math.trunc(SceneOverlay.LOCAL_TILE_SIZE / 2))), (y - (Math.trunc(SceneOverlay.LOCAL_TILE_SIZE / 2)))), this.client.getPlane());
        if ((p != null))
        {
          if (first)
          {
            path.moveTo(p.getX(), p.getY());
            (first = false);
          }
          else
          {
            path.lineTo(p.getX(), p.getY());
          }
        }
      }
    }
    for (let y = startY; (y <= endY); (y += SceneOverlay.MAP_SQUARE_SIZE))
    {
      let lp1 = LocalPoint.fromWorld(this.client, (wp.getX() - SceneOverlay.CULL_CHUNK_BORDERS_RANGE), y);
      let lp2 = LocalPoint.fromWorld(this.client, (wp.getX() + SceneOverlay.CULL_CHUNK_BORDERS_RANGE), y);
      let first = true;
      for (let x = lp1.getX(); (x <= lp2.getX()); (x += SceneOverlay.LOCAL_TILE_SIZE))
      {
        let p = Perspective.localToCanvas(this.client, new LocalPoint((x - (Math.trunc(SceneOverlay.LOCAL_TILE_SIZE / 2))), (lp1.getY() - (Math.trunc(SceneOverlay.LOCAL_TILE_SIZE / 2)))), this.client.getPlane());
        if ((p != null))
        {
          if (first)
          {
            path.moveTo(p.getX(), p.getY());
            (first = false);
          }
          else
          {
            path.lineTo(p.getX(), p.getY());
          }
        }
      }
    }
    graphics.draw(path);
  }

  renderTileIfValidForMovement(graphics, actor, dx, dy) {
    let area = actor.getWorldArea();
    if ((area == null))
    {
      return;
    }
    if (area.canTravelInDirection(this.client.getTopLevelWorldView(), dx, dy))
    {
      let lp = actor.getLocalLocation();
      if ((lp == null))
      {
        return;
      }
      (lp = new LocalPoint(((lp.getX() + (dx * Perspective.LOCAL_TILE_SIZE)) + (Math.trunc(((dx * Perspective.LOCAL_TILE_SIZE) * (area.getWidth() - 1)) / 2))), ((lp.getY() + (dy * Perspective.LOCAL_TILE_SIZE)) + (Math.trunc(((dy * Perspective.LOCAL_TILE_SIZE) * (area.getHeight() - 1)) / 2)))));
      let poly = Perspective.getCanvasTilePoly(this.client, lp);
      if ((poly == null))
      {
        return;
      }
      if ((actor == this.client.getLocalPlayer()))
      {
        OverlayUtil.renderPolygon(graphics, poly, SceneOverlay.LOCAL_VALID_MOVEMENT_COLOR);
      }
      else
      {
        OverlayUtil.renderPolygon(graphics, poly, SceneOverlay.VALID_MOVEMENT_COLOR);
      }
    }
  }

  renderValidMovement(graphics) {
    let player = this.client.getLocalPlayer();
    let npcs = this.client.getNpcs();
    for (const npc of npcs)
    {
      if (((player.getInteracting() != npc) && (npc.getInteracting() != player)))
      {
        continue;
      }
      for (let dx = (-1); (dx <= 1); (dx++))
      {
        for (let dy = (-1); (dy <= 1); (dy++))
        {
          if (((dx == 0) && (dy == 0)))
          {
            continue;
          }
          this.renderTileIfValidForMovement(graphics, npc, dx, dy);
        }
      }
    }
    for (let dx = (-1); (dx <= 1); (dx++))
    {
      for (let dy = (-1); (dy <= 1); (dy++))
      {
        if (((dx == 0) && (dy == 0)))
        {
          continue;
        }
        this.renderTileIfValidForMovement(graphics, player, dx, dy);
      }
    }
  }

  renderTileIfHasLineOfSight(graphics, start, targetX, targetY) {
    let targetLocation = new WorldPoint(targetX, targetY, start.getPlane());
    if (start.hasLineOfSightTo(this.client.getTopLevelWorldView(), targetLocation))
    {
      let lp = LocalPoint.fromWorld(this.client, targetLocation);
      if ((lp == null))
      {
        return;
      }
      let poly = Perspective.getCanvasTilePoly(this.client, lp);
      if ((poly == null))
      {
        return;
      }
      OverlayUtil.renderPolygon(graphics, poly, SceneOverlay.LINE_OF_SIGHT_COLOR);
    }
  }

  renderLineOfSight(graphics) {
    let area = this.client.getLocalPlayer().getWorldArea();
    for (let x = (area.getX() - SceneOverlay.CULL_LINE_OF_SIGHT_RANGE); (x <= (area.getX() + SceneOverlay.CULL_LINE_OF_SIGHT_RANGE)); (x++))
    {
      for (let y = (area.getY() - SceneOverlay.CULL_LINE_OF_SIGHT_RANGE); (y <= (area.getY() + SceneOverlay.CULL_LINE_OF_SIGHT_RANGE)); (y++))
      {
        if (((x == area.getX()) && (y == area.getY())))
        {
          continue;
        }
        this.renderTileIfHasLineOfSight(graphics, area, x, y);
      }
    }
  }

  renderInteracting(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof Graphics2D) return this.renderInteracting$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof Graphics2D) return this.renderInteracting$2(...__args);
    }
  }

  renderInteracting$1(graphics) {
    let tlwv = this.client.getTopLevelWorldView();
    let playerWv = this.client.getLocalPlayer().getWorldView();
    this.renderInteracting(graphics, tlwv.players());
    this.renderInteracting(graphics, tlwv.npcs());
    if ((playerWv != tlwv))
    {
      this.renderInteracting(graphics, playerWv.players());
      this.renderInteracting(graphics, playerWv.npcs());
    }
  }

  renderInteracting$2(graphics, set_) {
    for (const fa of set_)
    {
      let ta = fa.getInteracting();
      if ((ta == null))
      {
        continue;
      }
      let fl = fa.getLocalLocation();
      let fs = Perspective.localToCanvas(this.client, fl, this.client.getPlane(), (Math.trunc(fa.getLogicalHeight() / 2)));
      if ((fs == null))
      {
        continue;
      }
      let fsx = fs.getX();
      let fsy = (fs.getY() - SceneOverlay.INTERACTING_SHIFT);
      let tl = ta.getLocalLocation();
      let ts = Perspective.localToCanvas(this.client, tl, this.client.getPlane(), (Math.trunc(ta.getLogicalHeight() / 2)));
      if ((ts == null))
      {
        continue;
      }
      let tsx = ts.getX();
      let tsy = (ts.getY() - SceneOverlay.INTERACTING_SHIFT);
      graphics.setColor(SceneOverlay.INTERACTING_COLOR);
      graphics.drawLine(fsx, fsy, tsx, tsy);
      let t = new AffineTransform();
      t.translate(tsx, tsy);
      t.rotate((tsx - fsx), (tsy - fsy));
      t.rotate((Math.PI / (-2)));
      let ot = graphics.getTransform();
      graphics.setTransform(t);
      graphics.fill(SceneOverlay.ARROW_HEAD);
      graphics.setTransform(ot);
    }
  }

}

