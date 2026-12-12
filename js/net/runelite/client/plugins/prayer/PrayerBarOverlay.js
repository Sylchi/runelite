import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerFlickLocation } from './PrayerFlickLocation.js';
import { PrayerPlugin } from './PrayerPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { Skill } from '../../../api/Skill.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { PrayerConfig } from './PrayerConfig.js';

export class PrayerBarOverlay extends Overlay {
  static __f_BAR_FILL_COLOR_done = false;
  static get BAR_FILL_COLOR() {
    if (!PrayerBarOverlay.__f_BAR_FILL_COLOR_done) { PrayerBarOverlay.__f_BAR_FILL_COLOR_done = true; PrayerBarOverlay.__f_BAR_FILL_COLOR = new Color(0, 149, 151); }
    return PrayerBarOverlay.__f_BAR_FILL_COLOR;
  }
  static set BAR_FILL_COLOR(v) { PrayerBarOverlay.__f_BAR_FILL_COLOR = v; PrayerBarOverlay.__f_BAR_FILL_COLOR_done = true; }
  static __f_BAR_BG_COLOR_done = false;
  static get BAR_BG_COLOR() {
    if (!PrayerBarOverlay.__f_BAR_BG_COLOR_done) { PrayerBarOverlay.__f_BAR_BG_COLOR_done = true; PrayerBarOverlay.__f_BAR_BG_COLOR = Color.black; }
    return PrayerBarOverlay.__f_BAR_BG_COLOR;
  }
  static set BAR_BG_COLOR(v) { PrayerBarOverlay.__f_BAR_BG_COLOR = v; PrayerBarOverlay.__f_BAR_BG_COLOR_done = true; }
  static __f_PRAYER_BAR_SIZE_done = false;
  static get PRAYER_BAR_SIZE() {
    if (!PrayerBarOverlay.__f_PRAYER_BAR_SIZE_done) { PrayerBarOverlay.__f_PRAYER_BAR_SIZE_done = true; PrayerBarOverlay.__f_PRAYER_BAR_SIZE = new Dimension(30, 5); }
    return PrayerBarOverlay.__f_PRAYER_BAR_SIZE;
  }
  static set PRAYER_BAR_SIZE(v) { PrayerBarOverlay.__f_PRAYER_BAR_SIZE = v; PrayerBarOverlay.__f_PRAYER_BAR_SIZE_done = true; }
  static __f_HD_PRAYER_BAR_PADDING_done = false;
  static get HD_PRAYER_BAR_PADDING() {
    if (!PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING_done) { PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING_done = true; PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING = 1; }
    return PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING;
  }
  static set HD_PRAYER_BAR_PADDING(v) { PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING = v; PrayerBarOverlay.__f_HD_PRAYER_BAR_PADDING_done = true; }
  static __f_HD_FRONT_BAR_done = false;
  static get HD_FRONT_BAR() {
    if (!PrayerBarOverlay.__f_HD_FRONT_BAR_done) { PrayerBarOverlay.__f_HD_FRONT_BAR_done = true; PrayerBarOverlay.__f_HD_FRONT_BAR = ImageUtil.loadImageResource((PrayerPlugin).class, "front.png"); }
    return PrayerBarOverlay.__f_HD_FRONT_BAR;
  }
  static set HD_FRONT_BAR(v) { PrayerBarOverlay.__f_HD_FRONT_BAR = v; PrayerBarOverlay.__f_HD_FRONT_BAR_done = true; }
  static __f_HD_BACK_BAR_done = false;
  static get HD_BACK_BAR() {
    if (!PrayerBarOverlay.__f_HD_BACK_BAR_done) { PrayerBarOverlay.__f_HD_BACK_BAR_done = true; PrayerBarOverlay.__f_HD_BACK_BAR = ImageUtil.loadImageResource((PrayerPlugin).class, "back.png"); }
    return PrayerBarOverlay.__f_HD_BACK_BAR;
  }
  static set HD_BACK_BAR(v) { PrayerBarOverlay.__f_HD_BACK_BAR = v; PrayerBarOverlay.__f_HD_BACK_BAR_done = true; }
  client;
  config;
  plugin;
  showingPrayerBar;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PrayerConfig", ctor: () => PrayerConfig }, { type: "PrayerPlugin", ctor: () => PrayerPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_HIGH);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerBarOverlay.__clinitDone) return;
    PrayerBarOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.showingPrayerBar) || (!this.config.showPrayerBar())))
    {
      return null;
    }
    let local = this.client.getLocalPlayer();
    if ((local == null))
    {
      return null;
    }
    let coord = local.getLocalLocation();
    let actorHeight = ((local.getLogicalHeight() + local.getAnimationHeightOffset()) + 10);
    let actorY = Perspective.getFootprintTileHeight(this.client, coord, local.getWorldView().getPlane(), local.getFootprintSize());
    let canvasPoint = Perspective.localToCanvas(this.client, local.getWorldView().getId(), coord.getX(), coord.getY(), (actorY - actorHeight));
    if ((canvasPoint == null))
    {
      return null;
    }
    let ratio = (this.client.getBoostedSkillLevel(Skill.PRAYER) / this.client.getRealSkillLevel(Skill.PRAYER));
    if (this.client.getSpriteOverrides().containsKey(SpriteID.StandardHealth30.FRONT))
    {
      let barWidth = PrayerBarOverlay.HD_FRONT_BAR.getWidth();
      let barHeight = PrayerBarOverlay.HD_FRONT_BAR.getHeight();
      let barX = (canvasPoint.getX() - (Math.trunc(barWidth / 2)));
      let barY = canvasPoint.getY();
      let progressFill = ((Math.ceil(Math.max((PrayerBarOverlay.HD_PRAYER_BAR_PADDING * 2), Math.min((barWidth * ratio), barWidth)))) | 0);
      graphics.drawImage(PrayerBarOverlay.HD_BACK_BAR, barX, barY, barWidth, barHeight, null);
      graphics.drawImage(PrayerBarOverlay.HD_FRONT_BAR.getSubimage(0, 0, progressFill, barHeight), barX, barY, progressFill, barHeight, null);
      if (((this.plugin.isPrayersActive() || this.config.prayerFlickAlwaysOn()) && (__eq(this.config.prayerFlickLocation(), PrayerFlickLocation.PRAYER_BAR) || __eq(this.config.prayerFlickLocation(), PrayerFlickLocation.BOTH))))
      {
        let t = this.plugin.getTickProgress();
        let halfBarWidth = ((Math.trunc(barWidth / 2)) - PrayerBarOverlay.HD_PRAYER_BAR_PADDING);
        let xOffset = (((((-Math.cos(t)) * halfBarWidth)) | 0) + halfBarWidth);
        graphics.setColor(this.config.prayerFlickColor());
        graphics.fillRect((barX + xOffset), (barY + PrayerBarOverlay.HD_PRAYER_BAR_PADDING), 1, (barHeight - (PrayerBarOverlay.HD_PRAYER_BAR_PADDING * 2)));
      }
      return null;
    }
    let barX = (canvasPoint.getX() - 15);
    let barY = canvasPoint.getY();
    let barWidth = PrayerBarOverlay.PRAYER_BAR_SIZE.width;
    let barHeight = PrayerBarOverlay.PRAYER_BAR_SIZE.height;
    let progressFill = ((Math.ceil(Math.min((barWidth * ratio), barWidth))) | 0);
    graphics.setColor(PrayerBarOverlay.BAR_BG_COLOR);
    graphics.fillRect(barX, barY, barWidth, barHeight);
    graphics.setColor(PrayerBarOverlay.BAR_FILL_COLOR);
    graphics.fillRect(barX, barY, progressFill, barHeight);
    if (((this.plugin.isPrayersActive() || this.config.prayerFlickAlwaysOn()) && (__eq(this.config.prayerFlickLocation(), PrayerFlickLocation.PRAYER_BAR) || __eq(this.config.prayerFlickLocation(), PrayerFlickLocation.BOTH))))
    {
      let t = this.plugin.getTickProgress();
      let xOffset = ((((((-Math.cos(t)) * barWidth) / 2)) | 0) + (Math.trunc(barWidth / 2)));
      graphics.setColor(this.config.prayerFlickColor());
      graphics.fillRect((barX + xOffset), barY, 1, barHeight);
    }
    return null;
  }

  onTick() {
    let localPlayer = this.client.getLocalPlayer();
    (this.showingPrayerBar = true);
    if ((localPlayer == null))
    {
      (this.showingPrayerBar = false);
      return;
    }
    if ((this.config.hideIfNotPraying() && (!this.plugin.isPrayersActive())))
    {
      (this.showingPrayerBar = false);
      return;
    }
    if ((this.config.hideIfOutOfCombat() && (localPlayer.getHealthScale() == (-1))))
    {
      (this.showingPrayerBar = false);
    }
  }

}

