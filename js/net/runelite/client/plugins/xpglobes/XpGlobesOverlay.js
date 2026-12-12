import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { Point } from '../../../api/Point.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { SkillColor } from '../../ui/SkillColor.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../ui/overlay/components/PanelComponent.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { XpGlobe } from './XpGlobe.js';
import { XpGlobesConfig } from './XpGlobesConfig.js';
import { XpGlobesPlugin } from './XpGlobesPlugin.js';

export class XpGlobesOverlay extends Overlay {
  static __f_MINIMUM_STEP_done = false;
  static get MINIMUM_STEP() {
    if (!XpGlobesOverlay.__f_MINIMUM_STEP_done) { XpGlobesOverlay.__f_MINIMUM_STEP_done = true; XpGlobesOverlay.__f_MINIMUM_STEP = 10; }
    return XpGlobesOverlay.__f_MINIMUM_STEP;
  }
  static set MINIMUM_STEP(v) { XpGlobesOverlay.__f_MINIMUM_STEP = v; XpGlobesOverlay.__f_MINIMUM_STEP_done = true; }
  static __f_PROGRESS_RADIUS_START_done = false;
  static get PROGRESS_RADIUS_START() {
    if (!XpGlobesOverlay.__f_PROGRESS_RADIUS_START_done) { XpGlobesOverlay.__f_PROGRESS_RADIUS_START_done = true; XpGlobesOverlay.__f_PROGRESS_RADIUS_START = 90; }
    return XpGlobesOverlay.__f_PROGRESS_RADIUS_START;
  }
  static set PROGRESS_RADIUS_START(v) { XpGlobesOverlay.__f_PROGRESS_RADIUS_START = v; XpGlobesOverlay.__f_PROGRESS_RADIUS_START_done = true; }
  static __f_PROGRESS_RADIUS_REMAINDER_done = false;
  static get PROGRESS_RADIUS_REMAINDER() {
    if (!XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER_done) { XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER_done = true; XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER = 0; }
    return XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER;
  }
  static set PROGRESS_RADIUS_REMAINDER(v) { XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER = v; XpGlobesOverlay.__f_PROGRESS_RADIUS_REMAINDER_done = true; }
  static __f_PROGRESS_BACKGROUND_SIZE_done = false;
  static get PROGRESS_BACKGROUND_SIZE() {
    if (!XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE_done) { XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE_done = true; XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE = 5; }
    return XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE;
  }
  static set PROGRESS_BACKGROUND_SIZE(v) { XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE = v; XpGlobesOverlay.__f_PROGRESS_BACKGROUND_SIZE_done = true; }
  static __f_TOOLTIP_RECT_SIZE_X_done = false;
  static get TOOLTIP_RECT_SIZE_X() {
    if (!XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X_done) { XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X_done = true; XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X = 150; }
    return XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X;
  }
  static set TOOLTIP_RECT_SIZE_X(v) { XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X = v; XpGlobesOverlay.__f_TOOLTIP_RECT_SIZE_X_done = true; }
  static __f_DARK_OVERLAY_COLOR_done = false;
  static get DARK_OVERLAY_COLOR() {
    if (!XpGlobesOverlay.__f_DARK_OVERLAY_COLOR_done) { XpGlobesOverlay.__f_DARK_OVERLAY_COLOR_done = true; XpGlobesOverlay.__f_DARK_OVERLAY_COLOR = new Color(0, 0, 0, 180); }
    return XpGlobesOverlay.__f_DARK_OVERLAY_COLOR;
  }
  static set DARK_OVERLAY_COLOR(v) { XpGlobesOverlay.__f_DARK_OVERLAY_COLOR = v; XpGlobesOverlay.__f_DARK_OVERLAY_COLOR_done = true; }
  static __f_FLIP_ACTION_done = false;
  static get FLIP_ACTION() {
    if (!XpGlobesOverlay.__f_FLIP_ACTION_done) { XpGlobesOverlay.__f_FLIP_ACTION_done = true; XpGlobesOverlay.__f_FLIP_ACTION = "Flip"; }
    return XpGlobesOverlay.__f_FLIP_ACTION;
  }
  static set FLIP_ACTION(v) { XpGlobesOverlay.__f_FLIP_ACTION = v; XpGlobesOverlay.__f_FLIP_ACTION_done = true; }
  static __f_GLOBE_ICON_RATIO_done = false;
  static get GLOBE_ICON_RATIO() {
    if (!XpGlobesOverlay.__f_GLOBE_ICON_RATIO_done) { XpGlobesOverlay.__f_GLOBE_ICON_RATIO_done = true; XpGlobesOverlay.__f_GLOBE_ICON_RATIO = 0.65; }
    return XpGlobesOverlay.__f_GLOBE_ICON_RATIO;
  }
  static set GLOBE_ICON_RATIO(v) { XpGlobesOverlay.__f_GLOBE_ICON_RATIO = v; XpGlobesOverlay.__f_GLOBE_ICON_RATIO_done = true; }
  client;
  plugin;
  config;
  xpTrackerService;
  tooltipManager;
  iconManager;
  xpTooltip = new Tooltip(new PanelComponent());

