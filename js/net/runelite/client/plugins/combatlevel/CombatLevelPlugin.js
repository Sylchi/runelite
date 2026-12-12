import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CombatLevelConfig } from './CombatLevelConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Client } from '../../../api/Client.js';
import { Experience } from '../../../api/Experience.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { WorldType } from '../../../api/WorldType.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { StatChanged } from '../../../api/events/StatChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CombatLevelOverlay } from './CombatLevelOverlay.js';

export class CombatLevelPlugin extends Plugin {
  static __f_DECIMAL_FORMAT_done = false;
  static get DECIMAL_FORMAT() {
    if (!CombatLevelPlugin.__f_DECIMAL_FORMAT_done) { CombatLevelPlugin.__f_DECIMAL_FORMAT_done = true; CombatLevelPlugin.__f_DECIMAL_FORMAT = new DecimalFormat("#.###"); }
    return CombatLevelPlugin.__f_DECIMAL_FORMAT;
  }
  static set DECIMAL_FORMAT(v) { CombatLevelPlugin.__f_DECIMAL_FORMAT = v; CombatLevelPlugin.__f_DECIMAL_FORMAT_done = true; }
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!CombatLevelPlugin.__f_CONFIG_GROUP_done) { CombatLevelPlugin.__f_CONFIG_GROUP_done = true; CombatLevelPlugin.__f_CONFIG_GROUP = "combatlevel"; }
    return CombatLevelPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { CombatLevelPlugin.__f_CONFIG_GROUP = v; CombatLevelPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_ATTACK_RANGE_CONFIG_KEY_done = false;
  static get ATTACK_RANGE_CONFIG_KEY() {
    if (!CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY_done) { CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY_done = true; CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY = "wildernessAttackLevelRange"; }
    return CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY;
  }
  static set ATTACK_RANGE_CONFIG_KEY(v) { CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY = v; CombatLevelPlugin.__f_ATTACK_RANGE_CONFIG_KEY_done = true; }
  static __f_WILDERNESS_LEVEL_PATTERN_done = false;
  static get WILDERNESS_LEVEL_PATTERN() {
    if (!CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN_done) { CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN_done = true; CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN = Pattern.compile("^Level: (\\d+)$"); }
    return CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN;
  }
  static set WILDERNESS_LEVEL_PATTERN(v) { CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN = v; CombatLevelPlugin.__f_WILDERNESS_LEVEL_PATTERN_done = true; }
  static __f_MIN_COMBAT_LEVEL_done = false;
  static get MIN_COMBAT_LEVEL() {
    if (!CombatLevelPlugin.__f_MIN_COMBAT_LEVEL_done) { CombatLevelPlugin.__f_MIN_COMBAT_LEVEL_done = true; CombatLevelPlugin.__f_MIN_COMBAT_LEVEL = 3; }
    return CombatLevelPlugin.__f_MIN_COMBAT_LEVEL;
  }
  static set MIN_COMBAT_LEVEL(v) { CombatLevelPlugin.__f_MIN_COMBAT_LEVEL = v; CombatLevelPlugin.__f_MIN_COMBAT_LEVEL_done = true; }
  static __f_COMBAT_LEVEL_SECTION_TEXT_done = false;
  static get COMBAT_LEVEL_SECTION_TEXT() {
    if (!CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT_done) { CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT_done = true; CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT = "Combat Level:"; }
    return CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT;
  }
  static set COMBAT_LEVEL_SECTION_TEXT(v) { CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT = v; CombatLevelPlugin.__f_COMBAT_LEVEL_SECTION_TEXT_done = true; }
  static __f_CHARACTER_SUMMARY_GREEN_done = false;
  static get CHARACTER_SUMMARY_GREEN() {
    if (!CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN_done) { CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN_done = true; CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN = Color.decode("#0dc10d"); }
    return CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN;
  }
  static set CHARACTER_SUMMARY_GREEN(v) { CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN = v; CombatLevelPlugin.__f_CHARACTER_SUMMARY_GREEN_done = true; }
  client;
  config;
  overlay;
  overlayManager;
  combatLevelStr;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "CombatLevelConfig", anns: ["Inject"] },
    overlay: { type: "CombatLevelOverlay", anns: ["Inject"], ctor: () => CombatLevelOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CombatLevelPlugin.__clinitDone) return;
    CombatLevelPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((CombatLevelConfig).class);
  }

  startUp() {
    let combatLevel = Experience.getCombatLevelPrecise(this.client.getRealSkillLevel(Skill.ATTACK), this.client.getRealSkillLevel(Skill.STRENGTH), this.client.getRealSkillLevel(Skill.DEFENCE), this.client.getRealSkillLevel(Skill.HITPOINTS), this.client.getRealSkillLevel(Skill.MAGIC), this.client.getRealSkillLevel(Skill.RANGED), this.client.getRealSkillLevel(Skill.PRAYER));
    (this.combatLevelStr = CombatLevelPlugin.DECIMAL_FORMAT.format(combatLevel));
    this.overlayManager.add(this.overlay);
    if (this.config.wildernessAttackLevelRange())
    {
      this.appendAttackLevelRangeText();
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    let combatLevelWidget = this.client.getWidget(InterfaceID.CombatInterface.LEVEL);
    if ((combatLevelWidget != null))
    {
      let widgetText = combatLevelWidget.getText();
      if (widgetText.contains("."))
      {
        combatLevelWidget.setText(widgetText.substring(0, widgetText.indexOf(".")));
      }
    }
    this.shutDownAttackLevelRange();
  }

  onStatChanged(statChanged) {
    let skill = statChanged.getSkill();
    if ((((((((skill == Skill.ATTACK) || (skill == Skill.DEFENCE)) || (skill == Skill.STRENGTH)) || (skill == Skill.HITPOINTS)) || (skill == Skill.MAGIC)) || (skill == Skill.PRAYER)) || (skill == Skill.RANGED)))
    {
      let combatLevel = Experience.getCombatLevelPrecise(this.client.getRealSkillLevel(Skill.ATTACK), this.client.getRealSkillLevel(Skill.STRENGTH), this.client.getRealSkillLevel(Skill.DEFENCE), this.client.getRealSkillLevel(Skill.HITPOINTS), this.client.getRealSkillLevel(Skill.MAGIC), this.client.getRealSkillLevel(Skill.RANGED), this.client.getRealSkillLevel(Skill.PRAYER));
      (this.combatLevelStr = CombatLevelPlugin.DECIMAL_FORMAT.format(combatLevel));
    }
  }

  onConfigChanged(event) {
    if (((!__eq(CombatLevelPlugin.CONFIG_GROUP, event.getGroup())) || (!__eq(CombatLevelPlugin.ATTACK_RANGE_CONFIG_KEY, event.getKey()))))
    {
      return;
    }
    if (this.config.wildernessAttackLevelRange())
    {
      this.appendAttackLevelRangeText();
    }
    else
    {
      this.shutDownAttackLevelRange();
    }
  }

  onScriptPreFired(scriptPreFired) {
    let scriptId = scriptPreFired.getScriptId();
    if ((((scriptId != ScriptID.ACCOUNT_SUMMARY_TEXT_FORMAT) && (scriptId != ScriptID.ACCOUNT_SUMMARY_SECTION_FORMAT)) || (!this.config.showPreciseCombatLevel())))
    {
      return;
    }
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    if ((scriptId == ScriptID.ACCOUNT_SUMMARY_TEXT_FORMAT))
    {
      let levelText = Text.removeTags(objectStack[(objectStackSize - 1)]);
      if ((this.client.getLocalPlayer().getCombatLevel() != Integer.parseInt(levelText)))
      {
        return;
      }
    }
    else
    {
      let sectionText = Text.removeTags(objectStack[(objectStackSize - 3)]);
      if ((!__eq(CombatLevelPlugin.COMBAT_LEVEL_SECTION_TEXT, sectionText)))
      {
        return;
      }
    }
    let combatLevelPrecise = Experience.getCombatLevelPrecise(this.client.getRealSkillLevel(Skill.ATTACK), this.client.getRealSkillLevel(Skill.STRENGTH), this.client.getRealSkillLevel(Skill.DEFENCE), this.client.getRealSkillLevel(Skill.HITPOINTS), this.client.getRealSkillLevel(Skill.MAGIC), this.client.getRealSkillLevel(Skill.RANGED), this.client.getRealSkillLevel(Skill.PRAYER));
    (objectStack[(objectStackSize - 1)] = ColorUtil.wrapWithColorTag(CombatLevelPlugin.DECIMAL_FORMAT.format(combatLevelPrecise), CombatLevelPlugin.CHARACTER_SUMMARY_GREEN));
  }

  onScriptPostFired(scriptPostFired) {
    if (((scriptPostFired.getScriptId() == ScriptID.PVP_WIDGET_BUILDER) && this.config.wildernessAttackLevelRange()))
    {
      this.appendAttackLevelRangeText();
    }
    if (((scriptPostFired.getScriptId() == ScriptID.COMBAT_INTERFACE_SETUP) && this.config.showPreciseCombatLevel()))
    {
      let combatLevelWidget = this.client.getWidget(InterfaceID.CombatInterface.LEVEL);
      combatLevelWidget.setText(("Combat Lvl: " + this.combatLevelStr));
    }
  }

  appendAttackLevelRangeText() {
    let wildernessLevelWidget = this.client.getWidget(InterfaceID.PvpIcons.WILDERNESSLEVEL);
    if ((wildernessLevelWidget == null))
    {
      return;
    }
    let wildernessLevelText = wildernessLevelWidget.getText();
    let m = CombatLevelPlugin.WILDERNESS_LEVEL_PATTERN.matcher(wildernessLevelText);
    if (((!m.matches()) || WorldType.isPvpWorld(this.client.getWorldType())))
    {
      return;
    }
    let wildernessLevel = Integer.parseInt(m.group(1));
    let combatLevel = this.client.getLocalPlayer().getCombatLevel();
    wildernessLevelWidget.setText(((wildernessLevelText + "<br>") + CombatLevelPlugin.combatAttackRange(combatLevel, wildernessLevel)));
  }

  shutDownAttackLevelRange() {
    if (WorldType.isPvpWorld(this.client.getWorldType()))
    {
      return;
    }
    let wildernessLevelWidget = this.client.getWidget(InterfaceID.PvpIcons.WILDERNESSLEVEL);
    if ((wildernessLevelWidget != null))
    {
      let wildernessLevelText = wildernessLevelWidget.getText();
      if (wildernessLevelText.contains("<br>"))
      {
        wildernessLevelWidget.setText(wildernessLevelText.substring(0, wildernessLevelText.indexOf("<br>")));
      }
    }
  }

  static combatAttackRange(combatLevel, wildernessLevel) {
    CombatLevelPlugin.__clinit();
    return ((Math.max(CombatLevelPlugin.MIN_COMBAT_LEVEL, (combatLevel - wildernessLevel)) + "-") + Math.min(Experience.MAX_COMBAT_LEVEL, (combatLevel + wildernessLevel)));
  }

}

