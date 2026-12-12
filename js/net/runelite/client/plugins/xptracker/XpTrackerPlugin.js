import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpInfoBoxOverlay } from './XpInfoBoxOverlay.js';
import { XpPanel } from './XpPanel.js';
import { XpPauseState } from './XpPauseState.js';
import { XpSave } from './XpSave.js';
import { XpTrackerConfig } from './XpTrackerConfig.js';
import { XpTrackerService } from './XpTrackerService.js';
import { XpUpdateResult } from './XpUpdateResult.js';
import { XpWorldType } from './XpWorldType.js';
import { firstNonNull } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { Player } from '../../../api/Player.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ClientShutdown } from '../../events/ClientShutdown.js';
import { RuneScapeProfileChanged } from '../../events/RuneScapeProfileChanged.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { Plugin } from '../Plugin.js';
import { NORMAL } from './XpWorldType.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { Text } from '../../util/Text.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { XpClient } from './XpClient.js';
import { XpState } from './XpState.js';
import { XpStateSingle } from './XpStateSingle.js';
import { XpTrackerServiceImpl } from './XpTrackerServiceImpl.js';

export class XpTrackerPlugin extends Plugin {
  static __f_XP_THRESHOLD_done = false;
  static get XP_THRESHOLD() {
    if (!XpTrackerPlugin.__f_XP_THRESHOLD_done) { XpTrackerPlugin.__f_XP_THRESHOLD_done = true; XpTrackerPlugin.__f_XP_THRESHOLD = 10000; }
    return XpTrackerPlugin.__f_XP_THRESHOLD;
  }
  static set XP_THRESHOLD(v) { XpTrackerPlugin.__f_XP_THRESHOLD = v; XpTrackerPlugin.__f_XP_THRESHOLD_done = true; }
  static __f_MENUOP_ADD_CANVAS_TRACKER_done = false;
  static get MENUOP_ADD_CANVAS_TRACKER() {
    if (!XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER_done) { XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER_done = true; XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER = "Add to canvas"; }
    return XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER;
  }
  static set MENUOP_ADD_CANVAS_TRACKER(v) { XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER = v; XpTrackerPlugin.__f_MENUOP_ADD_CANVAS_TRACKER_done = true; }
  static __f_MENUOP_REMOVE_CANVAS_TRACKER_done = false;
  static get MENUOP_REMOVE_CANVAS_TRACKER() {
    if (!XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER_done) { XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER_done = true; XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER = "Remove from canvas"; }
    return XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER;
  }
  static set MENUOP_REMOVE_CANVAS_TRACKER(v) { XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER = v; XpTrackerPlugin.__f_MENUOP_REMOVE_CANVAS_TRACKER_done = true; }
  clientToolbar;
  client;
  clientThread;
  skillIconManager;
  xpTrackerConfig;
  overlayManager;
  xpClient;
  xpState;
  xpTrackerService;
  configManager;
  navButton;
  xpPanel;
  lastWorldType;
  lastAccount;
  lastDisplayName;
  lastTickMillis = 0;
  fetchXp;
  lastXp = 0;
  initializeTracker = 0;
  xpPauseState = new XpPauseState();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    skillIconManager: { type: "SkillIconManager", anns: ["Inject"], ctor: () => SkillIconManager },
    xpTrackerConfig: { type: "XpTrackerConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    xpClient: { type: "XpClient", anns: ["Inject"], ctor: () => XpClient },
    xpState: { type: "XpState", anns: ["Inject"], ctor: () => XpState },
    xpTrackerService: { type: "XpTrackerServiceImpl", anns: ["Inject"], ctor: () => XpTrackerServiceImpl },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    xpPanel: { type: "XpPanel", anns: ["Setter(AccessLevel.PACKAGE)","VisibleForTesting"], ctor: () => XpPanel },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpTrackerPlugin.__clinitDone) return;
    XpTrackerPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((XpTrackerConfig).class);
  }

  getPublicModule() {
    return (b) => b.bind((XpTrackerService).class).toProvider(Providers.of_(this.xpTrackerService));
  }

  startUp() {
    (this.xpPanel = new XpPanel(this, this.xpTrackerConfig, this.client, this.skillIconManager));
    let icon = ImageUtil.loadImageResource(getClass(), "/skill_icons/overall.png");
    (this.navButton = NavigationButton.builder().tooltip("XP Tracker").icon(icon).priority(2).panel(this.xpPanel).build());
    this.clientToolbar.addNavigation(this.navButton);
    (this.fetchXp = true);
    (this.initializeTracker = 2);
    (this.lastAccount = (-1));
    this.clientThread.invokeLater(() => {
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        (this.lastAccount = this.client.getAccountHash());
        (this.lastWorldType = this.worldSetToType(this.client.getWorldType()));
      }
});
  }

  shutDown() {
    this.overlayManager.removeIf((e) => (e instanceof XpInfoBoxOverlay));
    this.xpState.reset();
    this.clientToolbar.removeNavigation(this.navButton);
  }

  onGameStateChanged(event) {
    let state = event.getGameState();
    if ((state == GameState.LOGGED_IN))
    {
      let type = this.worldSetToType(this.client.getWorldType());
      if (((this.client.getAccountHash() != this.lastAccount) || (this.lastWorldType != type)))
      {
        XpTrackerPlugin.log.debug("World change: {} -> {}, {} -> {}", this.lastAccount, this.client.getAccountHash(), firstNonNull(this.lastWorldType, "<unknown>"), firstNonNull(type, "<unknown>"));
        (this.lastAccount = this.client.getAccountHash());
        (this.fetchXp = true);
        (this.lastWorldType = type);
        this.resetState();
        (this.initializeTracker > 0);
      }
    }
    else
    if (((state == GameState.LOGGING_IN) || (state == GameState.HOPPING)))
    {
      (this.initializeTracker = 2);
    }
    else
    if ((state == GameState.LOGIN_SCREEN))
    {
      let totalXp = this.client.getOverallExperience();
      if (((this.lastDisplayName != null) && (Math.abs((totalXp - this.lastXp)) > XpTrackerPlugin.XP_THRESHOLD)))
      {
        this.xpClient.update(this.lastDisplayName);
        (this.lastXp = totalXp);
      }
    }
  }

  onRuneScapeProfileChanged(event) {
    let save = this.xpState.save();
    if ((save != null))
    {
      this.saveSaveState(event.getPreviousProfile(), save);
    }
  }

  onClientShutdown(event) {
    let save = this.xpState.save();
    if ((save != null))
    {
      this.saveSaveState(this.configManager.getRSProfileKey(), save);
    }
  }

  worldSetToType(types) {
    let xpType = NORMAL;
    for (const type of types)
    {
      let t = XpWorldType.of_(type);
      if ((t != NORMAL))
      {
        (xpType = t);
      }
    }
    return xpType;
  }

  addOverlay(skill) {
    this.removeOverlay(skill);
    this.overlayManager.add(new XpInfoBoxOverlay(this, this.xpTrackerConfig, skill, this.skillIconManager.getSkillImage(skill)));
  }

  removeOverlay(skill) {
    this.overlayManager.removeIf((e) => ((e instanceof XpInfoBoxOverlay) && (e.getSkill() == skill)));
  }

  hasOverlay(skill) {
    return this.overlayManager.anyMatch((o) => ((o instanceof XpInfoBoxOverlay) && (o.getSkill() == skill)));
  }

  resetAndInitState() {
    this.clearSaveState(this.configManager.getRSProfileKey());
    this.resetState();
    for (const skill of Skill.values())
    {
      let currentXp = this.client.getSkillExperience(skill);
      this.xpState.initializeSkill(skill, currentXp);
      this.removeOverlay(skill);
    }
    this.xpState.initializeOverall(this.client.getOverallExperience());
  }

  resetState() {
    this.xpState.reset();
    this.xpPanel.resetAllInfoBoxes();
    this.xpPanel.updateTotal(new XpSnapshotSingle.XpSnapshotSingleBuilder().build());
    this.overlayManager.removeIf((e) => (e instanceof XpInfoBoxOverlay));
  }

  resetSkillState(skill) {
    let currentXp = this.client.getSkillExperience(skill);
    this.xpState.initializeSkill(skill, currentXp);
    this.xpPanel.resetSkill(skill);
    this.removeOverlay(skill);
  }

  resetOtherSkillState(skill) {
    for (const s of Skill.values())
    {
      if ((skill != s))
      {
        this.resetSkillState(s);
      }
    }
  }

  resetSkillPerHourState(skill) {
    this.xpState.resetSkillPerHour(skill);
  }

  resetAllSkillsPerHourState() {
    for (const skill of Skill.values())
    {
      this.xpState.resetSkillPerHour(skill);
    }
    this.xpState.resetOverallPerHour();
  }

  updateSkillOrderState(skill, newPosition) {
    this.xpState.setOrder(skill, newPosition);
  }

  setSkillCompactViewState(skill, compactView) {
    this.xpState.setCompactView(skill, compactView);
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    let currentXp = statChanged.getXp();
    let currentLevel = statChanged.getLevel();
    let startGoal = XpTrackerPlugin.startGoalVarpForSkill(skill);
    let endGoal = XpTrackerPlugin.endGoalVarpForSkill(skill);
    let startGoalXp = this.client.getVarpValue(startGoal);
    let endGoalXp = this.client.getVarpValue(endGoal);
    if ((this.initializeTracker > 0))
    {
      return;
    }
    if ((this.xpTrackerConfig.hideMaxed() && (currentLevel >= Experience.MAX_REAL_LEVEL)))
    {
      this.xpPanel.resetSkill(skill);
      this.removeOverlay(skill);
      return;
    }
    let updateResult = this.xpState.updateSkill(skill, currentXp, startGoalXp, endGoalXp);
    this.xpPanel.updateSkillExperience((updateResult == XpUpdateResult.UPDATED), this.xpPauseState.isPaused(skill), skill, this.xpState.getSkillSnapshot(skill));
    this.xpState.updateOverall(this.client.getOverallExperience());
    this.xpPanel.updateTotal(this.xpState.getTotalSnapshot());
  }

  onGameTick(event) {
    if (((this.initializeTracker > 0) && ((this.initializeTracker--) == 0)))
    {
      let save;
      if ((((!this.xpState.isOverallInitialized()) && this.xpTrackerConfig.saveState()) && ((save = this.loadSaveState(this.configManager.getRSProfileKey())) != null)))
      {
        XpTrackerPlugin.log.debug("Loading xp state from save");
        this.xpState.restore(save);
        for (const skill of save.skills.keySet())
        {
          let startGoal = XpTrackerPlugin.startGoalVarpForSkill(skill);
          let endGoal = XpTrackerPlugin.endGoalVarpForSkill(skill);
          let startGoalXp = this.client.getVarpValue(startGoal);
          let endGoalXp = this.client.getVarpValue(endGoal);
          let x = this.xpState.getSkill(skill);
          x.updateGoals(x.getCurrentXp(), startGoalXp, endGoalXp);
        }
        for (const skill of save.skills.keySet())
        {
          this.xpPanel.updateSkillExperience(true, false, skill, this.xpState.getSkillSnapshot(skill));
        }
        this.xpPanel.updateTotal(this.xpState.getTotalSnapshot());
      }
      for (const skill of Skill.values())
      {
        if ((!this.xpState.isInitialized(skill)))
        {
          continue;
        }
        let skillState = this.xpState.getSkill(skill);
        let currentXp = this.client.getSkillExperience(skill);
        if ((skillState.getCurrentXp() != currentXp))
        {
          if ((currentXp < skillState.getCurrentXp()))
          {
            XpTrackerPlugin.log.debug("Xp is going backwards! {} {} -> {}", skill, skillState.getCurrentXp(), currentXp);
            this.resetState();
            this.clearSaveState(this.configManager.getRSProfileKey());
            break;
          }
          XpTrackerPlugin.log.debug("Skill xp for {} changed when offline: {} -> {}", skill, skillState.getCurrentXp(), currentXp);
          let diff = (currentXp - skillState.getCurrentXp());
          skillState.setStartXp((skillState.getStartXp() + diff));
        }
      }
      for (const skill of Skill.values())
      {
        if ((!this.xpState.isInitialized(skill)))
        {
          let currentXp = this.client.getSkillExperience(skill);
          let xpUpdateResult = this.xpState.updateSkill(skill, currentXp, (-1), (-1));
          (xpUpdateResult == XpUpdateResult.INITIALIZED);
        }
      }
      if ((!this.xpState.isOverallInitialized()))
      {
        let overallXp = this.client.getOverallExperience();
        XpTrackerPlugin.log.debug("Initializing XP tracker with {} overall exp", overallXp);
        this.xpState.initializeOverall(overallXp);
      }
    }
    if (this.fetchXp)
    {
      (this.lastXp = this.client.getOverallExperience());
      let local = this.client.getLocalPlayer();
      if ((local != null))
      {
        (this.lastDisplayName = local.getName());
      }
      (this.fetchXp = false);
    }
  }

  onMenuEntryAdded(event) {
    let widgetID = event.getActionParam1();
    if ((((WidgetUtil.componentToInterface(widgetID) != InterfaceID.STATS) || (!event.getOption().startsWith("View"))) || (!this.xpTrackerConfig.skillTabOverlayMenuOptions())))
    {
      return;
    }
    let skillText = event.getOption().split(" ")[1];
    let skill;
    try {
      (skill = Skill.valueOf(Text.removeTags(skillText).toUpperCase()));
    }
    catch (ignored)
    {
      return;
    }
    this.client.createMenuEntry((-1)).setTarget(skillText).setOption((this.hasOverlay(skill) ? XpTrackerPlugin.MENUOP_REMOVE_CANVAS_TRACKER : XpTrackerPlugin.MENUOP_ADD_CANVAS_TRACKER)).setType(MenuAction.RUNELITE).onClick((e) => {
      if (this.hasOverlay(skill))
      {
        this.removeOverlay(skill);
      }
      else
      {
        this.addOverlay(skill);
      }
});
  }

  getSkillState(skill) {
    return this.xpState.getSkill(skill);
  }

  getSkillSnapshot(skill) {
    return this.xpState.getSkillSnapshot(skill);
  }

  static startGoalVarpForSkill(skill) {
    XpTrackerPlugin.__clinit();
    switch (skill) {
      case (typeof ATTACK === 'undefined' ? null : ATTACK):
      case (typeof MINING === 'undefined' ? null : MINING):
      case (typeof WOODCUTTING === 'undefined' ? null : WOODCUTTING):
      case (typeof DEFENCE === 'undefined' ? null : DEFENCE):
      case (typeof MAGIC === 'undefined' ? null : MAGIC):
      case (typeof RANGED === 'undefined' ? null : RANGED):
      case (typeof HITPOINTS === 'undefined' ? null : HITPOINTS):
      case (typeof AGILITY === 'undefined' ? null : AGILITY):
      case (typeof STRENGTH === 'undefined' ? null : STRENGTH):
      case (typeof PRAYER === 'undefined' ? null : PRAYER):
      case (typeof SLAYER === 'undefined' ? null : SLAYER):
      case (typeof FISHING === 'undefined' ? null : FISHING):
      case (typeof RUNECRAFT === 'undefined' ? null : RUNECRAFT):
      case (typeof HERBLORE === 'undefined' ? null : HERBLORE):
      case (typeof FIREMAKING === 'undefined' ? null : FIREMAKING):
      case (typeof CONSTRUCTION === 'undefined' ? null : CONSTRUCTION):
      case (typeof HUNTER === 'undefined' ? null : HUNTER):
      case (typeof COOKING === 'undefined' ? null : COOKING):
      case (typeof FARMING === 'undefined' ? null : FARMING):
      case (typeof CRAFTING === 'undefined' ? null : CRAFTING):
      case (typeof SMITHING === 'undefined' ? null : SMITHING):
      case (typeof THIEVING === 'undefined' ? null : THIEVING):
      case (typeof FLETCHING === 'undefined' ? null : FLETCHING):
      case (typeof SAILING === 'undefined' ? null : SAILING):
      default:
    }
  }

  static endGoalVarpForSkill(skill) {
    XpTrackerPlugin.__clinit();
    switch (skill) {
      case (typeof ATTACK === 'undefined' ? null : ATTACK):
      case (typeof MINING === 'undefined' ? null : MINING):
      case (typeof WOODCUTTING === 'undefined' ? null : WOODCUTTING):
      case (typeof DEFENCE === 'undefined' ? null : DEFENCE):
      case (typeof MAGIC === 'undefined' ? null : MAGIC):
      case (typeof RANGED === 'undefined' ? null : RANGED):
      case (typeof HITPOINTS === 'undefined' ? null : HITPOINTS):
      case (typeof AGILITY === 'undefined' ? null : AGILITY):
      case (typeof STRENGTH === 'undefined' ? null : STRENGTH):
      case (typeof PRAYER === 'undefined' ? null : PRAYER):
      case (typeof SLAYER === 'undefined' ? null : SLAYER):
      case (typeof FISHING === 'undefined' ? null : FISHING):
      case (typeof RUNECRAFT === 'undefined' ? null : RUNECRAFT):
      case (typeof HERBLORE === 'undefined' ? null : HERBLORE):
      case (typeof FIREMAKING === 'undefined' ? null : FIREMAKING):
      case (typeof CONSTRUCTION === 'undefined' ? null : CONSTRUCTION):
      case (typeof HUNTER === 'undefined' ? null : HUNTER):
      case (typeof COOKING === 'undefined' ? null : COOKING):
      case (typeof FARMING === 'undefined' ? null : FARMING):
      case (typeof CRAFTING === 'undefined' ? null : CRAFTING):
      case (typeof SMITHING === 'undefined' ? null : SMITHING):
      case (typeof THIEVING === 'undefined' ? null : THIEVING):
      case (typeof FLETCHING === 'undefined' ? null : FLETCHING):
      case (typeof SAILING === 'undefined' ? null : SAILING):
      default:
    }
  }

  tickSkillTimes() {
    let pauseSkillAfter = this.xpTrackerConfig.pauseSkillAfter();
    for (const skill of Skill.values())
    {
      let skillExperience = this.client.getSkillExperience(skill);
      this.xpPauseState.tickXp(skill, skillExperience, pauseSkillAfter);
    }
    this.xpPauseState.tickOverall(this.client.getOverallExperience(), pauseSkillAfter);
    let loggedIn = (this.client.getGameState().getState() >= GameState.LOADING.getState());
    this.xpPauseState.tickLogout(this.xpTrackerConfig.pauseOnLogout(), loggedIn);
    if ((this.lastTickMillis == 0))
    {
      (this.lastTickMillis = System.currentTimeMillis());
      return;
    }
    let nowMillis = System.currentTimeMillis();
    let tickDelta = (nowMillis - this.lastTickMillis);
    (this.lastTickMillis = nowMillis);
    for (const skill of Skill.values())
    {
      if ((!this.xpPauseState.isPaused(skill)))
      {
        this.xpState.tick(skill, tickDelta);
      }
    }
    if ((!this.xpPauseState.isOverallPaused()))
    {
      this.xpState.tickOverall(tickDelta);
    }
    this.rebuildSkills();
  }

  tickStateSave() {
    let save = this.xpState.save();
    if ((save != null))
    {
      this.saveSaveState(this.configManager.getRSProfileKey(), save);
    }
  }

  rebuildSkills() {
    for (const skill of Skill.values())
    {
      this.xpPanel.updateSkillExperience(false, this.xpPauseState.isPaused(skill), skill, this.xpState.getSkillSnapshot(skill));
    }
    this.xpPanel.updateTotal(this.xpState.getTotalSnapshot());
  }

  pauseSkill(skill, pause) {
    if ((pause ? this.xpPauseState.pauseSkill(skill) : this.xpPauseState.unpauseSkill(skill)))
    {
      this.xpPanel.updateSkillExperience(false, this.xpPauseState.isPaused(skill), skill, this.xpState.getSkillSnapshot(skill));
    }
  }

  pauseAllSkills(pause) {
    for (const skill of Skill.values())
    {
      this.pauseSkill(skill, pause);
    }
    if (pause)
    {
      this.xpPauseState.pauseOverall();
    }
    else
    {
      this.xpPauseState.unpauseOverall();
    }
  }

  saveSaveState(profile, state) {
    this.configManager.setConfiguration("xpTracker", profile, "state", state);
  }

  clearSaveState(profile) {
    this.configManager.unsetConfiguration("xpTracker", profile, "state");
  }

  loadSaveState(profile) {
    return this.configManager.getConfiguration("xpTracker", profile, "state", (XpSave).class);
  }

}