  static __ctorParams = {
    6: [{ type: "Client" }, { type: "XpGlobesPlugin", ctor: () => XpGlobesPlugin }, { type: "XpGlobesConfig", ctor: () => XpGlobesConfig }, { type: "XpTrackerService" }, { type: "SkillIconManager", ctor: () => SkillIconManager }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(client, plugin, config, xpTrackerService, iconManager, tooltipManager) {
    super(this.plugin);
    (this.iconManager = iconManager);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.xpTrackerService = xpTrackerService);
    (this.tooltipManager = tooltipManager);
    this.xpTooltip.getComponent().setPreferredSize(new Dimension(XpGlobesOverlay.TOOLTIP_RECT_SIZE_X, 0));
    setPosition(OverlayPosition.TOP_CENTER);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "XP Globes overlay");
    addMenuEntry(RUNELITE_OVERLAY, XpGlobesOverlay.FLIP_ACTION, "XP Globes overlay", (e) => config.setAlignOrbsVertically((!config.alignOrbsVertically())));
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpGlobesOverlay.__clinitDone) return;
    XpGlobesOverlay.__clinitDone = true;
  }

  render(graphics) {
    let xpGlobes = this.plugin.getXpGlobes();
    let queueSize = xpGlobes.size();
    if ((queueSize == 0))
    {
      return null;
    }
    let progressArcOffset = ((Math.ceil((Math.max(XpGlobesOverlay.PROGRESS_BACKGROUND_SIZE, this.config.progressArcStrokeWidth()) / 2))) | 0);
    let curDrawPosition = progressArcOffset;
    for (const xpGlobe of xpGlobes)
    {
      let startXp = this.xpTrackerService.getStartGoalXp(xpGlobe.getSkill());
      let goalXp = this.xpTrackerService.getEndGoalXp(xpGlobe.getSkill());
      if (this.config.alignOrbsVertically())
      {
        this.renderProgressCircle(graphics, xpGlobe, startXp, goalXp, progressArcOffset, curDrawPosition, getBounds());
      }
      else
      {
        this.renderProgressCircle(graphics, xpGlobe, startXp, goalXp, curDrawPosition, progressArcOffset, getBounds());
      }
      (curDrawPosition += (XpGlobesOverlay.MINIMUM_STEP + this.config.xpOrbSize()));
    }
    let markersLength = ((queueSize * (this.config.xpOrbSize() + progressArcOffset)) + (XpGlobesOverlay.MINIMUM_STEP * (queueSize - 1)));
    if (this.config.alignOrbsVertically())
    {
      return new Dimension((this.config.xpOrbSize() + (progressArcOffset * 2)), markersLength);
    }
    else
    {
      return new Dimension(markersLength, (this.config.xpOrbSize() + (progressArcOffset * 2)));
    }
  }

  getSkillProgress(startXp, currentXp, goalXp) {
    let xpGained = (currentXp - startXp);
    let xpGoal = (goalXp - startXp);
    return ((Math.trunc(xpGained / xpGoal)) * 100);
  }

  getSkillProgressRadius(startXp, currentXp, goalXp) {
    return (-(3.6 * this.getSkillProgress(startXp, currentXp, goalXp)));
  }

  renderProgressCircle(graphics, skillToDraw, startXp, goalXp, x, y, bounds) {
    let radiusCurrentXp = this.getSkillProgressRadius(startXp, skillToDraw.getCurrentXp(), goalXp);
    let radiusToGoalXp = 360;
    let backgroundCircle = this.drawEllipse(graphics, x, y);
    this.drawSkillImage(graphics, skillToDraw, x, y);
    let mouse = this.client.getMouseCanvasPosition();
    let mouseX = (mouse.getX() - bounds.x);
    let mouseY = (mouse.getY() - bounds.y);
    if (backgroundCircle.contains(mouseX, mouseY))
    {
      graphics.setColor(XpGlobesOverlay.DARK_OVERLAY_COLOR);
      graphics.fill(backgroundCircle);
      this.drawProgressLabel(graphics, skillToDraw, startXp, goalXp, x, y);
      if (this.config.enableTooltips())
      {
        this.drawTooltip(skillToDraw, goalXp);
      }
    }
    graphics.setRenderingHint(RenderingHints.KEY_STROKE_CONTROL, RenderingHints.VALUE_STROKE_PURE);
    this.drawProgressArc(graphics, x, y, this.config.xpOrbSize(), this.config.xpOrbSize(), XpGlobesOverlay.PROGRESS_RADIUS_REMAINDER, radiusToGoalXp, XpGlobesOverlay.PROGRESS_BACKGROUND_SIZE, this.config.progressOrbOutLineColor());
    this.drawProgressArc(graphics, x, y, this.config.xpOrbSize(), this.config.xpOrbSize(), XpGlobesOverlay.PROGRESS_RADIUS_START, radiusCurrentXp, this.config.progressArcStrokeWidth(), (this.config.enableCustomArcColor() ? this.config.progressArcColor() : SkillColor.find(skillToDraw.getSkill()).getColor()));
  }

  drawProgressLabel(graphics, globe, startXp, goalXp, x, y) {
    if ((goalXp <= globe.getCurrentXp()))
    {
      return;
    }
    let progress = (((this.getSkillProgress(startXp, globe.getCurrentXp(), goalXp)) | 0) + "%");
    let metrics = graphics.getFontMetrics();
    let drawX = ((x + (Math.trunc(this.config.xpOrbSize() / 2))) - (Math.trunc(metrics.stringWidth(progress) / 2)));
    let drawY = ((y + (Math.trunc(this.config.xpOrbSize() / 2))) + (Math.trunc(metrics.getHeight() / 2)));
    OverlayUtil.renderTextLocation(graphics, new Point(drawX, drawY), progress, Color.WHITE);
  }

  drawProgressArc(graphics, x, y, w, h, radiusStart, radiusEnd, strokeWidth, color) {
    let stroke = graphics.getStroke();
    graphics.setStroke(new BasicStroke(strokeWidth, BasicStroke.CAP_BUTT, BasicStroke.JOIN_BEVEL));
    graphics.setColor(color);
    graphics.draw(new Arc2D.Double(x, y, w, h, radiusStart, radiusEnd, Arc2D.OPEN));
    graphics.setStroke(stroke);
  }

  drawEllipse(graphics, x, y) {
    graphics.setColor(this.config.progressOrbBackgroundColor());
    let ellipse = new Ellipse2D.Double(x, y, this.config.xpOrbSize(), this.config.xpOrbSize());
    graphics.fill(ellipse);
    graphics.draw(ellipse);
    return ellipse;
  }

  drawSkillImage(graphics, xpGlobe, x, y) {
    let orbSize = this.config.xpOrbSize();
    let skillImage = this.getScaledSkillIcon(xpGlobe, orbSize);
    if ((skillImage == null))
    {
      return;
    }
    graphics.drawImage(skillImage, ((x + (Math.trunc(orbSize / 2))) - (Math.trunc(skillImage.getWidth() / 2))), ((y + (Math.trunc(orbSize / 2))) - (Math.trunc(skillImage.getHeight() / 2))), null);
  }

  getScaledSkillIcon(xpGlobe, orbSize) {
    if (((xpGlobe.getSkillIcon() != null) && (xpGlobe.getSize() == orbSize)))
    {
      return xpGlobe.getSkillIcon();
    }
    let icon = this.iconManager.getSkillImage(xpGlobe.getSkill());
    if ((icon == null))
    {
      return null;
    }
    let size = (orbSize - this.config.progressArcStrokeWidth());
    let scaledIconSize = (((size * XpGlobesOverlay.GLOBE_ICON_RATIO)) | 0);
    if ((scaledIconSize <= 0))
    {
      return null;
    }
    (icon = ImageUtil.resizeImage(icon, scaledIconSize, scaledIconSize, true));
    xpGlobe.setSkillIcon(icon);
    xpGlobe.setSize(orbSize);
    return icon;
  }

  drawTooltip(mouseOverSkill, goalXp) {
    mouseOverSkill.setTime(Instant.now());
    let skillName = mouseOverSkill.getSkill().getName();
    let skillLevel = Integer.toString(mouseOverSkill.getCurrentLevel());
    let decimalFormat = new DecimalFormat("###,###,###");
    let skillCurrentXp = decimalFormat.format(mouseOverSkill.getCurrentXp());
    let xpTooltip = this.xpTooltip.getComponent();
    xpTooltip.getChildren().clear();
    xpTooltip.getChildren().add(LineComponent.builder().left(skillName).right(skillLevel).build());
    xpTooltip.getChildren().add(LineComponent.builder().left("Current XP:").leftColor(Color.ORANGE).right(skillCurrentXp).build());
    if ((goalXp > mouseOverSkill.getCurrentXp()))
    {
      if (this.config.showActionsLeft())
      {
        let actionsLeft = this.xpTrackerService.getActionsLeft(mouseOverSkill.getSkill());
        if ((actionsLeft != Integer.MAX_VALUE))
        {
          let actionsLeftString = decimalFormat.format(actionsLeft);
          xpTooltip.getChildren().add(LineComponent.builder().left("Actions left:").leftColor(Color.ORANGE).right(actionsLeftString).build());
        }
      }
      if (this.config.showXpLeft())
      {
        let xpLeft = (goalXp - mouseOverSkill.getCurrentXp());
        let skillXpToLvl = decimalFormat.format(xpLeft);
        xpTooltip.getChildren().add(LineComponent.builder().left("XP left:").leftColor(Color.ORANGE).right(skillXpToLvl).build());
      }
      if (this.config.showXpHour())
      {
        let xpHr = this.xpTrackerService.getXpHr(mouseOverSkill.getSkill());
        if ((xpHr != 0))
        {
          let xpHrString = decimalFormat.format(xpHr);
          xpTooltip.getChildren().add(LineComponent.builder().left("XP per hour:").leftColor(Color.ORANGE).right(xpHrString).build());
        }
      }
      if (this.config.showTimeTilGoal())
      {
        let timeLeft = this.xpTrackerService.getTimeTilGoal(mouseOverSkill.getSkill());
        xpTooltip.getChildren().add(LineComponent.builder().left("Time left:").leftColor(Color.ORANGE).right(timeLeft).build());
      }
    }
    this.tooltipManager.add(this.xpTooltip);
  }

}

