import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { Skill } from '../../../api/Skill.js';
import { WallObject } from '../../../api/WallObject.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { MotherlodeConfig } from './MotherlodeConfig.js';
import { MotherlodePlugin } from './MotherlodePlugin.js';

export class MotherlodeSceneOverlay extends Overlay {
  static __f_MAX_DISTANCE_done = false;
  static get MAX_DISTANCE() {
    if (!MotherlodeSceneOverlay.__f_MAX_DISTANCE_done) { MotherlodeSceneOverlay.__f_MAX_DISTANCE_done = true; MotherlodeSceneOverlay.__f_MAX_DISTANCE = 2350; }
    return MotherlodeSceneOverlay.__f_MAX_DISTANCE;
  }
  static set MAX_DISTANCE(v) { MotherlodeSceneOverlay.__f_MAX_DISTANCE = v; MotherlodeSceneOverlay.__f_MAX_DISTANCE_done = true; }
  static __f_IMAGE_Z_OFFSET_done = false;
  static get IMAGE_Z_OFFSET() {
    if (!MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET_done) { MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET_done = true; MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET = 20; }
    return MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET;
  }
  static set IMAGE_Z_OFFSET(v) { MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET = v; MotherlodeSceneOverlay.__f_IMAGE_Z_OFFSET_done = true; }
  client;
  plugin;
  config;
  miningIcon;
  hammerIcon;

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "MotherlodePlugin", ctor: () => MotherlodePlugin }, { type: "MotherlodeConfig", ctor: () => MotherlodeConfig }, { type: "SkillIconManager", ctor: () => SkillIconManager }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(client, plugin, config, iconManager, itemManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.miningIcon = iconManager.getSkillImage(Skill.MINING));
    (this.hammerIcon = itemManager.getImage(ItemID.HAMMER));
  }

  static __clinitDone = false;
  static __clinit() {
    if (MotherlodeSceneOverlay.__clinitDone) return;
    MotherlodeSceneOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.isInMlm()))
    {
      return null;
    }
    let local = this.client.getLocalPlayer();
    this.renderTiles(graphics, local);
    return null;
  }

  renderTiles(graphics, local) {
    let localLocation = local.getLocalLocation();
    if (this.config.showVeins())
    {
      for (const vein of this.plugin.getVeins())
      {
        let location = vein.getLocalLocation();
        if ((localLocation.distanceTo(location) <= MotherlodeSceneOverlay.MAX_DISTANCE))
        {
          if ((this.plugin.isUpstairs(localLocation) == this.plugin.isUpstairs(vein.getLocalLocation())))
          {
            this.renderVein(graphics, vein);
          }
        }
      }
    }
    if (this.config.showRockFalls())
    {
      for (const rock of this.plugin.getRocks())
      {
        let location = rock.getLocalLocation();
        if ((localLocation.distanceTo(location) <= MotherlodeSceneOverlay.MAX_DISTANCE))
        {
          this.renderRock(graphics, rock);
        }
      }
    }
    if (this.config.showBrokenStruts())
    {
      for (const brokenStrut of this.plugin.getBrokenStruts())
      {
        let location = brokenStrut.getLocalLocation();
        if ((localLocation.distanceTo(location) <= MotherlodeSceneOverlay.MAX_DISTANCE))
        {
          this.renderBrokenStrut(graphics, brokenStrut);
        }
      }
    }
  }

  renderVein(graphics, vein) {
    let canvasLoc = Perspective.getCanvasImageLocation(this.client, vein.getLocalLocation(), this.miningIcon, 150);
    if ((canvasLoc != null))
    {
      graphics.drawImage(this.miningIcon, canvasLoc.getX(), canvasLoc.getY(), null);
    }
  }

  renderRock(graphics, rock) {
    let poly = Perspective.getCanvasTilePoly(this.client, rock.getLocalLocation());
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, Color.red);
    }
  }

  renderBrokenStrut(graphics, brokenStrut) {
    let poly = Perspective.getCanvasTilePoly(this.client, brokenStrut.getLocalLocation());
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, Color.red);
      OverlayUtil.renderImageLocation(this.client, graphics, brokenStrut.getLocalLocation(), this.hammerIcon, MotherlodeSceneOverlay.IMAGE_Z_OFFSET);
    }
  }

}

