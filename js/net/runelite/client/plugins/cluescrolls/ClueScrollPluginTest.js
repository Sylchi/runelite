import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EnumComposition } from '../../../api/EnumComposition.js';
import { EnumID } from '../../../api/EnumID.js';
import { IndexedObjectSet } from '../../../api/IndexedObjectSet.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Player } from '../../../api/Player.js';
import { Scene } from '../../../api/Scene.js';
import { WorldView } from '../../../api/WorldView.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { BankTagsService } from '../banktags/BankTagsService.js';
import { TagManager } from '../banktags/TagManager.js';
import { HotColdLocation } from './clues/hotcold/HotColdLocation.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { hasItem } from '../../../../../../tools/runtime/org/hamcrest/CoreMatchers.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertThat } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { reset } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { times } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { ClueScrollConfig } from './ClueScrollConfig.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollPluginTest {
  client;
  scene;
  clientThread;
  plugin;
  developerMode;
  config;
  overlayManager;
  itemManager;
  tagManager;
  configManager;
  chatboxPanelManager;
  bankTagsService;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    scene: { type: "Scene", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    plugin: { type: "ClueScrollPlugin", anns: ["Inject"], ctor: () => ClueScrollPlugin },
    developerMode: { type: "boolean", anns: ["Bind","Named(developerMode)"] },
    config: { type: "ClueScrollConfig", anns: ["Mock","Bind"], ctor: () => ClueScrollConfig },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    tagManager: { type: "TagManager", anns: ["Mock","Bind"], ctor: () => TagManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Mock","Bind"], ctor: () => ChatboxPanelManager },
    bankTagsService: { type: "BankTagsService", anns: ["Mock","Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollPluginTest.__clinitDone) return;
    ClueScrollPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testLocationHintArrowCleared() {
    let clueWidget = mock((Widget).class);
    when(clueWidget.getText()).thenReturn("Buried beneath the ground, who knows where it's found. Lucky for you, A man called Reldo may have a clue.");
    let hotColdMessage = new ChatMessage();
    hotColdMessage.setType(ChatMessageType.GAMEMESSAGE);
    let localPlayer = mock((Player).class);
    when(this.client.getWidget(InterfaceID.TrailCluetext.TEXT)).thenReturn(clueWidget);
    when(this.client.getLocalPlayer()).thenReturn(localPlayer);
    when(this.client.getPlane()).thenReturn(0);
    let wv = mock((WorldView).class);
    when(this.client.getTopLevelWorldView()).thenReturn(wv);
    let npcs = mock((IndexedObjectSet).class);
    when(npcs.iterator()).thenReturn(Collections.emptyIterator());
    when(wv.npcs()).thenReturn(npcs);
    when(this.config.displayHintArrows()).thenReturn(true);
    let clueSetupHintArrowClears = 0;
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TRAIL_CLUETEXT);
    this.plugin.onWidgetLoaded(widgetLoaded);
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    verify(this.client, times((clueSetupHintArrowClears++))).clearHintArrow();
    when(localPlayer.getWorldLocation()).thenReturn(new WorldPoint(3208, 3254, 0));
    hotColdMessage.setMessage("The device is hot.");
    this.plugin.onChatMessage(hotColdMessage);
    when(localPlayer.getWorldLocation()).thenReturn(new WorldPoint(3105, 3265, 0));
    when(wv.getBaseX()).thenReturn(3056);
    when(wv.getBaseY()).thenReturn(3216);
    when(wv.getSizeX()).thenReturn(104);
    when(wv.getSizeY()).thenReturn(104);
    this.plugin.onGameTick(new GameTick());
    verify(this.client, times((clueSetupHintArrowClears++))).clearHintArrow();
    verify(this.client).setHintArrow(HotColdLocation.DRAYNOR_WHEAT_FIELD.getWorldPoint());
    hotColdMessage.setMessage("The device is hot, and warmer than last time.");
    this.plugin.onChatMessage(hotColdMessage);
    this.plugin.onGameTick(new GameTick());
    verify(this.client, times((clueSetupHintArrowClears++))).clearHintArrow();
    verify(this.client, times(1)).setHintArrow(any((WorldPoint).class));
  }

  testSTASHMarkerPersistence() {
    let wv = mock((WorldView).class);
    when(this.client.getTopLevelWorldView()).thenReturn(wv);
    let npcs = mock((IndexedObjectSet).class);
    when(npcs.iterator()).thenReturn(Collections.emptyIterator());
    when(wv.npcs()).thenReturn(npcs);
    let clueWidget = mock((Widget).class);
    when(clueWidget.getText()).thenReturn("Spin in the Varrock Castle courtyard. Equip a black axe, a coif and a ruby ring.");
    when(this.client.getWidget(InterfaceID.TrailCluetext.TEXT)).thenReturn(clueWidget);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TRAIL_CLUETEXT);
    this.plugin.onWidgetLoaded(widgetLoaded);
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    let menuOptionClicked = mock((MenuOptionClicked).class);
    when(menuOptionClicked.getMenuOption()).thenReturn("Search");
    lenient().when(menuOptionClicked.getMenuTarget()).thenReturn("<col=ffff>STASH unit (easy)");
    when(menuOptionClicked.getId()).thenReturn(ObjectID.HH_EASY_EXP1);
    this.plugin.onMenuOptionClicked(menuOptionClicked);
    let withdrawMessage = new ChatMessage();
    withdrawMessage.setType(ChatMessageType.GAMEMESSAGE);
    withdrawMessage.setMessage("You withdraw your items from the STASH unit.");
    this.plugin.onChatMessage(withdrawMessage);
    assertNotNull(this.plugin.getActiveSTASHClue());
    when(clueWidget.getText()).thenReturn("Talk to the bartender of the Rusty Anchor in Port Sarim.");
    reset(this.clientThread);
    widgetLoaded.setGroupId(InterfaceID.TRAIL_CLUETEXT);
    this.plugin.onWidgetLoaded(widgetLoaded);
    (captor = ArgumentCaptor.forClass((Runnable).class));
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    assertNotNull(this.plugin.getActiveSTASHClue());
    let depositMessage = new ChatMessage();
    depositMessage.setType(ChatMessageType.GAMEMESSAGE);
    depositMessage.setMessage("You deposit your items into the STASH unit.");
    this.plugin.onChatMessage(depositMessage);
    assertNull(this.plugin.getActiveSTASHClue());
    this.plugin.onMenuOptionClicked(menuOptionClicked);
    this.plugin.onChatMessage(withdrawMessage);
    assertNull(this.plugin.getActiveSTASHClue());
  }

  testThatRunepouchIsAddedToInventory() {
    let container = mock((ItemContainer).class);
    let event = new ItemContainerChanged(InventoryID.INV, container);
    let inventory = [new Item(ItemID.COINS, 100), new Item(ItemID.MITHRIL_BAR, 1), new Item(ItemID.MITHRIL_BAR, 1), new Item(ItemID.MITHRIL_BAR, 1), new Item(ItemID.SOULRUNE, 30), new Item(ItemID.COSMICRUNE, 100), new Item(ItemID.BH_RUNE_POUCH, 1), new Item(ItemID.SPADE, 1), new Item(ItemID.TRAIL_CLUE_MASTER, 1)];
    when(container.getItems()).thenReturn(inventory);
    when(container.contains(ItemID.BH_RUNE_POUCH)).thenReturn(true);
    when(this.client.getVarbitValue(VarbitID.RUNE_POUCH_TYPE_1)).thenReturn(9);
    when(this.client.getVarbitValue(VarbitID.RUNE_POUCH_QUANTITY_1)).thenReturn(20);
    when(this.client.getVarbitValue(VarbitID.RUNE_POUCH_TYPE_3)).thenReturn(4);
    when(this.client.getVarbitValue(VarbitID.RUNE_POUCH_QUANTITY_3)).thenReturn(4000);
    let enumComposition = mock((EnumComposition).class);
    when(enumComposition.getIntValue(9)).thenReturn(ItemID.COSMICRUNE);
    when(enumComposition.getIntValue(4)).thenReturn(ItemID.FIRERUNE);
    when(this.client.getEnum(EnumID.RUNEPOUCH_RUNE)).thenReturn(enumComposition);
    this.plugin.onItemContainerChanged(event);
    assertFalse(__eq(Arrays, inventory, this.plugin.getInventoryItems()));
    let inventoryList = Arrays.asList(this.plugin.getInventoryItems());
    assertThat(inventoryList, hasItem(new Item(ItemID.COSMICRUNE, 120)));
    assertThat(inventoryList, hasItem(new Item(ItemID.FIRERUNE, 4000)));
  }

}

