import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Experience } from '../../../api/Experience.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { Skill } from '../../../api/Skill.js';
import { FontManager } from '../../ui/FontManager.js';
import { SkillColor } from '../../ui/SkillColor.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { ComponentOrientation } from '../../ui/overlay/components/ComponentOrientation.js';
import { ImageComponent } from '../../ui/overlay/components/ImageComponent.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { PanelComponent } from '../../ui/overlay/components/PanelComponent.js';
import { ProgressBarComponent } from '../../ui/overlay/components/ProgressBarComponent.js';
import { SplitComponent } from '../../ui/overlay/components/SplitComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { XpSnapshotSingle } from './XpSnapshotSingle.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';
import { XpTrackerPlugin } from './XpTrackerPlugin.js';

export class XpInfoBoxOverlay extends OverlayPanel {
  static __f_BORDER_SIZE_done = false;
  static get BORDER_SIZE() {
    if (!XpInfoBoxOverlay.__f_BORDER_SIZE_done) { XpInfoBoxOverlay.__f_BORDER_SIZE_done = true; XpInfoBoxOverlay.__f_BORDER_SIZE = 2; }
    return XpInfoBoxOverlay.__f_BORDER_SIZE;
  }
  static set BORDER_SIZE(v) { XpInfoBoxOverlay.__f_BORDER_SIZE = v; XpInfoBoxOverlay.__f_BORDER_SIZE_done = true; }
  static __f_XP_AND_PROGRESS_BAR_GAP_done = false;
  static get XP_AND_PROGRESS_BAR_GAP() {
    if (!XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP_done) { XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP_done = true; XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP = 2; }
    return XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP;
  }
  static set XP_AND_PROGRESS_BAR_GAP(v) { XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP = v; XpInfoBoxOverlay.__f_XP_AND_PROGRESS_BAR_GAP_done = true; }
  static __f_XP_AND_ICON_GAP_done = false;
  static get XP_AND_ICON_GAP() {
    if (!XpInfoBoxOverlay.__f_XP_AND_ICON_GAP_done) { XpInfoBoxOverlay.__f_XP_AND_ICON_GAP_done = true; XpInfoBoxOverlay.__f_XP_AND_ICON_GAP = 4; }
    return XpInfoBoxOverlay.__f_XP_AND_ICON_GAP;
  }
  static set XP_AND_ICON_GAP(v) { XpInfoBoxOverlay.__f_XP_AND_ICON_GAP = v; XpInfoBoxOverlay.__f_XP_AND_ICON_GAP_done = true; }
  static __f_XP_AND_ICON_COMPONENT_BORDER_done = false;
  static get XP_AND_ICON_COMPONENT_BORDER() {
    if (!XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER_done) { XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER_done = true; XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER = new Rectangle(2, 1, 4, 0); }
    return XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER;
  }
  static set XP_AND_ICON_COMPONENT_BORDER(v) { XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER = v; XpInfoBoxOverlay.__f_XP_AND_ICON_COMPONENT_BORDER_done = true; }
  iconXpSplitPanel = new PanelComponent();
  plugin;
  config;
  skill;
  icon;

  static __fieldAnns = {
    skill: { type: "Skill", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Skill },
  };

  static __ctorParams = {
    4: [{ type: "XpTrackerPlugin", ctor: () => XpTrackerPlugin }, { type: "XpTrackerConfig", ctor: () => XpTrackerConfig }, { type: "Skill", ctor: () => Skill }, { type: "BufferedImage", ctor: () => BufferedImage }],
  };

  constructor(plugin, config, skill, icon) {
    super(this.plugin);
    (this.plugin = plugin);
    (this.config = config);
    (this.skill = skill);
    (this.icon = icon);
    panelComponent.setBorder(new Rectangle(XpInfoBoxOverlay.BORDER_SIZE, XpInfoBoxOverlay.BORDER_SIZE, XpInfoBoxOverlay.BORDER_SIZE, XpInfoBoxOverlay.BORDER_SIZE));
    panelComponent.setGap(new Point(0, XpInfoBoxOverlay.XP_AND_PROGRESS_BAR_GAP));
    this.iconXpSplitPanel.setBorder(XpInfoBoxOverlay.XP_AND_ICON_COMPONENT_BORDER);
    this.iconXpSplitPanel.setBackgroundColor(null);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "XP Tracker overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpInfoBoxOverlay.__clinitDone) return;
    XpInfoBoxOverlay.__clinitDone = true;
  }

  render(graphics) {
    this.iconXpSplitPanel.getChildren().clear();
    graphics.setFont(FontManager.getRunescapeSmallFont());
    let snapshot = this.plugin.getSkillSnapshot(this.skill);
    let leftStr = this.config.onScreenDisplayMode().getKey();
    let rightNum = this.config.onScreenDisplayMode().getValueFunc().apply(snapshot);
    let xpLine = LineComponent.builder().left((leftStr + ":")).right(rightNum).build();
    let bottomLeftStr = this.config.onScreenDisplayModeBottom().getKey();
    let bottomRightNum = this.config.onScreenDisplayModeBottom().getValueFunc().apply(snapshot);
    let xpLineBottom = LineComponent.builder().left((bottomLeftStr + ":")).right(bottomRightNum).build();
    let xpSplit = SplitComponent.builder().first(xpLine).second(xpLineBottom).orientation(ComponentOrientation.VERTICAL).build();
    let imageComponent = new ImageComponent(this.icon);
    let iconXpSplit = SplitComponent.builder().first(imageComponent).second(xpSplit).orientation(ComponentOrientation.HORIZONTAL).gap(new Point(XpInfoBoxOverlay.XP_AND_ICON_GAP, 0)).build();
    this.iconXpSplitPanel.getChildren().add(iconXpSplit);
    let progressBarComponent = new ProgressBarComponent();
    progressBarComponent.setBackgroundColor(new Color(61, 56, 49));
    progressBarComponent.setForegroundColor(SkillColor.find(this.skill).getColor());
    progressBarComponent.setLeftLabel(String.valueOf(snapshot.getStartLevel()));
    progressBarComponent.setRightLabel(((snapshot.getEndGoalXp() == Experience.MAX_SKILL_XP) ? "200M" : String.valueOf(snapshot.getEndLevel())));
    progressBarComponent.setValue(snapshot.getSkillProgressToGoal());
    panelComponent.getChildren().add(this.iconXpSplitPanel);
    panelComponent.getChildren().add(progressBarComponent);
    return super.render(graphics);
  }

  getName() {
    return (super.getName() + this.skill.getName());
  }

}

