import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { ItemSpawned } from '../../../api/events/ItemSpawned.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { Notifier } from '../../Notifier.js';
import { Notification } from '../../config/Notification.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ClueNestTier } from './config/ClueNestTier.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verifyNoInteractions } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WoodcuttingConfig } from './WoodcuttingConfig.js';
import { WoodcuttingOverlay } from './WoodcuttingOverlay.js';
import { WoodcuttingPlugin } from './WoodcuttingPlugin.js';
import { WoodcuttingSceneOverlay } from './WoodcuttingSceneOverlay.js';

export class WoodcuttingPluginTest {
  static __f_BIRDS_NEST_MESSAGE_done = false;
  static get BIRDS_NEST_MESSAGE() {
    if (!WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE_done) { WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE_done = true; WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE = "A bird's nest falls out of the tree."; }
    return WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE;
  }
  static set BIRDS_NEST_MESSAGE(v) { WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE = v; WoodcuttingPluginTest.__f_BIRDS_NEST_MESSAGE_done = true; }
  woodcuttingPlugin;
  woodcuttingConfig;
  notifier;
  client;
  woodcuttingOverlay;
  woodcuttingSceneOverlay;
  overlayManager;
  infoBoxManager;
  itemManager;

  static __fieldAnns = {
    woodcuttingPlugin: { type: "WoodcuttingPlugin", anns: ["Inject"], ctor: () => WoodcuttingPlugin },
    woodcuttingConfig: { type: "WoodcuttingConfig", anns: ["Mock","Bind"], ctor: () => WoodcuttingConfig },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    client: { type: "Client", anns: ["Mock","Bind"] },
    woodcuttingOverlay: { type: "WoodcuttingOverlay", anns: ["Mock","Bind"], ctor: () => WoodcuttingOverlay },
    woodcuttingSceneOverlay: { type: "WoodcuttingSceneOverlay", anns: ["Mock","Bind"], ctor: () => WoodcuttingSceneOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingPluginTest.__clinitDone) return;
    WoodcuttingPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testLogs() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You get some logs.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.woodcuttingPlugin.getSession());
  }

  testOakLogs() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You get some oak logs.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.woodcuttingPlugin.getSession());
  }

  testArcticLogs() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You get an arctic log.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.woodcuttingPlugin.getSession());
  }

  testMushrooms() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", "You get some mushrooms.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.woodcuttingPlugin.getSession());
  }

  testBirdsNest() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    when(this.woodcuttingConfig.showNestNotification()).thenReturn(Notification.ON);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    verify(this.notifier).notify(Notification.ON, "A bird nest has spawned!");
  }

  testClueNestConfigSameAsSpawn() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let beginnerTileItem = mock((TileItem).class);
    when(beginnerTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_BEGINNER);
    let beginnerClueSpawned = new ItemSpawned(tile, beginnerTileItem);
    when(this.woodcuttingConfig.showNestNotification()).thenReturn(Notification.ON);
    when(this.woodcuttingConfig.clueNestNotifyTier()).thenReturn(ClueNestTier.BEGINNER);
    this.woodcuttingPlugin.onItemSpawned(beginnerClueSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verify(this.notifier).notify(Notification.ON, "A bird nest has spawned!");
  }

  testClueNestConfigSmallerThanSpawn() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let eliteTileItem = mock((TileItem).class);
    when(eliteTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_ELITE);
    let eliteClueSpawned = new ItemSpawned(tile, eliteTileItem);
    when(this.woodcuttingConfig.showNestNotification()).thenReturn(Notification.ON);
    when(this.woodcuttingConfig.clueNestNotifyTier()).thenReturn(ClueNestTier.BEGINNER);
    this.woodcuttingPlugin.onItemSpawned(eliteClueSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verify(this.notifier).notify(Notification.ON, "A bird nest has spawned!");
  }

  testClueNestDisabledConfig() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let eliteTileItem = mock((TileItem).class);
    when(eliteTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_ELITE);
    let eliteClueSpawned = new ItemSpawned(tile, eliteTileItem);
    when(this.woodcuttingConfig.clueNestNotifyTier()).thenReturn(ClueNestTier.DISABLED);
    this.woodcuttingPlugin.onItemSpawned(eliteClueSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verifyNoInteractions(this.notifier);
  }

  testClueNestConfigLargerThanSpawn() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let beginnerTileItem = mock((TileItem).class);
    when(beginnerTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_BEGINNER);
    let beginnerClueSpawned = new ItemSpawned(tile, beginnerTileItem);
    when(this.woodcuttingConfig.clueNestNotifyTier()).thenReturn(ClueNestTier.HARD);
    this.woodcuttingPlugin.onItemSpawned(beginnerClueSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verifyNoInteractions(this.notifier);
  }

  testClueNestPlayerDrop() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let beginnerTileItem = mock((TileItem).class);
    when(beginnerTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_BEGINNER);
    let beginnerClueSpawned = new ItemSpawned(tile, beginnerTileItem);
    let nestTileItem = mock((TileItem).class);
    when(nestTileItem.getId()).thenReturn(ItemID.BIRD_NEST_SEEDS_JAN2019);
    let regularNestSpawned = new ItemSpawned(tile, nestTileItem);
    when(this.woodcuttingConfig.showNestNotification()).thenReturn(Notification.ON);
    this.woodcuttingPlugin.onItemSpawned(beginnerClueSpawned);
    this.woodcuttingPlugin.onGameTick(null);
    verifyNoInteractions(this.notifier);
    this.woodcuttingPlugin.onItemSpawned(regularNestSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verify(this.notifier).notify(Notification.ON, "A bird nest has spawned!");
  }

  testClueNestOtherItemSpawn() {
    let nestChatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", WoodcuttingPluginTest.BIRDS_NEST_MESSAGE, "", 0);
    let tile = mock((Tile).class);
    let beginnerTileItem = mock((TileItem).class);
    when(beginnerTileItem.getId()).thenReturn(ItemID.WC_CLUE_NEST_BEGINNER);
    let beginnerClueSpawned = new ItemSpawned(tile, beginnerTileItem);
    let anotherItemTileItem = mock((TileItem).class);
    let anotherItemSpawned = new ItemSpawned(tile, anotherItemTileItem);
    when(this.woodcuttingConfig.showNestNotification()).thenReturn(Notification.ON);
    when(this.woodcuttingConfig.clueNestNotifyTier()).thenReturn(ClueNestTier.BEGINNER);
    this.woodcuttingPlugin.onItemSpawned(beginnerClueSpawned);
    this.woodcuttingPlugin.onItemSpawned(anotherItemSpawned);
    this.woodcuttingPlugin.onChatMessage(nestChatMessage);
    this.woodcuttingPlugin.onGameTick(null);
    verify(this.notifier).notify(Notification.ON, "A bird nest has spawned!");
  }

  testForestrySaplingRottingLeaves() {
    let rottingLeaves = WoodcuttingPluginTest.makeObject(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1, "Rotting leaves");
    when(this.client.getObjectDefinition(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1)).thenReturn(rottingLeaves);
    let gameObject = mock((GameObject).class);
    when(gameObject.getId()).thenReturn(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_1);
    let gameObjectSpawned = new GameObjectSpawned();
    gameObjectSpawned.setGameObject(gameObject);
    this.woodcuttingPlugin.onGameObjectSpawned(gameObjectSpawned);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The sapling seems to love <col=0000b2>rotting leaves</col> as the <col=0000b2>third ingredient</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertEquals(gameObject, this.woodcuttingPlugin.getSaplingOrder()[2]);
  }

  testForestrySaplingGreenLeaves() {
    let rottingLeaves = WoodcuttingPluginTest.makeObject(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2, "Green leaves");
    when(this.client.getObjectDefinition(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2)).thenReturn(rottingLeaves);
    let gameObject = mock((GameObject).class);
    when(gameObject.getId()).thenReturn(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_2);
    let gameObjectSpawned = new GameObjectSpawned();
    gameObjectSpawned.setGameObject(gameObject);
    this.woodcuttingPlugin.onGameObjectSpawned(gameObjectSpawned);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The sapling seems to love <col=0000b2>green leaves</col> as the <col=0000b2>third ingredient</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertEquals(gameObject, this.woodcuttingPlugin.getSaplingOrder()[2]);
  }

  testForestrySaplingSplinteredBark() {
    let rottingLeaves = WoodcuttingPluginTest.makeObject(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5, "Splintered bark");
    when(this.client.getObjectDefinition(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5)).thenReturn(rottingLeaves);
    let gameObject = mock((GameObject).class);
    when(gameObject.getId()).thenReturn(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_5);
    let gameObjectSpawned = new GameObjectSpawned();
    gameObjectSpawned.setGameObject(gameObject);
    this.woodcuttingPlugin.onGameObjectSpawned(gameObjectSpawned);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The sapling seems to love <col=0000b2>splintered bark</col> as the <col=0000b2>first ingredient</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertEquals(gameObject, this.woodcuttingPlugin.getSaplingOrder()[0]);
  }

  testForestrySaplingDroppings() {
    let rottingLeaves = WoodcuttingPluginTest.makeObject(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3, "Droppings");
    when(this.client.getObjectDefinition(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3)).thenReturn(rottingLeaves);
    let gameObject = mock((GameObject).class);
    when(gameObject.getId()).thenReturn(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_3);
    let gameObjectSpawned = new GameObjectSpawned();
    gameObjectSpawned.setGameObject(gameObject);
    this.woodcuttingPlugin.onGameObjectSpawned(gameObjectSpawned);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The sapling seems to love <col=0000b2>droppings</col> as the <col=0000b2>second ingredient</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertEquals(gameObject, this.woodcuttingPlugin.getSaplingOrder()[1]);
  }

  testForestrySaplingWildMushrooms() {
    let rottingLeaves = WoodcuttingPluginTest.makeObject(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A, "Wild mushrooms");
    when(this.client.getObjectDefinition(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A)).thenReturn(rottingLeaves);
    let gameObject = mock((GameObject).class);
    when(gameObject.getId()).thenReturn(ObjectID.GATHERING_EVENT_SAPLING_INGREDIENT_4A);
    let gameObjectSpawned = new GameObjectSpawned();
    gameObjectSpawned.setGameObject(gameObject);
    this.woodcuttingPlugin.onGameObjectSpawned(gameObjectSpawned);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "The sapling seems to love <col=0000b2>wild mushrooms</col> as the <col=0000b2>second ingredient</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertEquals(gameObject, this.woodcuttingPlugin.getSaplingOrder()[1]);
  }

  static makeObject(id, name) {
    WoodcuttingPluginTest.__clinit();
    let obj = mock((ObjectComposition).class);
    when(obj.getName()).thenReturn(name);
    return obj;
  }

  testAnimaInfusedBark() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", "You've been awarded <col=0000b2>88 Anima-infused bark</col>.", "", 0);
    this.woodcuttingPlugin.onChatMessage(chatMessage);
    assertNotNull(this.woodcuttingPlugin.getSession());
    assertEquals(88, this.woodcuttingPlugin.getSession().getBark());
  }

}

