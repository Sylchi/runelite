import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LootTrackerPlugin } from './LootTrackerPlugin.js';
import { LootTrackerPriceType } from './LootTrackerPriceType.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { IterableHashTable } from '../../../api/IterableHashTable.js';
import { MessageNode } from '../../../api/MessageNode.js';
import { Player } from '../../../api/Player.js';
import { Skill } from '../../../api/Skill.js';
import { WorldView } from '../../../api/WorldView.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { SessionManager } from '../../account/SessionManager.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStack } from '../../game/ItemStack.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { GOLEM_CRAFTING_EVENT } from './LootTrackerPlugin.js';
import { ZOMBIE_PIRATE_LOCKER_EVENT } from './LootTrackerPlugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyCollection } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { doNothing } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { doReturn } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { spy } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { LootTrackerClient } from './LootTrackerClient.js';
import { LootTrackerConfig } from './LootTrackerConfig.js';

export class LootTrackerPluginTest {
  static __f_HERB_IDS_TO_NAMES_done = false;
  static get HERB_IDS_TO_NAMES() {
    if (!LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES_done) { LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES_done = true; LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES = ImmutableMap.builder().put(ItemID.UNIDENTIFIED_GUAM, "Grimy guam leaf").put(ItemID.UNIDENTIFIED_MARENTILL, "Grimy marrentill").put(ItemID.UNIDENTIFIED_TARROMIN, "Grimy tarromin").put(ItemID.UNIDENTIFIED_HARRALANDER, "Grimy harralander").put(ItemID.UNIDENTIFIED_RANARR, "Grimy ranarr weed").put(ItemID.UNIDENTIFIED_IRIT, "Grimy irit leaf").put(ItemID.UNIDENTIFIED_AVANTOE, "Grimy avantoe").put(ItemID.UNIDENTIFIED_KWUARM, "Grimy kwuarm").put(ItemID.UNIDENTIFIED_SNAPDRAGON, "Grimy snapdragon").put(ItemID.UNIDENTIFIED_CADANTINE, "Grimy cadantine").put(ItemID.UNIDENTIFIED_LANTADYME, "Grimy lantadyme").put(ItemID.UNIDENTIFIED_DWARF_WEED, "Grimy dwarf weed").put(ItemID.UNIDENTIFIED_TORSTOL, "Grimy torstol").build(); }
    return LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES;
  }
  static set HERB_IDS_TO_NAMES(v) { LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES = v; LootTrackerPluginTest.__f_HERB_IDS_TO_NAMES_done = true; }
  scheduledExecutorService;
  client;
  spriteManager;
  lootTrackerPlugin;
  lootTrackerConfig;
  sessionManager;
  itemManager;
  chatMessageManager;
  lootTrackerClient;
  configManager;
  clientToolbar;
  wv;

