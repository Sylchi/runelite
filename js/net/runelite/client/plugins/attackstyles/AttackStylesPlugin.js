import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AttackStyle } from './AttackStyle.js';
import { AttackStylesConfig } from './AttackStylesConfig.js';
import { HashBasedTable } from '../../../../../../tools/runtime/com/google/common/collect/HashBasedTable.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumID } from '../../../api/EnumID.js';
import { GameState } from '../../../api/GameState.js';
import { ParamID } from '../../../api/ParamID.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { Skill } from '../../../api/Skill.js';
import { StructComposition } from '../../../api/StructComposition.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { CASTING } from './AttackStyle.js';
import { DEFENSIVE } from './AttackStyle.js';
import { DEFENSIVE_CASTING } from './AttackStyle.js';
import { OTHER } from './AttackStyle.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { AttackStylesOverlay } from './AttackStylesOverlay.js';

export class AttackStylesPlugin extends Plugin {
  equippedWeaponTypeVarbit = (-1);
  attackStyle;
  prevAttackStyle;
  warnedSkills = EnumSet.noneOf((Skill).class);
  warnedSkillSelected;
  widgetsToHide = HashBasedTable.create();
  client;
  clientThread;
  config;
  overlayManager;
  overlay;
  chatManager;
  notifier;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "AttackStylesConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "AttackStylesOverlay", anns: ["Inject"], ctor: () => AttackStylesOverlay },
    chatManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (AttackStylesPlugin.__clinitDone) return;
    AttackStylesPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((AttackStylesConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.clientThread.invoke(() => {
      this.resetWarnings();
      if ((this.client.getGameState() == GameState.LOGGED_IN))
      {
        let attackStyleVarbit = this.client.getVarpValue(VarPlayerID.COM_MODE);
        (this.equippedWeaponTypeVarbit = this.client.getVarbitValue(VarbitID.COMBAT_WEAPON_CATEGORY));
        let castingModeVarbit = this.client.getVarbitValue(VarbitID.AUTOCAST_DEFMODE);
        this.updateAttackStyle(this.equippedWeaponTypeVarbit, attackStyleVarbit, castingModeVarbit);
        this.updateWarning();
        this.processWidgets();
        this.fixListeners();
      }
});
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.clientThread.invokeLater(() => {
      this.updateWidgetsToHide(false);
      this.processWidgets();
      AttackStylesPlugin.hideWidget(this.client.getWidget(InterfaceID.CombatInterface.RETALIATE), false);
});
    this.warnedSkills.clear();
  }

  getAttackStyle() {
    return this.attackStyle;
  }

  isWarnedSkillSelected() {
    return this.warnedSkillSelected;
  }

  onScriptPreFired(ev) {
    if ((ev.getScriptId() == ScriptID.COMBAT_INTERFACE_SP))
    {
      (ev.getScriptEvent().getArguments()[1] = InterfaceID.CombatInterface.TITLE);
    }
  }

  fixListeners() {
    if ((this.client.getWidget(InterfaceID.CombatInterface.TITLE) != null))
    {
      this.client.runScript(ScriptID.COMBAT_INTERFACE_SP, InterfaceID.CombatInterface.TITLE);
    }
  }

  onScriptPostFired(scriptPostFired) {
    if ((scriptPostFired.getScriptId() == ScriptID.COMBAT_INTERFACE_SETUP))
    {
      this.processWidgets();
    }
  }

  processWidgets() {
    for (const componentId of this.widgetsToHide.row(this.equippedWeaponTypeVarbit).keySet())
    {
      AttackStylesPlugin.hideWidget(this.client.getWidget(componentId), this.widgetsToHide.get_(this.equippedWeaponTypeVarbit, componentId));
    }
    AttackStylesPlugin.hideWidget(this.client.getWidget(InterfaceID.CombatInterface.RETALIATE), this.config.hideAutoRetaliate());
  }

  onVarbitChanged(event) {
    if ((((event.getVarpId() == VarPlayerID.COM_MODE) || (event.getVarbitId() == VarbitID.COMBAT_WEAPON_CATEGORY)) || (event.getVarbitId() == VarbitID.AUTOCAST_DEFMODE)))
    {
      let currentAttackStyleVarbit = this.client.getVarpValue(VarPlayerID.COM_MODE);
      let currentEquippedWeaponTypeVarbit = this.client.getVarbitValue(VarbitID.COMBAT_WEAPON_CATEGORY);
      let currentCastingModeVarbit = this.client.getVarbitValue(VarbitID.AUTOCAST_DEFMODE);
      let weaponSwitch = (currentEquippedWeaponTypeVarbit != this.equippedWeaponTypeVarbit);
      (this.equippedWeaponTypeVarbit = currentEquippedWeaponTypeVarbit);
      this.updateAttackStyle(this.equippedWeaponTypeVarbit, currentAttackStyleVarbit, currentCastingModeVarbit);
      this.updateWarning();
      if (weaponSwitch)
      {
        this.processWidgets();
      }
    }
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "attackIndicator"))
    {
      let enabled = __eq(Boolean.TRUE.toString(), event.getNewValue());
      this.clientThread.invokeLater(() => {
        switch (event.getKey()) {
          case "warnForDefensive":
          case "warnForAttack":
          case "warnForStrength":
          case "warnForRanged":
          case "warnForMagic":
          case "removeWarnedStyles":
        }
        this.updateWarning();
        this.processWidgets();
});
    }
  }

  onGameTick(gameTick) {
    if (((this.attackStyle != this.prevAttackStyle) && this.warnedSkillSelected))
    {
      if (this.config.showChatWarnings())
      {
        let message = new ChatMessageBuilder().append(ChatColorType.HIGHLIGHT).append(("Your attack style has been changed to " + this.attackStyle.getName())).build();
        this.chatManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      }
      this.notifier.notify(this.config.warningNotification(), (("Attack style changed to " + this.attackStyle.getName()) + "!"));
    }
    (this.prevAttackStyle = this.attackStyle);
  }

  resetWarnings() {
    this.updateWarnedSkills(this.config.warnForAttack(), Skill.ATTACK);
    this.updateWarnedSkills(this.config.warnForStrength(), Skill.STRENGTH);
    this.updateWarnedSkills(this.config.warnForDefence(), Skill.DEFENCE);
    this.updateWarnedSkills(this.config.warnForRanged(), Skill.RANGED);
    this.updateWarnedSkills(this.config.warnForMagic(), Skill.MAGIC);
  }

  updateAttackStyle(equippedWeaponType, attackStyleIndex, castingMode) {
    let attackStyles = this.getWeaponTypeStyles(equippedWeaponType);
    if ((attackStyleIndex < attackStyles.length))
    {
      if ((attackStyleIndex == 4))
      {
        (attackStyleIndex += castingMode);
      }
      (this.attackStyle = attackStyles[attackStyleIndex]);
      if ((this.attackStyle == null))
      {
        (this.attackStyle = OTHER);
      }
    }
  }

  getWeaponTypeStyles(weaponType) {
    let weaponStyleEnum = this.client.getEnum(EnumID.WEAPON_STYLES).getIntValue(weaponType);
    if ((weaponStyleEnum == (-1)))
    {
      if ((weaponType == 22))
      {
        return [AttackStyle.ACCURATE, AttackStyle.AGGRESSIVE, null, DEFENSIVE, CASTING, DEFENSIVE_CASTING];
      }
      if ((weaponType == 30))
      {
        return [AttackStyle.ACCURATE, AttackStyle.AGGRESSIVE, AttackStyle.AGGRESSIVE, DEFENSIVE];
      }
      return new Array(0);
    }
    let weaponStyleStructs = this.client.getEnum(weaponStyleEnum).getIntVals();
    let styles = new Array(weaponStyleStructs.length);
    let i = 0;
    for (const style of weaponStyleStructs)
    {
      let attackStyleStruct = this.client.getStructComposition(style);
      let attackStyleName = attackStyleStruct.getStringValue(ParamID.ATTACK_STYLE_NAME);
      let attackStyle = AttackStyle.valueOf(attackStyleName.toUpperCase());
      if ((attackStyle == OTHER))
      {
        (i++);
        continue;
      }
      if (((i == 5) && (attackStyle == DEFENSIVE)))
      {
        (attackStyle = DEFENSIVE_CASTING);
      }
      (styles[(i++)] = attackStyle);
    }
    return styles;
  }

  updateWarnedSkills(enabled, skill) {
    if (enabled)
    {
      this.warnedSkills.add(skill);
    }
    else
    {
      this.warnedSkills.remove(skill);
    }
  }

  updateWarning() {
    (this.warnedSkillSelected = false);
    if ((this.attackStyle != null))
    {
      for (const skill of this.attackStyle.getSkills())
      {
        if (this.warnedSkills.contains(skill))
        {
          (this.warnedSkillSelected = true);
          break;
        }
      }
    }
    this.updateWidgetsToHide(this.config.removeWarnedStyles());
  }

  updateWidgetsToHide(enabled) {
    let attackStyles = this.getWeaponTypeStyles(this.equippedWeaponTypeVarbit);
    for (let i = 0; (i < attackStyles.length); (i++))
    {
      let attackStyle = attackStyles[i];
      if ((attackStyle == null))
      {
        continue;
      }
      let warnedSkill = false;
      for (const skill of attackStyle.getSkills())
      {
        if (this.warnedSkills.contains(skill))
        {
          (warnedSkill = true);
          break;
        }
      }
      switch (i) {
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
      }
    }
  }

  static hideWidget(widget, hidden) {
    AttackStylesPlugin.__clinit();
    if ((widget != null))
    {
      widget.setHidden(hidden);
    }
  }

  getWarnedSkills() {
    return this.warnedSkills;
  }

  getHiddenWidgets() {
    return this.widgetsToHide;
  }

}

