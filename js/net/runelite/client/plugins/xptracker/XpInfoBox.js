import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpPanel } from './XpPanel.js';
import { XpPanelLabel } from './XpPanelLabel.js';
import { XpProgressBarLabel } from './XpProgressBarLabel.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { Skill } from '../../../api/Skill.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { DynamicGridLayout } from '../../ui/DynamicGridLayout.js';
import { FontManager } from '../../ui/FontManager.js';
import { SkillColor } from '../../ui/SkillColor.js';
import { MouseDragEventForwarder } from '../../ui/components/MouseDragEventForwarder.js';
import { ProgressBar } from '../../ui/components/ProgressBar.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { XpSnapshotSingle } from './XpSnapshotSingle.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';
import { XpTrackerPlugin } from './XpTrackerPlugin.js';

export class XpInfoBox extends JPanel {
  static __f_TWO_DECIMAL_FORMAT_done = false;
  static get TWO_DECIMAL_FORMAT() {
    if (!XpInfoBox.__f_TWO_DECIMAL_FORMAT_done) { XpInfoBox.__f_TWO_DECIMAL_FORMAT_done = true; XpInfoBox.__f_TWO_DECIMAL_FORMAT = new DecimalFormat("0.00"); }
    return XpInfoBox.__f_TWO_DECIMAL_FORMAT;
  }
  static set TWO_DECIMAL_FORMAT(v) { XpInfoBox.__f_TWO_DECIMAL_FORMAT = v; XpInfoBox.__f_TWO_DECIMAL_FORMAT_done = true; }
  static __f_PROGRESS_BAR_TOOLTIP_done = false;
  static get PROGRESS_BAR_TOOLTIP() {
    if (!XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_done) { XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_done = true; XpInfoBox.__f_PROGRESS_BAR_TOOLTIP = "<html>%s Actions done<br/>"; }
    return XpInfoBox.__f_PROGRESS_BAR_TOOLTIP;
  }
  static set PROGRESS_BAR_TOOLTIP(v) { XpInfoBox.__f_PROGRESS_BAR_TOOLTIP = v; XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_done = true; }
  static __f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS_done = false;
  static get PROGRESS_BAR_TOOLTIP_NO_ACTIONS() {
    if (!XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS_done) { XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS_done = true; XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS = "<html>%s %s</html>"; }
    return XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS;
  }
  static set PROGRESS_BAR_TOOLTIP_NO_ACTIONS(v) { XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS = v; XpInfoBox.__f_PROGRESS_BAR_TOOLTIP_NO_ACTIONS_done = true; }
  static __f_HTML_LABEL_TEMPLATE_done = false;
  static get HTML_LABEL_TEMPLATE() {
    if (!XpInfoBox.__f_HTML_LABEL_TEMPLATE_done) { XpInfoBox.__f_HTML_LABEL_TEMPLATE_done = true; XpInfoBox.__f_HTML_LABEL_TEMPLATE = "<html><body style='color:%s'>%s<span style='color:white'>%s</span></body></html>"; }
    return XpInfoBox.__f_HTML_LABEL_TEMPLATE;
  }
  static set HTML_LABEL_TEMPLATE(v) { XpInfoBox.__f_HTML_LABEL_TEMPLATE = v; XpInfoBox.__f_HTML_LABEL_TEMPLATE_done = true; }
  static __f_REMOVE_STATE_done = false;
  static get REMOVE_STATE() {
    if (!XpInfoBox.__f_REMOVE_STATE_done) { XpInfoBox.__f_REMOVE_STATE_done = true; XpInfoBox.__f_REMOVE_STATE = "Remove from canvas"; }
    return XpInfoBox.__f_REMOVE_STATE;
  }
  static set REMOVE_STATE(v) { XpInfoBox.__f_REMOVE_STATE = v; XpInfoBox.__f_REMOVE_STATE_done = true; }
  static __f_ADD_STATE_done = false;
  static get ADD_STATE() {
    if (!XpInfoBox.__f_ADD_STATE_done) { XpInfoBox.__f_ADD_STATE_done = true; XpInfoBox.__f_ADD_STATE = "Add to canvas"; }
    return XpInfoBox.__f_ADD_STATE;
  }
  static set ADD_STATE(v) { XpInfoBox.__f_ADD_STATE = v; XpInfoBox.__f_ADD_STATE_done = true; }
  static __f_DEFAULT_PROGRESS_WRAPPER_BORDER_done = false;
  static get DEFAULT_PROGRESS_WRAPPER_BORDER() {
    if (!XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER_done) { XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER_done = true; XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER = new EmptyBorder(0, 7, 7, 7); }
    return XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER;
  }
  static set DEFAULT_PROGRESS_WRAPPER_BORDER(v) { XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER = v; XpInfoBox.__f_DEFAULT_PROGRESS_WRAPPER_BORDER_done = true; }
  static __f_COMPACT_PROGRESS_WRAPPER_BORDER_done = false;
  static get COMPACT_PROGRESS_WRAPPER_BORDER() {
    if (!XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER_done) { XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER_done = true; XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER = new EmptyBorder(5, 1, 5, 5); }
    return XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER;
  }
  static set COMPACT_PROGRESS_WRAPPER_BORDER(v) { XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER = v; XpInfoBox.__f_COMPACT_PROGRESS_WRAPPER_BORDER_done = true; }
  panel;
  skill;
  container = new JPanel();
  headerPanel = new JPanel();
  statsPanel = new JPanel();
  progressWrapper = new JPanel();
  compactSkillIcon;
  progressBar = new ProgressBar();
  topLeftStat = new JLabel();
  bottomLeftStat = new JLabel();
  topRightStat = new JLabel();
  bottomRightStat = new JLabel();
  pauseSkill = new JMenuItem("Pause");
  canvasItem = new JMenuItem(XpInfoBox.ADD_STATE);
  xpTrackerConfig;
  paused = false;

