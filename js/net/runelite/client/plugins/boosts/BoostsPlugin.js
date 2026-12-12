import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BoostIndicator } from './BoostIndicator.js';
import { BoostsConfig } from './BoostsConfig.js';
import { StatChangeIndicator } from './StatChangeIndicator.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { Prayer } from '../../../api/Prayer.js';
import { Skill } from '../../../api/Skill.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { SkillIconManager } from '../../game/SkillIconManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayMenuEntry } from '../../ui/overlay/OverlayMenuEntry.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { BoostsOverlay } from './BoostsOverlay.js';
import { CompactBoostsOverlay } from './CompactBoostsOverlay.js';

export class BoostsPlugin extends Plugin {
  static __f_BOOSTABLE_COMBAT_SKILLS_done = false;
  static get BOOSTABLE_COMBAT_SKILLS() {
    if (!BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS_done) { BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS_done = true; BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS = ImmutableSet.of_(Skill.ATTACK, Skill.STRENGTH, Skill.DEFENCE, Skill.RANGED, Skill.MAGIC); }
    return BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS;
  }
  static set BOOSTABLE_COMBAT_SKILLS(v) { BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS = v; BoostsPlugin.__f_BOOSTABLE_COMBAT_SKILLS_done = true; }
  static __f_BOOSTABLE_NON_COMBAT_SKILLS_done = false;
  static get BOOSTABLE_NON_COMBAT_SKILLS() {
    if (!BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS_done) { BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS_done = true; BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS = ImmutableSet.of_(Skill.MINING, Skill.AGILITY, Skill.SMITHING, Skill.HERBLORE, Skill.FISHING, Skill.THIEVING, Skill.COOKING, Skill.CRAFTING, Skill.FIREMAKING, Skill.FLETCHING, Skill.WOODCUTTING, Skill.RUNECRAFT, Skill.SLAYER, Skill.FARMING, Skill.CONSTRUCTION, Skill.HUNTER, Skill.SAILING); }
    return BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS;
  }
  static set BOOSTABLE_NON_COMBAT_SKILLS(v) { BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS = v; BoostsPlugin.__f_BOOSTABLE_NON_COMBAT_SKILLS_done = true; }
  notifier;
  client;
  infoBoxManager;
  overlayManager;
  boostsOverlay;
  compactBoostsOverlay;
  config;
  configManager;
  skillIconManager;
  skillsToDisplay = EnumSet.noneOf((Skill).class);
  shownSkills = EnumSet.noneOf((Skill).class);
  isChangedDown = false;
  isChangedUp = false;
  lastSkillLevels = new Int32Array(Skill.values().length);
  lastChangeDown = (-1);
  lastChangeUp = (-1);
  preserveBeenActive = false;
  lastTickMillis;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Inject"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    boostsOverlay: { type: "BoostsOverlay", anns: ["Inject"], ctor: () => BoostsOverlay },
    compactBoostsOverlay: { type: "CompactBoostsOverlay", anns: ["Inject"], ctor: () => CompactBoostsOverlay },
    config: { type: "BoostsConfig", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    skillIconManager: { type: "SkillIconManager", anns: ["Inject"], ctor: () => SkillIconManager },
    skillsToDisplay: { type: "Set", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BoostsPlugin.__clinitDone) return;
    BoostsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((BoostsConfig).class);
  }

  startUp() {
    this.convertConfig();
    let menuEntry = new OverlayMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Boosts overlay");
    this.boostsOverlay.getMenuEntries().add(menuEntry);
    this.compactBoostsOverlay.getMenuEntries().add(menuEntry);
    this.overlayManager.add(this.boostsOverlay);
    this.overlayManager.add(this.compactBoostsOverlay);
    this.updateShownSkills();
    Arrays.fill(this.lastSkillLevels, (-1));
    this.infoBoxManager.addInfoBox(new StatChangeIndicator(true, ImageUtil.loadImageResource(getClass(), "debuffed.png"), this, this.config));
    this.infoBoxManager.addInfoBox(new StatChangeIndicator(false, ImageUtil.loadImageResource(getClass(), "buffed.png"), this, this.config));
    for (const skill of Skill.values())
    {
      this.infoBoxManager.addInfoBox(new BoostIndicator(skill, this.skillIconManager.getSkillImage(skill), this, this.client, this.config));
    }
  }

