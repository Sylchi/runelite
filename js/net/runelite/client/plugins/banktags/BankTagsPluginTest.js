import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BankTagsPlugin } from './BankTagsPlugin.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ITEM_KEY_PREFIX } from './BankTagsPlugin.js';
import { TabInterface } from './tabs/TabInterface.js';
import { ClueScrollService } from '../cluescrolls/ClueScrollService.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BankTagsConfig } from './BankTagsConfig.js';
import { TagManager } from './TagManager.js';

export class BankTagsPluginTest {
  client;
  itemManager;
  bankTagsConfig;
  runeLiteConfig;
  tabInterface;
  clueScrollService;
  configManager;
  chatMessageManager;
  developerMode;
  tagManager;
  bankTagsPlugin;
  EVENT = new ScriptCallbackEvent();

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    bankTagsConfig: { type: "BankTagsConfig", anns: ["Mock","Bind"], ctor: () => BankTagsConfig },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    tabInterface: { type: "TabInterface", anns: ["Mock","Bind"], ctor: () => TabInterface },
    clueScrollService: { type: "ClueScrollService", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    developerMode: { type: "boolean", anns: ["Bind","Named(developerMode)"] },
    tagManager: { type: "TagManager", anns: ["Inject"], ctor: () => TagManager },
    bankTagsPlugin: { type: "BankTagsPlugin", anns: ["Inject"], ctor: () => BankTagsPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (BankTagsPluginTest.__clinitDone) return;
    BankTagsPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    this.EVENT.setEventName("bankSearchFilter");
    when(this.itemManager.canonicalize(ItemID.ABYSSAL_WHIP)).thenReturn(ItemID.ABYSSAL_WHIP);
    when(this.client.getIntStackSize()).thenReturn(2);
    when(this.client.getObjectStackSize()).thenReturn(1);
  }

  testExplicitSearch() {
    when(this.client.getIntStack()).thenReturn([0, ItemID.ABYSSAL_WHIP]);
    when(this.client.getObjectStack()).thenReturn(["tag:whip"]);
    when(this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, (ITEM_KEY_PREFIX + ItemID.ABYSSAL_WHIP))).thenReturn("herb,bossing,whip");
    this.bankTagsPlugin.onScriptCallbackEvent(this.EVENT);
    assertEquals(1, this.client.getIntStack()[0]);
    when(this.client.getIntStack()).thenReturn([0, ItemID.ABYSSAL_WHIP]);
    when(this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, (ITEM_KEY_PREFIX + ItemID.ABYSSAL_WHIP))).thenReturn("herb,bossing,whip long tag");
    this.bankTagsPlugin.onScriptCallbackEvent(this.EVENT);
    assertEquals(1, this.client.getIntStack()[0]);
    when(this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, (ITEM_KEY_PREFIX + ItemID.ABYSSAL_WHIP))).thenReturn("herb,bossing whip");
    this.bankTagsPlugin.onScriptCallbackEvent(this.EVENT);
    assertEquals(0, this.client.getIntStack()[0]);
  }

  testFallThrough() {
    when(this.client.getIntStack()).thenReturn([1, ItemID.ABYSSAL_WHIP]);
    when(this.client.getObjectStack()).thenReturn(["whip"]);
    when(this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, (ITEM_KEY_PREFIX + ItemID.ABYSSAL_WHIP))).thenReturn("herb,bossing");
    assertFalse(this.tagManager.findTag(ItemID.ABYSSAL_WHIP, "whip"));
    this.bankTagsPlugin.onScriptCallbackEvent(this.EVENT);
    assertEquals(1, this.client.getIntStack()[0]);
  }

  testNonExplicitSearch() {
    when(this.client.getIntStack()).thenReturn([0, ItemID.ABYSSAL_WHIP]);
    when(this.client.getObjectStack()).thenReturn(["whip"]);
    when(this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, (ITEM_KEY_PREFIX + ItemID.ABYSSAL_WHIP))).thenReturn("herb,bossing,whip long tag");
    this.bankTagsPlugin.onScriptCallbackEvent(this.EVENT);
    assertEquals(1, this.client.getIntStack()[0]);
  }

}