  static __fieldAnns = {
    skill: { type: "Skill", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Skill },
  };

  static __ctorParams = {
    6: [{ type: "XpTrackerPlugin", ctor: () => XpTrackerPlugin }, { type: "XpTrackerConfig", ctor: () => XpTrackerConfig }, { type: "Client" }, { type: "JComponent" }, { type: "Skill", ctor: () => Skill }, { type: "SkillIconManager", ctor: () => SkillIconManager }],
  };

  constructor(xpTrackerPlugin, xpTrackerConfig, client, panel, skill, iconManager) {
    super(...arguments);
    (this.xpTrackerConfig = xpTrackerConfig);
    (this.panel = panel);
    (this.skill = skill);
    setLayout(new BorderLayout());
    setBorder(new EmptyBorder(5, 0, 0, 0));
    this.container.setLayout(new BorderLayout());
    this.container.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    let openXpTracker = new JMenuItem("Open Wise Old Man");
    openXpTracker.addActionListener((e) => LinkBrowser.browse(XpPanel.buildXpTrackerUrl(client.getWorldType(), client.getLocalPlayer(), skill)));
    let reset = new JMenuItem("Reset");
    reset.addActionListener((e) => xpTrackerPlugin.resetSkillState(skill));
    let resetOthers = new JMenuItem("Reset others");
    resetOthers.addActionListener((e) => xpTrackerPlugin.resetOtherSkillState(skill));
    let resetPerHour = new JMenuItem("Reset/hr");
    resetPerHour.addActionListener((e) => xpTrackerPlugin.resetSkillPerHourState(skill));
    this.pauseSkill.addActionListener((e) => xpTrackerPlugin.pauseSkill(skill, (!this.paused)));
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    popupMenu.add(openXpTracker);
    popupMenu.add(reset);
    popupMenu.add(resetOthers);
    popupMenu.add(resetPerHour);
    popupMenu.add(this.pauseSkill);
    popupMenu.add(this.canvasItem);
    popupMenu.addPopupMenuListener(new (class extends PopupMenuListener { popupMenuWillBecomeVisible(popupMenuEvent) {
      openXpTracker.setVisible(xpTrackerConfig.wiseOldManOpenOption());
      this.canvasItem.setText((xpTrackerPlugin.hasOverlay(skill) ? XpInfoBox.REMOVE_STATE : XpInfoBox.ADD_STATE));
}
popupMenuWillBecomeInvisible(popupMenuEvent) {
  
}
popupMenuCanceled(popupMenuEvent) {
  
}
 })());
    this.canvasItem.addActionListener((e) => {
      if (__eq(this.canvasItem.getText(), XpInfoBox.REMOVE_STATE))
      {
        xpTrackerPlugin.removeOverlay(skill);
      }
      else
      {
        xpTrackerPlugin.addOverlay(skill);
      }
});
    this.headerPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.headerPanel.setLayout(new BorderLayout());
    this.statsPanel.setLayout(new DynamicGridLayout(2, 2));
    this.statsPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.statsPanel.setBorder(new EmptyBorder(9, 2, 9, 2));
    this.topLeftStat.setFont(FontManager.getRunescapeSmallFont());
    this.bottomLeftStat.setFont(FontManager.getRunescapeSmallFont());
    this.topRightStat.setFont(FontManager.getRunescapeSmallFont());
    this.bottomRightStat.setFont(FontManager.getRunescapeSmallFont());
    this.statsPanel.add(this.topLeftStat);
    this.statsPanel.add(this.topRightStat);
    this.statsPanel.add(this.bottomLeftStat);
    this.statsPanel.add(this.bottomRightStat);
    let headerSkillIcon = XpInfoBox.getSkillIcon(iconManager, skill, 35, 35, false);
    this.headerPanel.add(headerSkillIcon, BorderLayout.WEST);
    this.headerPanel.add(this.statsPanel, BorderLayout.CENTER);
    this.progressWrapper.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.progressWrapper.setLayout(new BorderLayout());
    this.progressWrapper.setBorder(XpInfoBox.DEFAULT_PROGRESS_WRAPPER_BORDER);
    this.progressBar.setMaximumValue(100);
    this.progressBar.setBackground(new Color(61, 56, 49));
    this.progressBar.setForeground(SkillColor.find(skill).getColor());
    this.progressBar.setDimmedText("Paused");
    (this.compactSkillIcon = XpInfoBox.getSkillIcon(iconManager, skill, 25, 16, true));
    this.compactSkillIcon.setVisible(false);
    this.progressWrapper.add(this.compactSkillIcon, BorderLayout.WEST);
    this.progressWrapper.add(this.progressBar, BorderLayout.CENTER);
    this.container.add(this.headerPanel, BorderLayout.NORTH);
    this.container.add(this.progressWrapper, BorderLayout.SOUTH);
    this.container.setComponentPopupMenu(popupMenu);
    this.progressBar.setComponentPopupMenu(popupMenu);
    let mouseDragEventForwarder = new MouseDragEventForwarder(panel);
    this.container.addMouseListener(mouseDragEventForwarder);
    this.container.addMouseMotionListener(mouseDragEventForwarder);
    this.progressBar.addMouseListener(mouseDragEventForwarder);
    this.progressBar.addMouseMotionListener(mouseDragEventForwarder);
    let clickToggleCompact = new (class extends MouseAdapter { mouseClicked(e) {
      if ((e.getButton() == MouseEvent.BUTTON1))
      {
        xpTrackerPlugin.setSkillCompactViewState(skill, this.toggleCompactView());
      }
}
 })();
    this.container.addMouseListener(clickToggleCompact);
    this.progressBar.addMouseListener(clickToggleCompact);
    add(this.container, BorderLayout.NORTH);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpInfoBox.__clinitDone) return;
    XpInfoBox.__clinitDone = true;
    XpInfoBox.TWO_DECIMAL_FORMAT.setRoundingMode(RoundingMode.DOWN);
  }

  reset() {
    this.canvasItem.setText(XpInfoBox.ADD_STATE);
    this.setCompactView(false);
    this.panel.remove(this);
    this.panel.revalidate();
  }

  update(updated, paused, xpSnapshotSingle) {
    SwingUtilities.invokeLater(() => this.rebuildAsync(updated, paused, xpSnapshotSingle));
  }

  toggleCompactView() {
    let isCompact = (!this.headerPanel.isVisible());
    this.setCompactView((!isCompact));
    return (!isCompact);
  }

  setCompactView(compact) {
    this.progressWrapper.setBorder((compact ? XpInfoBox.COMPACT_PROGRESS_WRAPPER_BORDER : XpInfoBox.DEFAULT_PROGRESS_WRAPPER_BORDER));
    this.headerPanel.setVisible((!compact));
    this.compactSkillIcon.setVisible(compact);
  }

  static getSkillIcon(iconManager, skill, width, height, small) {
    XpInfoBox.__clinit();
    let skillIcon = new JLabel();
    skillIcon.setIcon(new ImageIcon(iconManager.getSkillImage(skill, small)));
    skillIcon.setPreferredSize(new Dimension(width, height));
    skillIcon.setHorizontalAlignment(SwingConstants.CENTER);
    skillIcon.setVerticalAlignment(SwingConstants.CENTER);
    return skillIcon;
  }

  rebuildAsync(updated, skillPaused, xpSnapshotSingle) {
    if (updated)
    {
      if ((getParent() != this.panel))
      {
        this.panel.add(this);
        this.panel.revalidate();
      }
      if (this.xpTrackerConfig.prioritizeRecentXpSkills())
      {
        this.panel.setComponentZOrder(this, 0);
      }
      (this.paused = skillPaused);
      this.progressBar.setValue(((xpSnapshotSingle.getSkillProgressToGoal()) | 0));
      this.progressBar.setCenterLabel(this.xpTrackerConfig.progressBarLabel().getValueFunc().apply(xpSnapshotSingle));
      this.progressBar.setLeftLabel(("Lvl. " + xpSnapshotSingle.getStartLevel()));
      this.progressBar.setRightLabel(((xpSnapshotSingle.getEndGoalXp() == Experience.MAX_SKILL_XP) ? "200M" : ("Lvl. " + xpSnapshotSingle.getEndLevel())));
      if ((this.xpTrackerConfig.showIntermediateLevels() && ((xpSnapshotSingle.getEndLevel() - xpSnapshotSingle.getStartLevel()) > 1)))
      {
        let positions = new ArrayList();
        for (let level = (xpSnapshotSingle.getStartLevel() + 1); (level <= xpSnapshotSingle.getEndLevel()); (level++))
        {
          let relativeStartExperience = (Experience.getXpForLevel(level) - xpSnapshotSingle.getStartGoalXp());
          let relativeEndExperience = (xpSnapshotSingle.getEndGoalXp() - xpSnapshotSingle.getStartGoalXp());
          positions.add(((((Math.trunc(relativeStartExperience / relativeEndExperience)) * 100)) | 0));
        }
        this.progressBar.setPositions(positions);
      }
      else
      {
        this.progressBar.setPositions(Collections.emptyList());
      }
      let tooltipLabel = this.xpTrackerConfig.progressBarTooltipLabel();
      if (XpInfoBox.isCombatSkill(this.skill))
      {
        this.progressBar.setToolTipText(String.format(XpInfoBox.PROGRESS_BAR_TOOLTIP_NO_ACTIONS, tooltipLabel.getValueFunc().apply(xpSnapshotSingle), ((tooltipLabel == XpProgressBarLabel.PERCENTAGE) ? "of goal" : "till goal lvl")));
      }
      else
      {
        this.progressBar.setToolTipText(String.format(XpInfoBox.PROGRESS_BAR_TOOLTIP, xpSnapshotSingle.getActionsInSession(), xpSnapshotSingle.getActionsPerHour(), tooltipLabel.getValueFunc().apply(xpSnapshotSingle), ((tooltipLabel == XpProgressBarLabel.PERCENTAGE) ? "of goal" : "till goal lvl")));
      }
      this.progressBar.setDimmed(skillPaused);
      this.setCompactView(xpSnapshotSingle.isCompactView());
    }
    else
    if (((!this.paused) && skillPaused))
    {
      this.progressBar.setDimmed(true);
      (this.paused = true);
      this.pauseSkill.setText("Unpause");
    }
    else
    if ((this.paused && (!skillPaused)))
    {
      this.progressBar.setDimmed(false);
      (this.paused = false);
      this.pauseSkill.setText("Pause");
    }
    this.topLeftStat.setText(XpInfoBox.htmlLabel(this.xpTrackerConfig.xpPanelLabel1(), xpSnapshotSingle));
    this.topRightStat.setText(XpInfoBox.htmlLabel(this.xpTrackerConfig.xpPanelLabel2(), xpSnapshotSingle));
    this.bottomLeftStat.setText(XpInfoBox.htmlLabel(this.xpTrackerConfig.xpPanelLabel3(), xpSnapshotSingle));
    this.bottomRightStat.setText(XpInfoBox.htmlLabel(this.xpTrackerConfig.xpPanelLabel4(), xpSnapshotSingle));
  }

  htmlLabel(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof XpPanelLabel && __args[1] instanceof XpSnapshotSingle) return this.htmlLabel$2(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number') return this.htmlLabel$2(...__args);
      if (typeof __args[0] === 'string' && typeof __args[1] === 'string') return this.htmlLabel$2(...__args);
    }
  }

  htmlLabel$2(panelLabel, xpSnapshotSingle) {
    if ((XpInfoBox.isActions(panelLabel) && XpInfoBox.isCombatSkill(this.skill)))
    {
      return "";
    }
    let key = (panelLabel.getKey() + ": ");
    let value_ = panelLabel.getValueFunc().apply(xpSnapshotSingle);
    return XpInfoBox.htmlLabel(key, value_);
  }

  static htmlLabel$2(key, value_) {
    XpInfoBox.__clinit();
    let valueStr = QuantityFormatter.quantityToRSDecimalStack(value_, true);
    return XpInfoBox.htmlLabel(key, valueStr);
  }

  static htmlLabel$2(key, valueStr) {
    XpInfoBox.__clinit();
    return String.format(XpInfoBox.HTML_LABEL_TEMPLATE, ColorUtil.toHexColor(ColorScheme.LIGHT_GRAY_COLOR), key, valueStr);
  }

  static isActions(panelLabel) {
    XpInfoBox.__clinit();
    return (((panelLabel == XpPanelLabel.ACTIONS_LEFT) || (panelLabel == XpPanelLabel.ACTIONS_HOUR)) || (panelLabel == XpPanelLabel.ACTIONS_DONE));
  }

  static isCombatSkill(skill) {
    XpInfoBox.__clinit();
    return (((((skill == Skill.ATTACK) || (skill == Skill.STRENGTH)) || (skill == Skill.DEFENCE)) || (skill == Skill.HITPOINTS)) || (skill == Skill.RANGED));
  }

}

export const TWO_DECIMAL_FORMAT = XpInfoBox.TWO_DECIMAL_FORMAT;

