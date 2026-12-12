import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RunEnergyConfig } from './RunEnergyConfig.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Skill } from '../../../api/Skill.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { RunEnergyPlugin } from './RunEnergyPlugin.js';

export class RunEnergyPluginTest {
  runEnergyPlugin;
  configManager;
  runEnergyConfig;
  chatMessageManager;
  overlayManager;
  client;

  static __fieldAnns = {
    runEnergyPlugin: { type: "RunEnergyPlugin", anns: ["Inject"], ctor: () => RunEnergyPlugin },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    runEnergyConfig: { type: "RunEnergyConfig", anns: ["Mock","Bind"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RunEnergyPluginTest.__clinitDone) return;
    RunEnergyPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.configManager.getRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", (Integer).class)).thenReturn(1);
  }

  testChargeMessage() {
    let chargeMessage = "You load your Ring of endurance with 1 stamina dose.<br>It now has 669 charges.";
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", chargeMessage, "", 0);
    this.runEnergyPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", 669);
  }

  testCheckMessage() {
    let checkMessage = "Your Ring of endurance is charged with 52 stamina doses.";
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", checkMessage, "", 0);
    this.runEnergyPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", 52);
  }

  testCheck1000() {
    let checkMessage = "Your Ring of endurance is charged with 1,000 stamina doses.";
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", checkMessage, "", 0);
    this.runEnergyPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", 1000);
  }

  testPotionMessage() {
    let potionMessage = "Your Ring of endurance doubles the duration of your stamina potion's effect.";
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", potionMessage, "", 0);
    this.runEnergyPlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", 0);
  }

  testUncharge() {
    when(this.client.getIntStack()).thenReturn([1, ItemID.RING_OF_ENDURANCE]);
    when(this.client.getIntStackSize()).thenReturn(1);
    when(this.client.getTickCount()).thenReturn(1);
    let enduranceWidget = mock((Widget).class);
    when(this.client.getWidget(InterfaceID.Confirmdestroy.NAME)).thenReturn(enduranceWidget);
    when(enduranceWidget.getText()).thenReturn("Ring of endurance");
    let scriptCallbackEvent = new ScriptCallbackEvent();
    scriptCallbackEvent.setEventName("destroyOnOpKey");
    this.runEnergyPlugin.onScriptCallbackEvent(scriptCallbackEvent);
    verify(this.configManager).setRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", 0);
  }

  testEstimatedRuntimeRemaining() {
    let equipment = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    when(equipment.count(ItemID.RING_OF_ENDURANCE)).thenReturn(1);
    when(this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE)).thenReturn(1);
    when(this.client.getEnergy()).thenReturn(10000);
    when(this.client.getBoostedSkillLevel(Skill.AGILITY)).thenReturn(99);
    assertEquals("500s", this.runEnergyPlugin.getEstimatedRunTimeRemaining(true));
    when(this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE)).thenReturn(0);
    when(this.configManager.getRSProfileConfiguration(RunEnergyConfig.GROUP_NAME, "ringOfEnduranceCharges", (Integer).class)).thenReturn(512);
    assertEquals("2:57", this.runEnergyPlugin.getEstimatedRunTimeRemaining(false));
  }

}

