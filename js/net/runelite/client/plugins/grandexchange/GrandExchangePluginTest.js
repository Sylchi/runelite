import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeConfig } from './GrandExchangeConfig.js';
import { SavedOffer } from './SavedOffer.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { GrandExchangeOffer } from '../../../api/GrandExchangeOffer.js';
import { GrandExchangeOfferState } from '../../../api/GrandExchangeOfferState.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GrandExchangeOfferChanged } from '../../../api/events/GrandExchangeOfferChanged.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ItemManager } from '../../game/ItemManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { RuneLiteAPI } from '../../../../../../tools/runtime/net/runelite/http/api/RuneLiteAPI.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyString } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { eq } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';
import { Trade } from './Trade.js';

export class GrandExchangePluginTest {
  grandExchangePlugin;
  grandExchangeConfig;
  notifier;
  configManager;
  itemManager;
  keyManager;
  mouseManager;
  client;
  runeLiteConfig;
  scheduledExecutorService;
  clientToolbar;
  gson = RuneLiteAPI.GSON;

  static __fieldAnns = {
    grandExchangePlugin: { type: "GrandExchangePlugin", anns: ["Inject"], ctor: () => GrandExchangePlugin },
    grandExchangeConfig: { type: "GrandExchangeConfig", anns: ["Mock","Bind"] },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    keyManager: { type: "KeyManager", anns: ["Mock","Bind"], ctor: () => KeyManager },
    mouseManager: { type: "MouseManager", anns: ["Mock","Bind"], ctor: () => MouseManager },
    client: { type: "Client", anns: ["Mock","Bind"] },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Mock","Bind"] },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
    gson: { type: "Gson", anns: ["Bind"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangePluginTest.__clinitDone) return;
    GrandExchangePluginTest.__clinitDone = true;
  }

  setUp() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testCancelTrade() {
    let savedOffer = new SavedOffer();
    savedOffer.setItemId(ItemID.ABYSSAL_WHIP);
    savedOffer.setQuantitySold(1);
    savedOffer.setTotalQuantity(10);
    savedOffer.setPrice(1000);
    savedOffer.setSpent(25);
    savedOffer.setState(GrandExchangeOfferState.BUYING);
    when(this.configManager.getRSProfileConfiguration("geoffer", "0")).thenReturn(this.gson.toJson(savedOffer));
    let grandExchangeOffer = mock((GrandExchangeOffer).class);
    when(grandExchangeOffer.getQuantitySold()).thenReturn(1);
    when(grandExchangeOffer.getItemId()).thenReturn(ItemID.ABYSSAL_WHIP);
    when(grandExchangeOffer.getTotalQuantity()).thenReturn(10);
    when(grandExchangeOffer.getPrice()).thenReturn(1000);
    when(grandExchangeOffer.getSpent()).thenReturn(25);
    when(grandExchangeOffer.getState()).thenReturn(GrandExchangeOfferState.CANCELLED_BUY);
    this.grandExchangePlugin.updateTradeHistory(0, grandExchangeOffer);
    let trade = this.runSaveTrade();
    assertTrue(trade.isBuy());
    assertEquals(ItemID.ABYSSAL_WHIP, trade.getItemId());
    assertEquals(1, trade.getQuantity());
    assertEquals(25, trade.getPrice());
    assertNotNull(trade.getTime());
  }

  runSaveTrade() {
    let taskCaptor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.scheduledExecutorService).execute(taskCaptor.capture());
    taskCaptor.getValue().run();
    let historyCaptor = ArgumentCaptor.forClass((String).class);
    verify(this.configManager).setRSProfileConfiguration(eq(GrandExchangeConfig.CONFIG_GROUP), eq("tradeHistory"), historyCaptor.capture());
    let type = new TypeToken().getType();
    let trades = this.gson.fromJson(historyCaptor.getValue(), type);
    assertEquals(1, trades.size());
    return trades.get_(0);
  }

  testHop() {
    when(this.client.getGameState()).thenReturn(GameState.HOPPING);
    let grandExchangeOffer = mock((GrandExchangeOffer).class);
    when(grandExchangeOffer.getState()).thenReturn(GrandExchangeOfferState.EMPTY);
    let grandExchangeOfferChanged = new GrandExchangeOfferChanged();
    grandExchangeOfferChanged.setOffer(grandExchangeOffer);
    this.grandExchangePlugin.onGrandExchangeOfferChanged(grandExchangeOfferChanged);
    verify(this.configManager, never()).unsetRSProfileConfiguration(anyString(), anyString());
  }

  testNotifyPartial() {
    when(this.grandExchangeConfig.enableNotifications()).thenReturn(Notification.ON);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.GAMEMESSAGE);
    chatMessage.setMessage("<col=006060>Grand Exchange: Bought 200 / 80,000 x Acorn.</col>");
    this.grandExchangePlugin.onChatMessage(chatMessage);
    verify(this.notifier).notify(any((Notification).class), anyString());
  }

  testNotifyComplete() {
    when(this.grandExchangeConfig.notifyOnOfferComplete()).thenReturn(Notification.ON);
    let chatMessage = new ChatMessage();
    chatMessage.setType(ChatMessageType.GAMEMESSAGE);
    chatMessage.setMessage("<col=006000>Grand Exchange: Finished buying 1 x Acorn.</col>");
    this.grandExchangePlugin.onChatMessage(chatMessage);
    verify(this.notifier).notify(any((Notification).class), anyString());
  }

}

