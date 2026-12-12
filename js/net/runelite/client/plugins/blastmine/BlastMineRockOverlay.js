import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { BlastMinePlugin } from './BlastMinePlugin.js';
import { BlastMinePluginConfig } from './BlastMinePluginConfig.js';
import { BlastMineRock } from './BlastMineRock.js';

export class BlastMineRockOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!BlastMineRockOverlay.__f_MAX_DISTANCE_done) { BlastMineRockOverlay.__f_MAX_DISTANCE_done = true; BlastMineRockOverlay.__f_MAX_DISTANCE = 16; }
    return BlastMineRockOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { BlastMineRockOverlay.__f_MAX_DISTANCE = v; BlastMineRockOverlay.__f_MAX_DISTANCE_done = true; }
  static __f_WARNING_DISTANCE_done = false;
  static get WARNING_DISTANCE() {
    if (!BlastMineRockOverlay.__f_WARNING_DISTANCE_done) { BlastMineRockOverlay.__f_WARNING_DISTANCE_done = true; BlastMineRockOverlay.__f_WARNING_DISTANCE = 1; }
    return BlastMineRockOverlay.__f_WARNING_DISTANCE;
  }
  static set WARNING_DISTANCE(v) { BlastMineRockOverlay.__f_WARNING_DISTANCE = v; BlastMineRockOverlay.__f_WARNING_DISTANCE_done = true; }
  static __f_WALL_OBJECTS_done = false;
  static get WALL_OBJECTS() {
    if (!BlastMineRockOverlay.__f_WALL_OBJECTS_done) { BlastMineRockOverlay.__f_WALL_OBJECTS_done = true; BlastMineRockOverlay.__f_WALL_OBJECTS = ImmutableSet.of_(ObjectID.BLAST_MINING_WALL_TYPE_TWO, ObjectID.BLAST_MINING_WALL_TYPE_THREE, ObjectID.BLAST_MINING_WALL_TYPE_FIVE, ObjectID.BLAST_MINING_ROOF_START_01, ObjectID.BLAST_MINING_ROOF_START_02, ObjectID.BLAST_MINING_ROOF_FOR_TYPE_2_01, ObjectID.BLAST_MINING_ROOF_FOR_TYPE_2_02, ObjectID.BLAST_MINING_ROOF_FOR_TYPE_2_03, ObjectID.BLAST_MINING_ROOF_FOR_TYPE_3_01, ObjectID.BLAST_MINING_WALL_01, ObjectID.BLAST_MINING_WALL_02, ObjectID.BLAST_MINING_WALL_CHISELED_01, ObjectID.BLAST_MINING_WALL_CHISELED_02, ObjectID.BLAST_MINING_WALL_POT_01, ObjectID.BLAST_MINING_WALL_POT_02, ObjectID.BLAST_MINING_WALL_BURNING_01, ObjectID.BLAST_MINING_WALL_BURNING_02, ObjectID.BLAST_MINING_WALL_DESTROYED_01, ObjectID.BLAST_MINING_WALL_DESTROYED_02); }
    return BlastMineRockOverlay.__f_WALL_OBJECTS;
  }
  static set WALL_OBJECTS(v) { BlastMineRockOverlay.__f_WALL_OBJECTS = v; BlastMineRockOverlay.__f_WALL_OBJECTS_done = true; }
  client;
  plugin;
  config;
  chiselIcon;
  dynamiteIcon;
  tinderboxIcon;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "BlastMinePlugin", ctor: () => BlastMinePlugin }, { type: "BlastMinePluginConfig", ctor: () => BlastMinePluginConfig }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, plugin, config, itemManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.chiselIcon = itemManager.getImage(ItemID.CHISEL));
    (this.dynamiteIcon = itemManager.getImage(ItemID.LOVAKENGJ_DYNAMITE_FUSED));
    (this.tinderboxIcon = itemManager.getImage(ItemID.TINDERBOX));
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMineRockOverlay.__clinitDone) return;
    BlastMineRockOverlay.__clinitDone = true;
  }

  render(graphics) {
    let rocks = this.plugin.getRocks();
    if (__isEmpty(rocks))
    {
      return null;
    }
    let tiles = this.client.getScene().getTiles();
    for (const rock of rocks.values())
    {
      if (((rock.getGameObject().getCanvasLocation() == null) || (rock.getGameObject().getWorldLocation().distanceTo(this.client.getLocalPlayer().getWorldLocation()) > BlastMineRockOverlay.MAX_DISTANCE)))
      {
        continue;
      }
      switch (rock.getType()) {
        case (typeof NORMAL === 'undefined' ? null : NORMAL):
        case (typeof CHISELED === 'undefined' ? null : CHISELED):
        case (typeof LOADED === 'undefined' ? null : LOADED):
        case (typeof LIT === 'undefined' ? null : LIT):
      }
    }
    return null;
  }

  drawIconOnRock(graphics, rock, icon) {
    if ((!this.config.showRockIconOverlay()))
    {
      return;
    }
    let loc = Perspective.getCanvasImageLocation(this.client, rock.getGameObject().getLocalLocation(), icon, 150);
    if ((loc != null))
    {
      graphics.drawImage(icon, loc.getX(), loc.getY(), null);
    }
  }

  drawTimerOnRock(graphics, rock, color) {
    if ((!this.config.showTimerOverlay()))
    {
      return;
    }
    let loc = Perspective.localToCanvas(this.client, rock.getGameObject().getLocalLocation(), rock.getGameObject().getPlane(), 150);
    if ((loc != null))
    {
      let timeLeft = (1 - rock.getRemainingFuseTimeRelative());
      let pie = new ProgressPieComponent();
      pie.setFill(color);
      pie.setBorderColor(color);
      pie.setPosition(loc);
      pie.setProgress(timeLeft);
      pie.render(graphics);
    }
  }

  drawAreaWarning(graphics, rock, color, tiles) {
    if ((!this.config.showWarningOverlay()))
    {
      return;
    }
    let z = this.client.getPlane();
    let x = (Math.trunc(rock.getGameObject().getLocalLocation().getX() / Perspective.LOCAL_TILE_SIZE));
    let y = (Math.trunc(rock.getGameObject().getLocalLocation().getY() / Perspective.LOCAL_TILE_SIZE));
    let orientation = tiles[z][x][y].getWallObject().getOrientationA();
    switch (orientation) {
      case 1:
      case 4:
      case 8:
      default:
    }
    for (let i = (-BlastMineRockOverlay.WARNING_DISTANCE); (i <= BlastMineRockOverlay.WARNING_DISTANCE); (i++))
    {
      for (let j = (-BlastMineRockOverlay.WARNING_DISTANCE); (j <= BlastMineRockOverlay.WARNING_DISTANCE); (j++))
      {
        let gameObject = tiles[z][(x + i)][(y + j)].getGameObjects()[0];
        if (((gameObject == null) || (!BlastMineRockOverlay.WALL_OBJECTS.contains(gameObject.getId()))))
        {
          let localTile = new LocalPoint((((x + i) * Perspective.LOCAL_TILE_SIZE) + (Math.trunc(Perspective.LOCAL_TILE_SIZE / 2))), (((y + j) * Perspective.LOCAL_TILE_SIZE) + (Math.trunc(Perspective.LOCAL_TILE_SIZE / 2))));
          let poly = Perspective.getCanvasTilePoly(this.client, localTile);
          if ((poly != null))
          {
            graphics.setColor(ColorUtil.colorWithAlpha(color, (((color.getAlpha() / 2.5)) | 0)));
            graphics.fillPolygon(poly);
          }
        }
      }
    }
  }

}

