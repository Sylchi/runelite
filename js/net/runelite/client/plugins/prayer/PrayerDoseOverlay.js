import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Point } from '../../../api/Point.js';
import { Skill } from '../../../api/Skill.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { PrayerConfig } from './PrayerConfig.js';
import { PrayerPlugin } from './PrayerPlugin.js';

export class PrayerDoseOverlay extends Overlay {
  static __f_PULSE_TIME_done = false;
  static get PULSE_TIME() {
    if (!PrayerDoseOverlay.__f_PULSE_TIME_done) { PrayerDoseOverlay.__f_PULSE_TIME_done = true; PrayerDoseOverlay.__f_PULSE_TIME = (2 * Constants.GAME_TICK_LENGTH); }
    return PrayerDoseOverlay.__f_PULSE_TIME;
  }
  static set PULSE_TIME(v) { PrayerDoseOverlay.__f_PULSE_TIME = v; PrayerDoseOverlay.__f_PULSE_TIME_done = true; }
  static __f_DARKEN_FACTOR_done = false;
  static get DARKEN_FACTOR() {
    if (!PrayerDoseOverlay.__f_DARKEN_FACTOR_done) { PrayerDoseOverlay.__f_DARKEN_FACTOR_done = true; PrayerDoseOverlay.__f_DARKEN_FACTOR = 0.36078; }
    return PrayerDoseOverlay.__f_DARKEN_FACTOR;
  }
  static set DARKEN_FACTOR(v) { PrayerDoseOverlay.__f_DARKEN_FACTOR = v; PrayerDoseOverlay.__f_DARKEN_FACTOR_done = true; }
  client;
  plugin;
  config;
  tooltipManager;
  startOfLastTick = Instant.now();
  trackTick = true;
  restoreAmount = 0;

  static __fieldAnns = {
    restoreAmount: { type: "int", anns: ["Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "TooltipManager", ctor: () => TooltipManager }, { type: "PrayerPlugin", ctor: () => PrayerPlugin }, { type: "PrayerConfig", ctor: () => PrayerConfig }],
  };

  constructor(client, tooltipManager, plugin, config) {
    super(...arguments);
    (this.client = client);
    (this.tooltipManager = tooltipManager);
    (this.plugin = plugin);
    (this.config = config);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerDoseOverlay.__clinitDone) return;
    PrayerDoseOverlay.__clinitDone = true;
  }

  onTick() {
    if (this.trackTick)
    {
      (this.startOfLastTick = Instant.now());
      (this.trackTick = false);
    }
    else
    {
      (this.trackTick = true);
    }
  }

  render(graphics) {
    let xpOrb = this.client.getWidget(InterfaceID.Orbs.PRAYERBUTTON);
    if (((xpOrb == null) || xpOrb.isHidden()))
    {
      (xpOrb = this.client.getWidget(InterfaceID.OrbsNomap.PRAYERBUTTON));
    }
    if (((xpOrb == null) || xpOrb.isHidden()))
    {
      return null;
    }
    let bounds = xpOrb.getBounds();
    if ((bounds.getX() <= 0))
    {
      return null;
    }
    let mousePosition = this.client.getMouseCanvasPosition();
    if ((this.config.showPrayerStatistics() && bounds.contains(mousePosition.getX(), mousePosition.getY())))
    {
      let sb = new StringBuilder();
      if (this.config.replaceOrbText())
      {
        sb.append("Prayer points remaining: ").append(this.client.getBoostedSkillLevel(Skill.PRAYER));
      }
      else
      {
        sb.append("Time Remaining: ").append(this.plugin.getEstimatedTimeRemaining(false));
      }
      sb.append("</br>").append("Prayer Bonus: ").append(this.plugin.getPrayerBonus());
      this.tooltipManager.add(new Tooltip(sb.toString()));
    }
    if (((!this.config.showPrayerDoseIndicator()) || (this.restoreAmount == 0)))
    {
      return null;
    }
    let currentPrayer = this.client.getBoostedSkillLevel(Skill.PRAYER);
    let maxPrayer = this.client.getRealSkillLevel(Skill.PRAYER);
    let prayerPointsMissing = (maxPrayer - currentPrayer);
    if (((prayerPointsMissing <= 0) || (prayerPointsMissing < this.restoreAmount)))
    {
      return null;
    }
    let orbInnerSize = ((bounds.getHeight()) | 0);
    let orbInnerX = (((bounds.getX() + 24)) | 0);
    let orbInnerY = (((bounds.getY() - 1)) | 0);
    let timeSinceLastTick = Duration.between(this.startOfLastTick, Instant.now()).toMillis();
    let tickProgress = Math.min((Math.trunc(timeSinceLastTick / PrayerDoseOverlay.PULSE_TIME)), 1);
    let t = (tickProgress * Math.PI);
    let startColor = this.config.prayerDoseOrbStartColor();
    graphics.setColor(ColorUtil.colorLerp(startColor, PrayerDoseOverlay.endColor(startColor), Math.sin(t)));
    graphics.setStroke(new BasicStroke(2));
    graphics.drawOval(orbInnerX, orbInnerY, orbInnerSize, orbInnerSize);
    return null;
  }

  static endColor(start) {
    PrayerDoseOverlay.__clinit();
    return new Color(Math.max((((start.getRed() * PrayerDoseOverlay.DARKEN_FACTOR)) | 0), 0), Math.max((((start.getGreen() * PrayerDoseOverlay.DARKEN_FACTOR)) | 0), 0), Math.max((((start.getBlue() * PrayerDoseOverlay.DARKEN_FACTOR)) | 0), 0), start.getAlpha());
  }

}

