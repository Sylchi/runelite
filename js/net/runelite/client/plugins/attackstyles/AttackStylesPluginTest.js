import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AttackStyle } from './AttackStyle.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { ParamID } from '../../../api/ParamID.js';
import { Skill } from '../../../api/Skill.js';
import { StructComposition } from '../../../api/StructComposition.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { Notification } from '../../config/Notification.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doAnswer } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { AttackStylesConfig } from './AttackStylesConfig.js';
import { AttackStylesPlugin } from './AttackStylesPlugin.js';

export class AttackStylesPluginTest {
  client;
  clientThread;
  overlayManager;
  attackConfig;
  chatMessageManager;
  notifier;
  attackPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    attackConfig: { type: "AttackStylesConfig", anns: ["Mock","Bind"], ctor: () => AttackStylesConfig },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    attackPlugin: { type: "AttackStylesPlugin", anns: ["Inject"], ctor: () => AttackStylesPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (AttackStylesPluginTest.__clinitDone) return;
    AttackStylesPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    doAnswer((a) => {
      let r = a.getArgument(0);
      r.run();
      return null;
}).when(this.clientThread).invokeLater(any((Runnable).class));
    let TYPE_ENUM_ID = 1;
    let STYLE_STRUCT_IDS = [2, 3, 4, 5];
    let STYLE_NAME = ["Accurate", "Aggressive", "Controlled", "Defensive"];
    let stylesEnum = mock((EnumComposition).class);
    when(stylesEnum.getIntValue(4)).thenReturn(TYPE_ENUM_ID);
    let typeEnum = mock((EnumComposition).class);
    when(typeEnum.getIntVals()).thenReturn(STYLE_STRUCT_IDS);
    let empty = mock((EnumComposition).class);
    when(empty.getIntVals()).thenReturn(new Int32Array(0));
    when(this.client.getEnum(EnumID.WEAPON_STYLES)).thenReturn(stylesEnum);
    when(this.client.getEnum(TYPE_ENUM_ID)).thenReturn(typeEnum);
    when(this.client.getEnum(0)).thenReturn(empty);
    let i = 0;
    for (const styleStructId of STYLE_STRUCT_IDS)
    {
      let s = mock((StructComposition).class);
      when(s.getStringValue(ParamID.ATTACK_STYLE_NAME)).thenReturn(STYLE_NAME[(i++)]);
      when(this.client.getStructComposition(styleStructId)).thenReturn(s);
    }
    when(this.attackConfig.warningNotification()).thenReturn(Notification.OFF);
  }

  testWarning() {
    let warnForAttackEvent = new ConfigChanged();
    warnForAttackEvent.setGroup("attackIndicator");
    warnForAttackEvent.setKey("warnForAttack");
    warnForAttackEvent.setNewValue("true");
    this.attackPlugin.onConfigChanged(warnForAttackEvent);
    let warnedSkills = this.attackPlugin.getWarnedSkills();
    assertTrue(warnedSkills.contains(Skill.ATTACK));
    when(this.client.getVarbitValue(VarbitID.COMBAT_WEAPON_CATEGORY)).thenReturn(4);
    when(this.client.getVarpValue(VarPlayerID.COM_MODE)).thenReturn(AttackStyle.ACCURATE.ordinal());
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.COM_MODE);
    this.attackPlugin.onVarbitChanged(varbitChanged);
    assertTrue(this.attackPlugin.isWarnedSkillSelected());
    this.attackPlugin.onGameTick(new GameTick());
    verify(this.notifier).notify(any((Notification).class), eq("Attack style changed to Accurate!"));
    when(this.client.getVarpValue(VarPlayerID.COM_MODE)).thenReturn(AttackStyle.AGGRESSIVE.ordinal());
    this.attackPlugin.onVarbitChanged(varbitChanged);
    (warnedSkills = this.attackPlugin.getWarnedSkills());
    assertTrue(warnedSkills.contains(Skill.ATTACK));
    assertFalse(this.attackPlugin.isWarnedSkillSelected());
  }

  testHiddenWidget() {
    let warnForAttackEvent = new ConfigChanged();
    warnForAttackEvent.setGroup("attackIndicator");
    warnForAttackEvent.setKey("warnForAttack");
    warnForAttackEvent.setNewValue("true");
    lenient().when(this.attackConfig.warnForAttack()).thenReturn(true);
    this.attackPlugin.onConfigChanged(warnForAttackEvent);
    let atkWidget = mock((Widget).class);
    let strWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.CombatInterface._0)).thenReturn(atkWidget);
    when(this.client.getWidget(InterfaceID.CombatInterface._1)).thenReturn(strWidget);
    when(atkWidget.isHidden()).thenAnswer((x) => this.isAtkHidden());
    when(strWidget.isHidden()).thenAnswer((x) => this.isStrHidden());
    when(this.client.getVarbitValue(VarbitID.COMBAT_WEAPON_CATEGORY)).thenReturn(4);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarbitId(VarbitID.COMBAT_WEAPON_CATEGORY);
    this.attackPlugin.onVarbitChanged(varbitChanged);
    let warnedSkills = this.attackPlugin.getWarnedSkills();
    assertTrue(warnedSkills.contains(Skill.ATTACK));
    let hideWidgetEvent = new ConfigChanged();
    hideWidgetEvent.setGroup("attackIndicator");
    hideWidgetEvent.setKey("removeWarnedStyles");
    hideWidgetEvent.setNewValue("true");
    when(this.attackConfig.removeWarnedStyles()).thenReturn(true);
    this.attackPlugin.onConfigChanged(hideWidgetEvent);
    assertTrue(atkWidget.isHidden());
    let warnForStrengthEvent = new ConfigChanged();
    warnForStrengthEvent.setGroup("attackIndicator");
    warnForStrengthEvent.setKey("warnForStrength");
    warnForStrengthEvent.setNewValue("true");
    lenient().when(this.attackConfig.warnForStrength()).thenReturn(true);
    this.attackPlugin.onConfigChanged(warnForStrengthEvent);
    assertTrue(strWidget.isHidden());
    hideWidgetEvent.setGroup("attackIndicator");
    hideWidgetEvent.setKey("removeWarnedStyles");
    hideWidgetEvent.setNewValue("false");
    when(this.attackConfig.removeWarnedStyles()).thenReturn(false);
    this.attackPlugin.onConfigChanged(hideWidgetEvent);
    assertFalse(this.attackPlugin.getHiddenWidgets().get_(4, InterfaceID.CombatInterface._0));
    assertFalse(this.attackPlugin.getHiddenWidgets().get_(4, InterfaceID.CombatInterface._2));
  }

  isAtkHidden() {
    if ((this.attackPlugin.getHiddenWidgets().size() == 0))
    {
      return false;
    }
    return this.attackPlugin.getHiddenWidgets().get_(4, InterfaceID.CombatInterface._0);
  }

  isStrHidden() {
    if ((this.attackPlugin.getHiddenWidgets().size() == 0))
    {
      return false;
    }
    return this.attackPlugin.getHiddenWidgets().get_(4, InterfaceID.CombatInterface._1);
  }

}