  shutDown() {
    this.boostsOverlay.getMenuEntries().clear();
    this.compactBoostsOverlay.getMenuEntries().clear();
    this.overlayManager.remove(this.boostsOverlay);
    this.overlayManager.remove(this.compactBoostsOverlay);
    this.infoBoxManager.removeIf((t) => ((t instanceof BoostIndicator) || (t instanceof StatChangeIndicator)));
    (this.preserveBeenActive = false);
    (this.lastChangeDown = (-1));
    (this.lastChangeUp = (-1));
    (this.isChangedUp = false);
    (this.isChangedDown = false);
    this.skillsToDisplay.clear();
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
    }
  }

  convertConfig() {
    let migrated = this.configManager.getConfiguration("boosts", "migrated");
    if ((migrated != null))
    {
      return;
    }
    let boostThreshold = this.config.boostThreshold();
    if ((boostThreshold == 0))
    {
      this.configManager.setConfiguration("boosts", "notifyOnBoost", Notification.OFF);
      BoostsPlugin.log.debug("Disabled boosts notification due to config migration");
    }
    this.configManager.setConfiguration("boosts", "migrated", "1");
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), "boosts")))
    {
      return;
    }
    this.updateShownSkills();
    if ((this.config.displayNextBuffChange() == BoostsConfig.DisplayChangeMode.NEVER))
    {
      (this.lastChangeDown = (-1));
    }
    if ((this.config.displayNextDebuffChange() == BoostsConfig.DisplayChangeMode.NEVER))
    {
      (this.lastChangeUp = (-1));
    }
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    if (((!BoostsPlugin.BOOSTABLE_COMBAT_SKILLS.contains(skill)) && (!BoostsPlugin.BOOSTABLE_NON_COMBAT_SKILLS.contains(skill))))
    {
      return;
    }
    let skillIdx = skill.ordinal();
    let last = this.lastSkillLevels[skillIdx];
    let cur = this.client.getBoostedSkillLevel(skill);
    if ((cur == (last - 1)))
    {
      (this.lastChangeDown = this.client.getTickCount());
    }
    if ((cur == (last + 1)))
    {
      (this.lastChangeUp = this.client.getTickCount());
    }
    (this.lastSkillLevels[skillIdx] = cur);
    this.updateBoostedStats();
    let boostThreshold = this.config.boostThreshold();
    let real = this.client.getRealSkillLevel(skill);
    let lastBoost = (last - real);
    let boost = (cur - real);
    if (((boost <= boostThreshold) && (boostThreshold < lastBoost)))
    {
      this.notifier.notify(this.config.notifyOnBoost(), (skill.getName() + " level is getting low!"));
    }
  }

  onGameTick(event) {
    (this.lastTickMillis = System.currentTimeMillis());
    if ((this.getChangeUpTicks() <= 0))
    {
      switch (this.config.displayNextDebuffChange()) {
        case (typeof ALWAYS === 'undefined' ? null : ALWAYS):
        case (typeof BOOSTED === 'undefined' ? null : BOOSTED):
        case (typeof NEVER === 'undefined' ? null : NEVER):
      }
    }
    if ((this.getChangeDownTicks() <= 0))
    {
      switch (this.config.displayNextBuffChange()) {
        case (typeof ALWAYS === 'undefined' ? null : ALWAYS):
        case (typeof BOOSTED === 'undefined' ? null : BOOSTED):
        case (typeof NEVER === 'undefined' ? null : NEVER):
      }
    }
  }

  updateShownSkills() {
    switch (this.config.displayBoosts()) {
      case (typeof NONE === 'undefined' ? null : NONE):
      case (typeof COMBAT === 'undefined' ? null : COMBAT):
      case (typeof NON_COMBAT === 'undefined' ? null : NON_COMBAT):
      case (typeof BOTH === 'undefined' ? null : BOTH):
    }
    this.updateBoostedStats();
  }

  updateBoostedStats() {
    (this.isChangedDown = false);
    (this.isChangedUp = false);
    this.skillsToDisplay.clear();
    for (const skill of Skill.values())
    {
      if ((!this.shownSkills.contains(skill)))
      {
        continue;
      }
      let boosted = this.client.getBoostedSkillLevel(skill);
      let base = this.client.getRealSkillLevel(skill);
      if ((boosted > base))
      {
        (this.isChangedUp = true);
      }
      else
      if ((boosted < base))
      {
        (this.isChangedDown = true);
      }
      if ((boosted != base))
      {
        this.skillsToDisplay.add(skill);
      }
    }
  }

  getChangeDownTicks() {
    if ((((this.lastChangeDown == (-1)) || (this.config.displayNextBuffChange() == BoostsConfig.DisplayChangeMode.NEVER)) || ((this.config.displayNextBuffChange() == BoostsConfig.DisplayChangeMode.BOOSTED) && (!this.isChangedUp))))
    {
      return (-1);
    }
    let ticksSinceChange = (this.client.getTickCount() - this.lastChangeDown);
    let isPreserveActive = this.client.isPrayerActive(Prayer.PRESERVE);
    if (((isPreserveActive && ((ticksSinceChange < 75) || this.preserveBeenActive)) || (ticksSinceChange > 125)))
    {
      (this.preserveBeenActive = true);
      return (150 - ticksSinceChange);
    }
    (this.preserveBeenActive = false);
    return ((ticksSinceChange > 100) ? (125 - ticksSinceChange) : (100 - ticksSinceChange));
  }

  getChangeUpTicks() {
    if ((((this.lastChangeUp == (-1)) || (this.config.displayNextDebuffChange() == BoostsConfig.DisplayChangeMode.NEVER)) || ((this.config.displayNextDebuffChange() == BoostsConfig.DisplayChangeMode.BOOSTED) && (!this.isChangedDown))))
    {
      return (-1);
    }
    let ticksSinceChange = (this.client.getTickCount() - this.lastChangeUp);
    return (100 - ticksSinceChange);
  }

  getChangeTime(time) {
    let diff = (System.currentTimeMillis() - this.lastTickMillis);
    return ((time != (-1)) ? (((Math.trunc(((time * Constants.GAME_TICK_LENGTH) - diff) / 1000))) | 0) : time);
  }

}

