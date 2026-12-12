import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ItemStack } from '../../game/ItemStack.js';
import { PluginLootReceived } from '../loottracker/PluginLootReceived.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { MotherlodeConfig } from './MotherlodeConfig.js';
import { MotherlodePlugin } from './MotherlodePlugin.js';
import { MotherlodeSceneOverlay } from './MotherlodeSceneOverlay.js';

export class MotherlodePluginTest {
  motherlodePlugin;
  client;
  motherlodeConfig;
  motherlodeSceneOverlay;
  scheduledExecutorService;
  overlayManager;
  eventBus;

  static __fieldAnns = {
    motherlodePlugin: { type: "MotherlodePlugin", anns: ["Inject"], ctor: () => MotherlodePlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    motherlodeConfig: { type: "MotherlodeConfig", anns: ["Mock","Bind"], ctor: () => MotherlodeConfig },
    motherlodeSceneOverlay: { type: "MotherlodeSceneOverlay", anns: ["Mock","Bind"], ctor: () => MotherlodeSceneOverlay },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    eventBus: { type: "EventBus", anns: ["Mock","Bind"], ctor: () => EventBus },
  };

  static __clinitDone = false;
  static __clinit() {
    if (MotherlodePluginTest.__clinitDone) return;
    MotherlodePluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    when(this.client.getMapRegions()).thenReturn([14679]);
  }

  testOreCounter() {
    let gameStateChanged = new GameStateChanged();
    gameStateChanged.setGameState(GameState.LOADING);
    this.motherlodePlugin.onGameStateChanged(gameStateChanged);
    let sackVarbit = new VarbitChanged();
    sackVarbit.setVarbitId(VarbitID.MOTHERLODE_SACK_TRANSMIT);
    when(this.client.getVarbitValue(VarbitID.MOTHERLODE_SACK_TRANSMIT)).thenReturn(42);
    this.motherlodePlugin.onVarbitChanged(sackVarbit);
    let inventory = mock((ItemContainer).class);
    let items = [MotherlodePluginTest.item(ItemID.RUNITE_ORE, 1), MotherlodePluginTest.item(ItemID.MOTHERLODE_NUGGET, 4), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1)];
    when(inventory.getItems()).thenReturn(items);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(inventory);
    when(this.client.getVarbitValue(VarbitID.MOTHERLODE_SACK_TRANSMIT)).thenReturn(22);
    this.motherlodePlugin.onVarbitChanged(sackVarbit);
    (inventory = mock((ItemContainer).class));
    (items = [MotherlodePluginTest.item(ItemID.RUNITE_ORE, 1), MotherlodePluginTest.item(ItemID.RUNITE_ORE, 1), MotherlodePluginTest.item(ItemID.MOTHERLODE_NUGGET, 8), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.COAL, 1), MotherlodePluginTest.item(ItemID.ADAMANTITE_ORE, 1)]);
    when(inventory.getItems()).thenReturn(items);
    when(this.motherlodeConfig.trackOresFound()).thenReturn(true);
    this.motherlodePlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.INV, inventory));
    let captor = ArgumentCaptor.forClass((PluginLootReceived).class);
    verify(this.eventBus).post(captor.capture());
    let event = captor.getValue();
    assertEquals(Arrays.asList(new ItemStack(ItemID.ADAMANTITE_ORE, 1), new ItemStack(ItemID.RUNITE_ORE, 1), new ItemStack(ItemID.COAL, 2), new ItemStack(ItemID.MOTHERLODE_NUGGET, 4)), event.getItems());
  }

  static item(itemId, quantity) {
    MotherlodePluginTest.__clinit();
    return new Item(itemId, quantity);
  }

}