  static __fieldAnns = {
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    client: { type: "Client", anns: ["Mock","Bind"] },
    spriteManager: { type: "SpriteManager", anns: ["Mock","Bind"], ctor: () => SpriteManager },
    lootTrackerPlugin: { type: "LootTrackerPlugin", anns: ["Inject"], ctor: () => LootTrackerPlugin },
    lootTrackerConfig: { type: "LootTrackerConfig", anns: ["Mock","Bind"], ctor: () => LootTrackerConfig },
    sessionManager: { type: "SessionManager", anns: ["Mock","Bind"], ctor: () => SessionManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
    lootTrackerClient: { type: "LootTrackerClient", anns: ["Mock","Bind"], ctor: () => LootTrackerClient },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
  };

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerPluginTest.__clinitDone) return;
    LootTrackerPluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    let player = mock((Player).class);
    when(player.getWorldLocation()).thenReturn(new WorldPoint(0, 0, 0));
    when(this.client.getLocalPlayer()).thenReturn(player);
    (this.wv = mock((WorldView).class));
    when(this.client.getTopLevelWorldView()).thenReturn(this.wv);
    when(this.client.getWorldView(anyInt())).thenReturn(this.wv);
    when(this.client.findWorldViewFromWorldPoint(any((WorldPoint).class))).thenReturn(this.wv);
    (this.lootTrackerPlugin = spy(this.lootTrackerPlugin));
    doNothing().when(this.lootTrackerPlugin).addLoot(any(), anyInt(), any(), any(), any((Collection).class));
  }

  sendInvChange(inv, items) {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn(items.stream().map((is) => new Item(is.getId(), is.getQuantity())).toArray(__mref(Item, "new")));
    when(this.client.getItemContainer(inv)).thenReturn(itemContainer);
    let event = new ItemContainerChanged(inv, itemContainer);
    this.lootTrackerPlugin.onItemContainerChanged(event);
  }

  testPickPocket() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You pick the hero's pocket.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    let items = Collections.singletonList(new ItemStack(ItemID.COINS, 1));
    this.sendInvChange(InventoryID.INV, items);
    verify(this.lootTrackerPlugin).addLoot("Hero", (-1), LootRecordType.PICKPOCKET, null, items);
  }

  testFirstClue() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You have completed 1 master Treasure Trail.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    let items = Collections.singletonList(new ItemStack(ItemID.COINS, 1));
    this.sendInvChange(InventoryID.TRAIL_REWARDINV, items);
    verify(this.lootTrackerPlugin).addLoot("Clue Scroll (Master)", (-1), LootRecordType.EVENT, null, items);
  }

  testHerbiboarHerbSack() {
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(42);
    for (const herb of LootTrackerPluginTest.HERB_IDS_TO_NAMES.entrySet())
    {
      let id = herb.getKey();
      let name = herb.getValue();
      let herbMessage = String.format("You put the %s herb into your herb sack.", name);
      let herbFullMessage = String.format("Your herb sack is too full to hold the %s herb.", name);
      let herbPrice = new ItemPrice();
      herbPrice.setId(id);
      herbPrice.setName(name);
      when(this.itemManager.search(name)).thenReturn(Collections.singletonList(herbPrice));
      let node = mock((MessageNode).class);
      when(node.getType()).thenReturn(ChatMessageType.SPAM);
      when(node.getValue()).thenReturn(herbMessage);
      let nodeFull = mock((MessageNode).class);
      when(nodeFull.getType()).thenReturn(ChatMessageType.SPAM);
      when(nodeFull.getValue()).thenReturn(herbFullMessage);
      let messageTable = mock((IterableHashTable).class);
      let mockIterator = mock((Iterator).class);
      when(mockIterator.hasNext()).thenReturn(true, true, false);
      when(mockIterator.next()).thenReturn(node).thenReturn(nodeFull);
      when(messageTable.iterator()).thenReturn(mockIterator);
      when(this.client.getMessages()).thenReturn(messageTable);
      let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", LootTrackerPlugin.HERBIBOAR_LOOTED_MESSAGE, "", 0);
      this.lootTrackerPlugin.onChatMessage(chatMessage);
      verify(this.lootTrackerPlugin).addLoot("Herbiboar", (-1), LootRecordType.EVENT, 42, Arrays.asList(new ItemStack(id, 1), new ItemStack(id, 1)));
    }
  }

  testCoXRaidsLootValue() {
    when(this.lootTrackerConfig.showRaidsLootValue()).thenReturn(true);
    when(this.lootTrackerConfig.priceType()).thenReturn(LootTrackerPriceType.GRAND_EXCHANGE);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.TWISTED_BOW, 1), new Item(ItemID.BLANKRUNE_HIGH, 42)]);
    when(this.client.getItemContainer(InventoryID.RAIDS_REWARDS)).thenReturn(itemContainer);
    when(this.itemManager.getItemPrice(ItemID.TWISTED_BOW)).thenReturn(1100000000);
    when(this.itemManager.getItemPrice(ItemID.BLANKRUNE_HIGH)).thenReturn(6);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.RAIDS_REWARDS);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    let captor = ArgumentCaptor.forClass((QueuedMessage).class);
    verify(this.chatMessageManager).queue(captor.capture());
    let queuedMessage = captor.getValue();
    assertEquals("<colNORMAL>Your loot is worth around <colHIGHLIGHT>1,100,000,252<colNORMAL> coins.", queuedMessage.getRuneLiteFormattedMessage());
  }

  testToBRaidsLootValue() {
    when(this.lootTrackerConfig.priceType()).thenReturn(LootTrackerPriceType.HIGH_ALCHEMY);
    when(this.lootTrackerConfig.showRaidsLootValue()).thenReturn(true);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SCYTHE_OF_VITUR, 1), new Item(ItemID.MAHOGANY_SEED, 10)]);
    when(this.client.getItemContainer(InventoryID.TOB_CHESTS)).thenReturn(itemContainer);
    let compScythe = mock((ItemComposition).class);
    when(this.itemManager.getItemComposition(ItemID.SCYTHE_OF_VITUR)).thenReturn(compScythe);
    when(compScythe.getHaPrice()).thenReturn(60000000);
    let compSeed = mock((ItemComposition).class);
    when(this.itemManager.getItemComposition(ItemID.MAHOGANY_SEED)).thenReturn(compSeed);
    when(compSeed.getHaPrice()).thenReturn(2102);
    when(this.wv.getBaseX()).thenReturn(3232);
    when(this.wv.getBaseY()).thenReturn(4320);
    let localPoint = new LocalPoint(0, 0);
    when(this.client.getLocalPlayer().getLocalLocation()).thenReturn(localPoint);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    let captor = ArgumentCaptor.forClass((QueuedMessage).class);
    verify(this.chatMessageManager).queue(captor.capture());
    let queuedMessage = captor.getValue();
    assertEquals("<colNORMAL>Your loot is worth around <colHIGHLIGHT>60,021,020<colNORMAL> coins.", queuedMessage.getRuneLiteFormattedMessage());
  }

  testBirdhouses() {
    when(this.client.getBoostedSkillLevel(Skill.HUNTER)).thenReturn(42);
    let items = Collections.singletonList(new ItemStack(ItemID.BIRD_NEST_EGG_RED, 42));
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You dismantle and discard the trap, retrieving 10 dead birds, 30 feathers and 969 Hunter XP.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    this.sendInvChange(InventoryID.INV, items);
    verify(this.lootTrackerPlugin).addLoot("Magic Bird House", (-1), LootRecordType.EVENT, 42, items);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(null);
    (chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You dismantle and discard the trap, retrieving a nest, 10 dead birds, 50 feathers and 280 Hunter XP.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    this.sendInvChange(InventoryID.INV, items);
    verify(this.lootTrackerPlugin).addLoot("Teak Bird House", (-1), LootRecordType.EVENT, 42, items);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(null);
    (chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You dismantle and discard the trap, retrieving 2 nests, 10 dead birds, 40 feathers and 112 Hunter XP.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    this.sendInvChange(InventoryID.INV, items);
    verify(this.lootTrackerPlugin).addLoot("Regular Bird House", (-1), LootRecordType.EVENT, 42, items);
  }

  testGrubbyChest() {
    let player = mock((Player).class);
    when(player.getWorldLocation()).thenReturn(new WorldPoint((7323 >> 2), ((7323 & 255) << 6), 0));
    when(this.client.getLocalPlayer()).thenReturn(player);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.TWISTED_BOW, 1), new Item(ItemID.HOSDUN_GRUBBY_KEY, 2)]);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(itemContainer);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    let chatMessage = new ChatMessage(null, ChatMessageType.MESBOX, "", "You find treasure and supplies within the chest.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.TWISTED_BOW, 1), new Item(ItemID.HOSDUN_GRUBBY_KEY, 1), new Item(ItemID.SHARK, 42)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Grubby Chest", (-1), LootRecordType.EVENT, null, Arrays.asList(new ItemStack(ItemID.SHARK, 42)));
    (chatMessage = new ChatMessage(null, ChatMessageType.MESBOX, "", "You find treasure, supplies, and a weirdly coloured egg sac within the chest.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.TWISTED_BOW, 1), new Item(ItemID.SHARK, 42), new Item(ItemID._2DOSEPOTIONOFSARADOMIN, 3), new Item(ItemID.BR_2DOSE2RESTORE, 1), new Item(ItemID.HOSDUN_ORANGE_EGG_SAC, 1)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Grubby Chest", (-1), LootRecordType.EVENT, null, Arrays.asList(new ItemStack(ItemID._2DOSEPOTIONOFSARADOMIN, 3), new ItemStack(ItemID.BR_2DOSE2RESTORE, 1), new ItemStack(ItemID.HOSDUN_ORANGE_EGG_SAC, 1)));
  }

  testTemporossRewardPool() {
    let player = mock((Player).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(this.client.getLocalPlayer().getWorldLocation()).thenReturn(new WorldPoint(3153, 2833, 0));
    when(this.client.getBoostedSkillLevel(Skill.FISHING)).thenReturn(69);
    doNothing().when(this.lootTrackerPlugin).addLoot(any(), anyInt(), any(), any(), any((Collection).class));
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.BUCKET_WATER, 1), new Item(ItemID.ROPE, 1)]);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(itemContainer);
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You found some loot: 30 x Raw tuna", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.BUCKET_WATER, 1), new Item(ItemID.ROPE, 1), new Item(ItemID.RAW_TUNA, 30)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Reward pool (Tempoross)", (-1), LootRecordType.EVENT, 69, Arrays.asList(new ItemStack(ItemID.RAW_TUNA, 30)));
    (chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You found some loot: <col=ef1020>Tome of water (empty)</col>", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.BUCKET_WATER, 1), new Item(ItemID.ROPE, 1), new Item(ItemID.RAW_TUNA, 30), new Item(ItemID.TOME_OF_WATER_UNCHARGED, 1)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Reward pool (Tempoross)", (-1), LootRecordType.EVENT, 69, Arrays.asList(new ItemStack(ItemID.TOME_OF_WATER_UNCHARGED, 1)));
  }

  testReopenChestInInstance() {
    doReturn(true).when(this.lootTrackerPlugin).inTobChestRegion();
    let loading = new GameStateChanged();
    loading.setGameState(GameState.LOADING);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)]);
    when(this.client.getItemContainer(InventoryID.TOB_CHESTS)).thenReturn(itemContainer);
    when(this.client.isInInstancedRegion()).thenReturn(true);
    this.lootTrackerPlugin.onGameStateChanged(loading);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.lootTrackerPlugin).addLoot("Theatre of Blood", (-1), LootRecordType.EVENT, null, Collections.singletonList(new ItemStack(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)));
  }

  testReopenChestOutsideOfInstance() {
    doReturn(true).when(this.lootTrackerPlugin).inTobChestRegion();
    let loading = new GameStateChanged();
    loading.setGameState(GameState.LOADING);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)]);
    when(this.client.getItemContainer(InventoryID.TOB_CHESTS)).thenReturn(itemContainer);
    when(this.client.isInInstancedRegion()).thenReturn(false);
    this.lootTrackerPlugin.onGameStateChanged(loading);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.lootTrackerPlugin).addLoot("Theatre of Blood", (-1), LootRecordType.EVENT, null, Collections.singletonList(new ItemStack(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)));
  }

  testOpenInstancedAreaChestAfterNonInstancedAreaChest() {
    doReturn(true).when(this.lootTrackerPlugin).inTobChestRegion();
    let loading = new GameStateChanged();
    loading.setGameState(GameState.LOADING);
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)]);
    when(this.client.getItemContainer(InventoryID.TOB_CHESTS)).thenReturn(itemContainer);
    when(this.client.isInInstancedRegion()).thenReturn(false);
    this.lootTrackerPlugin.onGameStateChanged(loading);
    let widgetLoaded = new WidgetLoaded();
    widgetLoaded.setGroupId(InterfaceID.TOB_CHESTS);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.lootTrackerPlugin).addLoot("Theatre of Blood", (-1), LootRecordType.EVENT, null, Collections.singletonList(new ItemStack(ItemID.SCYTHE_OF_VITUR_UNCHARGED, 1)));
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SANGUINESTI_STAFF_UNCHARGED, 1)]);
    when(this.client.isInInstancedRegion()).thenReturn(true);
    this.lootTrackerPlugin.onGameStateChanged(loading);
    this.lootTrackerPlugin.onWidgetLoaded(widgetLoaded);
    verify(this.lootTrackerPlugin).addLoot("Theatre of Blood", (-1), LootRecordType.EVENT, null, Collections.singletonList(new ItemStack(ItemID.SANGUINESTI_STAFF_UNCHARGED, 1)));
  }

  testBaHighGamble() {
    let player = mock((Player).class);
    when(player.getWorldLocation()).thenReturn(new WorldPoint(2534, 3572, 0));
    when(this.client.getLocalPlayer()).thenReturn(player);
    let chatMessage = new ChatMessage(null, ChatMessageType.MESBOX, "", "Shark (x 114)! High level gamble count: <col=7f0000>3</col>.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    let items = Collections.singletonList(new ItemStack(ItemID.SHARK, 114));
    this.sendInvChange(InventoryID.INV, items);
    verify(this.lootTrackerPlugin).addLoot("Barbarian Assault high gamble", (-1), LootRecordType.EVENT, null, items);
  }

  testWintertodtRewardCart() {
    let player = mock((Player).class);
    when(player.getWorldLocation()).thenReturn(new WorldPoint(1636, 3944, 0));
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(this.client.getBoostedSkillLevel(Skill.FIREMAKING)).thenReturn(99);
    doNothing().when(this.lootTrackerPlugin).addLoot(any(), anyInt(), any(), any(), anyCollection());
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.KNIFE, 1), new Item(ItemID.WINT_TORCH, 1), new Item(ItemID.HAMMER, 1)]);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(itemContainer);
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "<col=ef1020>You found some loot: 17 x Burnt page", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.WINT_BURNT_PAGE, 17), new Item(ItemID.KNIFE, 1), new Item(ItemID.WINT_TORCH, 1), new Item(ItemID.HAMMER, 1)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Reward cart (Wintertodt)", (-1), LootRecordType.EVENT, 99, Collections.singletonList(new ItemStack(ItemID.WINT_BURNT_PAGE, 17)));
    (chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You found some loot: 4,694 x Coins", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.WINT_BURNT_PAGE, 17), new Item(ItemID.COINS, 4694), new Item(ItemID.KNIFE, 1), new Item(ItemID.WINT_TORCH, 1), new Item(ItemID.HAMMER, 1)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Reward cart (Wintertodt)", (-1), LootRecordType.EVENT, 99, Collections.singletonList(new ItemStack(ItemID.COINS, 4694)));
  }

  testZombiePirateLockerLoot() {
    Map.of_(ItemID.BLIGHTED_4DOSE2RESTORE, "Blighted super restore(4)", ItemID.BLIGHTED_SACK_ICEBARRAGE, "Blighted ancient ice sack", ItemID.COINS, "Coins", ItemID.RUNE_SWORD, "Rune sword").forEach((itemId, itemName) => {
      let itemPrice = new ItemPrice();
      itemPrice.setId(itemId);
      itemPrice.setName(itemName);
      when(this.itemManager.search(itemName)).thenReturn(List.of_(itemPrice));
});
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You loot the locker and receive <col=ef1020>6 x Blighted super restore(4)</col>.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(ZOMBIE_PIRATE_LOCKER_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.BLIGHTED_4DOSE2RESTORE, 6)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You loot the locker and receive <col=ef1020>32 x Blighted ancient ice sack</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(ZOMBIE_PIRATE_LOCKER_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.BLIGHTED_SACK_ICEBARRAGE, 32)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You loot the locker and receive <col=ef1020>6,604 x Coins</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(ZOMBIE_PIRATE_LOCKER_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.COINS, 6604)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You loot the locker and receive <col=ef1020>2 x Rune sword</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(ZOMBIE_PIRATE_LOCKER_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.RUNE_SWORD, 2)));
  }

  testLargeSalvage() {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.SAILING_LARGE_SHIPWRECK_SALVAGE, 1)]);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(itemContainer);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You sort through the large salvage and find: 4 x Steel nails.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    when(itemContainer.getItems()).thenReturn([new Item(ItemID.NAILS, 4)]);
    this.lootTrackerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, itemContainer));
    verify(this.lootTrackerPlugin).addLoot("Large salvage", (-1), LootRecordType.EVENT, null, Collections.singletonList(new ItemStack(ItemID.NAILS, 4)));
  }

  testGolemCrafting() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_gre@As you complete the golem it leaves a gift on the ground for you: 1 x Jeweller's chisel</col>.", "", 0);
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(GOLEM_CRAFTING_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.JEWELLERS_CHISEL, 1)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_gre@As you complete the golem it leaves a gift on the ground for you: 1 x Uncut sapphire</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(GOLEM_CRAFTING_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.UNCUT_SAPPHIRE, 1)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_gre@As you complete the golem it leaves a gift in your gem bag for you: 1 x Uncut diamond</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(GOLEM_CRAFTING_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.UNCUT_DIAMOND, 1)));
    (chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "@mes_hl_gre@As you complete the golem it leaves a gift in your gem sack for you: 1 x Uncut ruby</col>.", "", 0));
    this.lootTrackerPlugin.onChatMessage(chatMessage);
    verify(this.lootTrackerPlugin).addLoot(GOLEM_CRAFTING_EVENT, (-1), LootRecordType.EVENT, null, List.of_(new ItemStack(ItemID.UNCUT_RUBY, 1)));
  }

}

