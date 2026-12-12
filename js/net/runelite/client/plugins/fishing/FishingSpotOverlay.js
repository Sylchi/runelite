import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { FishingSpot } from '../../game/FishingSpot.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ProgressPieComponent } from '../../ui/overlay/components/ProgressPieComponent.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FishingConfig } from './FishingConfig.js';
import { FishingPlugin } from './FishingPlugin.js';
import { MinnowSpot } from './MinnowSpot.js';

export class FishingSpotOverlay extends Overlay {
  static __f_MINNOW_MOVE_done = false;
  static get MINNOW_MOVE() {
    if (!FishingSpotOverlay.__f_MINNOW_MOVE_done) { FishingSpotOverlay.__f_MINNOW_MOVE_done = true; FishingSpotOverlay.__f_MINNOW_MOVE = Duration.ofSeconds(15); }
    return FishingSpotOverlay.__f_MINNOW_MOVE;
  }
  static set MINNOW_MOVE(v) { FishingSpotOverlay.__f_MINNOW_MOVE = v; FishingSpotOverlay.__f_MINNOW_MOVE_done = true; }
  static __f_MINNOW_WARN_done = false;
  static get MINNOW_WARN() {
    if (!FishingSpotOverlay.__f_MINNOW_WARN_done) { FishingSpotOverlay.__f_MINNOW_WARN_done = true; FishingSpotOverlay.__f_MINNOW_WARN = Duration.ofSeconds(3); }
    return FishingSpotOverlay.__f_MINNOW_WARN;
  }
  static set MINNOW_WARN(v) { FishingSpotOverlay.__f_MINNOW_WARN = v; FishingSpotOverlay.__f_MINNOW_WARN_done = true; }
  static __f_ONE_OR_TWO_TICK_AERIAL_FISHING_done = false;
  static get ONE_OR_TWO_TICK_AERIAL_FISHING() {
    if (!FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING_done) { FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING_done = true; FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING = 4; }
    return FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING;
  }
  static set ONE_OR_TWO_TICK_AERIAL_FISHING(v) { FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING = v; FishingSpotOverlay.__f_ONE_OR_TWO_TICK_AERIAL_FISHING_done = true; }
  plugin;
  config;
  client;
  itemManager;
  hidden;

  static __fieldAnns = {
    hidden: { type: "boolean", anns: ["Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    4: [{ type: "FishingPlugin", ctor: () => FishingPlugin }, { type: "FishingConfig", ctor: () => FishingConfig }, { type: "Client" }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(plugin, config, client, itemManager) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.plugin = plugin);
    (this.config = config);
    (this.client = client);
    (this.itemManager = itemManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingSpotOverlay.__clinitDone) return;
    FishingSpotOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.hidden)
    {
      return null;
    }
    let previousSpot = null;
    let previousLocation = null;
    for (const npc of this.plugin.getFishingSpots())
    {
      let spot = FishingSpot.findSpot(npc.getId());
      if ((spot == null))
      {
        continue;
      }
      if (((this.config.onlyCurrentSpot() && (this.plugin.getCurrentSpot() != null)) && (this.plugin.getCurrentSpot() != spot)))
      {
        continue;
      }
      if (((previousSpot == spot) && __eq(previousLocation, npc.getWorldLocation())))
      {
        continue;
      }
      let color;
      if ((npc.getGraphic() == SpotanimID.MINNOW_FISHING_FLYINGFISH))
      {
        (color = this.config.getMinnowsOverlayColor());
      }
      else
      if (((spot == FishingSpot.COMMON_TENCH) && (npc.getWorldLocation().distanceTo2D(this.client.getLocalPlayer().getWorldLocation()) <= FishingSpotOverlay.ONE_OR_TWO_TICK_AERIAL_FISHING)))
      {
        (color = this.config.getAerialOverlayColor());
      }
      else
      if (((spot == FishingSpot.HARPOONFISH) && (npc.getId() == NpcID.TEMPOROSS_HARPOONFISH_FISHINGSPOT_SPECIAL)))
      {
        (color = this.config.getHarpoonfishOverlayColor());
      }
      else
      {
        (color = this.config.getOverlayColor());
      }
      if (((spot == FishingSpot.MINNOW) && this.config.showMinnowOverlay()))
      {
        let minnowSpot = this.plugin.getMinnowSpots().get_(npc.getIndex());
        if ((minnowSpot != null))
        {
          let millisLeft = (FishingSpotOverlay.MINNOW_MOVE.toMillis() - Duration.between(minnowSpot.getTime(), Instant.now()).toMillis());
          if ((millisLeft < FishingSpotOverlay.MINNOW_WARN.toMillis()))
          {
            (color = Color.ORANGE);
          }
          let localPoint = npc.getLocalLocation();
          let location = Perspective.localToCanvas(this.client, localPoint, this.client.getPlane());
          if ((location != null))
          {
            let pie = new ProgressPieComponent();
            pie.setFill(color);
            pie.setBorderColor(color);
            pie.setPosition(location);
            pie.setProgress((millisLeft / FishingSpotOverlay.MINNOW_MOVE.toMillis()));
            pie.render(graphics);
          }
        }
      }
      if (this.config.showSpotTiles())
      {
        let poly = npc.getCanvasTilePoly();
        if ((poly != null))
        {
          OverlayUtil.renderPolygon(graphics, poly, color.darker());
        }
      }
      if (this.config.showSpotIcons())
      {
        let fishImage = this.itemManager.getImage(spot.getFishSpriteId());
        if (((spot == FishingSpot.COMMON_TENCH) && (npc.getWorldLocation().distanceTo2D(this.client.getLocalPlayer().getWorldLocation()) <= FishingSpotOverlay.ONE_OR_TWO_TICK_AERIAL_FISHING)))
        {
          (fishImage = ImageUtil.outlineImage(this.itemManager.getImage(spot.getFishSpriteId()), color));
        }
        if ((fishImage != null))
        {
          let imageLocation = npc.getCanvasImageLocation(fishImage, npc.getLogicalHeight());
          if ((imageLocation != null))
          {
            OverlayUtil.renderImageLocation(graphics, imageLocation, fishImage);
          }
        }
      }
      if (this.config.showSpotNames())
      {
        let text = spot.getName();
        let textLocation = npc.getCanvasTextLocation(graphics, text, (npc.getLogicalHeight() + 40));
        if ((textLocation != null))
        {
          OverlayUtil.renderTextLocation(graphics, textLocation, text, color.darker());
        }
      }
      (previousSpot = spot);
      (previousLocation = npc.getWorldLocation());
    }
    return null;
  }

}

