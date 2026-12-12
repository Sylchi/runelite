import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpInfoBox } from './XpInfoBox.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { PluginPanel } from '../../ui/PluginPanel.js';
import { DragAndDropReorderPane } from '../../ui/components/DragAndDropReorderPane.js';
import { PluginErrorPanel } from '../../ui/components/PluginErrorPanel.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { XpSnapshotSingle } from './XpSnapshotSingle.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';
import { XpTrackerPlugin } from './XpTrackerPlugin.js';

export class XpPanel extends PluginPanel {
  infoBoxes = new HashMap();
  overallExpGained = new JLabel(XpInfoBox.htmlLabel("Gained: ", 0));
  overallExpHour = new JLabel(XpInfoBox.htmlLabel("Per hour: ", 0));
  overallPanel = new JPanel();
  errorPanel = new PluginErrorPanel();

  static __ctorParams = {
    4: [{ type: "XpTrackerPlugin", ctor: () => XpTrackerPlugin }, { type: "XpTrackerConfig", ctor: () => XpTrackerConfig }, { type: "Client" }, { type: "SkillIconManager", ctor: () => SkillIconManager }],
  };

  constructor(xpTrackerPlugin, xpTrackerConfig, client, iconManager) {
    super();
    setBorder(new EmptyBorder(6, 6, 6, 6));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    setLayout(new BorderLayout());
    let layoutPanel = new JPanel();
    let boxLayout = new BoxLayout(layoutPanel, BoxLayout.Y_AXIS);
    layoutPanel.setLayout(boxLayout);
    add(layoutPanel, BorderLayout.NORTH);
    this.overallPanel.setBorder(new EmptyBorder(10, 10, 10, 10));
    this.overallPanel.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    this.overallPanel.setLayout(new BorderLayout());
    this.overallPanel.setVisible(false);
    let openXpTracker = new JMenuItem("Open Wise Old Man");
    openXpTracker.addActionListener((e) => LinkBrowser.browse(XpPanel.buildXpTrackerUrl(client.getWorldType(), client.getLocalPlayer(), null)));
    let reset = new JMenuItem("Reset All");
    reset.addActionListener((e) => xpTrackerPlugin.resetAndInitState());
    let resetPerHour = new JMenuItem("Reset All/hr");
    resetPerHour.addActionListener((e) => xpTrackerPlugin.resetAllSkillsPerHourState());
    let pauseAll = new JMenuItem("Pause All");
    pauseAll.addActionListener((e) => xpTrackerPlugin.pauseAllSkills(true));
    let unpauseAll = new JMenuItem("Unpause All");
    unpauseAll.addActionListener((e) => xpTrackerPlugin.pauseAllSkills(false));
    let popupMenu = new JPopupMenu();
    popupMenu.setBorder(new EmptyBorder(5, 5, 5, 5));
    popupMenu.add(openXpTracker);
    popupMenu.add(reset);
    popupMenu.add(resetPerHour);
    popupMenu.add(pauseAll);
    popupMenu.add(unpauseAll);
    popupMenu.addPopupMenuListener(new (class extends PopupMenuListener { popupMenuWillBecomeVisible(popupMenuEvent) {
      openXpTracker.setVisible(xpTrackerConfig.wiseOldManOpenOption());
}
popupMenuWillBecomeInvisible(popupMenuEvent) {
  
}
popupMenuCanceled(popupMenuEvent) {
  
}
 })());
    this.overallPanel.setComponentPopupMenu(popupMenu);
    let overallIcon = new JLabel(new ImageIcon(ImageUtil.loadImageResource(getClass(), "/skill_icons/overall.png")));
    let overallInfo = new JPanel();
    overallInfo.setBackground(ColorScheme.DARKER_GRAY_COLOR);
    overallInfo.setLayout(new GridLayout(2, 1));
    overallInfo.setBorder(new EmptyBorder(0, 10, 0, 0));
    this.overallExpGained.setFont(FontManager.getRunescapeSmallFont());
    this.overallExpHour.setFont(FontManager.getRunescapeSmallFont());
    overallInfo.add(this.overallExpGained);
    overallInfo.add(this.overallExpHour);
    this.overallPanel.add(overallIcon, BorderLayout.WEST);
    this.overallPanel.add(overallInfo, BorderLayout.CENTER);
    let infoBoxPanel = new DragAndDropReorderPane();
    infoBoxPanel.addDragListener((component) => {
      let c = component;
      xpTrackerPlugin.updateSkillOrderState(c.getSkill(), infoBoxPanel.getPosition(component));
});
    layoutPanel.add(this.overallPanel);
    layoutPanel.add(infoBoxPanel);
    for (const skill of Skill.values())
    {
      this.infoBoxes.put(skill, new XpInfoBox(xpTrackerPlugin, xpTrackerConfig, client, infoBoxPanel, skill, iconManager));
    }
    this.errorPanel.setContent("Exp trackers", "You have not gained experience yet.");
    add(this.errorPanel);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpPanel.__clinitDone) return;
    XpPanel.__clinitDone = true;
  }

  static buildXpTrackerUrl(worldTypes, player, skill) {
    XpPanel.__clinit();
    if ((player == null))
    {
      return "";
    }
    return new HttpUrl.Builder().scheme("https").host((worldTypes.contains(WorldType.SEASONAL) ? "league.wiseoldman.net" : "wiseoldman.net")).addPathSegment("players").addPathSegment(player.getName()).addPathSegment("gained").addQueryParameter("metric", ((skill == null) ? "overall" : skill.getName().toLowerCase())).addQueryParameter("period", "week").build().toString();
  }

  resetAllInfoBoxes() {
    this.infoBoxes.forEach((skill, xpInfoBox) => xpInfoBox.reset());
  }

  resetSkill(skill) {
    let xpInfoBox = this.infoBoxes.get_(skill);
    xpInfoBox.reset();
  }

  updateSkillExperience(updated, paused, skill, xpSnapshotSingle) {
    let xpInfoBox = this.infoBoxes.get_(skill);
    xpInfoBox.update(updated, paused, xpSnapshotSingle);
  }

  updateTotal(xpSnapshotTotal) {
    if (((xpSnapshotTotal.getXpGainedInSession() > 0) && (!this.overallPanel.isVisible())))
    {
      this.overallPanel.setVisible(true);
      remove(this.errorPanel);
    }
    else
    if (((xpSnapshotTotal.getXpGainedInSession() == 0) && this.overallPanel.isVisible()))
    {
      this.overallPanel.setVisible(false);
      add(this.errorPanel);
    }
    SwingUtilities.invokeLater(() => this.rebuildAsync(xpSnapshotTotal));
  }

  rebuildAsync(xpSnapshotTotal) {
    this.overallExpGained.setText(XpInfoBox.htmlLabel("Gained: ", xpSnapshotTotal.getXpGainedInSession()));
    this.overallExpHour.setText(XpInfoBox.htmlLabel("Per hour: ", xpSnapshotTotal.getXpPerHour()));
  }

}

