import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SpecialCounter } from './SpecialCounter.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Hitsplat } from '../../../api/Hitsplat.js';
import { HitsplatID } from '../../../api/HitsplatID.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { Notification } from '../../config/Notification.js';
import { ItemManager } from '../../game/ItemManager.js';
import { PartyService } from '../../party/PartyService.js';
import { WSClient } from '../../party/WSClient.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { ArgumentCaptor } from '../../../../../../tools/runtime/org/mockito/ArgumentCaptor.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { Mockito } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { lenient } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { never } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { reset } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Runnable } from '../../../../../../tools/runtime/java/lang/Runnable.js';
import { PlayerInfoDropOverlay } from './PlayerInfoDropOverlay.js';
import { SpecialCounterConfig } from './SpecialCounterConfig.js';
import { SpecialCounterPlugin } from './SpecialCounterPlugin.js';

export class SpecialCounterPluginTest {
  client;
  clientThread;
  developerMode;
  infoBoxManager;
  partyService;
  itemManager;
  notifier;
  wsClient;
  specialCounterConfig;
  overlayManager;
  playerInfoDropOverlay;
  specialCounterPlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    clientThread: { type: "ClientThread", anns: ["Mock","Bind"], ctor: () => ClientThread },
    developerMode: { type: "boolean", anns: ["Bind","Named(developerMode)"] },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    partyService: { type: "PartyService", anns: ["Mock","Bind"], ctor: () => PartyService },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    wsClient: { type: "WSClient", anns: ["Mock","Bind"], ctor: () => WSClient },
    specialCounterConfig: { type: "SpecialCounterConfig", anns: ["Mock","Bind"], ctor: () => SpecialCounterConfig },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    playerInfoDropOverlay: { type: "PlayerInfoDropOverlay", anns: ["Mock","Bind"], ctor: () => PlayerInfoDropOverlay },
    specialCounterPlugin: { type: "SpecialCounterPlugin", anns: ["Inject"], ctor: () => SpecialCounterPlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SpecialCounterPluginTest.__clinitDone) return;
    SpecialCounterPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.specialCounterConfig.infobox()).thenReturn(true);
    let equipment = mock((ItemContainer).class);
    when(equipment.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx())).thenReturn(new Item(ItemID.BGS, 1));
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(100);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.itemManager.getImage(anyInt())).thenReturn(new AsyncBufferedImage(this.clientThread, 24, 24, BufferedImage.TYPE_INT_ARGB));
  }

  static hitsplat(target, type) {
    SpecialCounterPluginTest.__clinit();
    let hitsplat = mock((Hitsplat).class, Mockito.CALLS_REAL_METHODS);
    when(hitsplat.getHitsplatType()).thenReturn(type);
    when(hitsplat.getAmount()).thenReturn(((type == HitsplatID.DAMAGE_ME) ? 1 : 0));
    let hitsplatApplied = new HitsplatApplied();
    hitsplatApplied.setActor(target);
    hitsplatApplied.setHitsplat(hitsplat);
    return hitsplatApplied;
  }

  testSpecDamage() {
    let player = mock((Player).class);
    let target = mock((NPC).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(player.getInteracting()).thenReturn(target);
    when(this.client.getTickCount()).thenReturn(0);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(50);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.client.getTickCount()).thenReturn(1);
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    this.specialCounterPlugin.onHitsplatApplied(SpecialCounterPluginTest.hitsplat(target, HitsplatID.DAMAGE_ME));
    this.specialCounterPlugin.onGameTick(new GameTick());
    verify(this.infoBoxManager).addInfoBox(any((SpecialCounter).class));
  }

  testNotification() {
    let target = mock((NPC).class);
    let player = mock((Player).class);
    when(player.getInteracting()).thenReturn(target);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(this.specialCounterConfig.bandosGodswordThreshold()).thenReturn(2);
    when(this.specialCounterConfig.thresholdNotification()).thenReturn(Notification.ON);
    when(this.client.getTickCount()).thenReturn(0);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(50);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.client.getTickCount()).thenReturn(1);
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    this.specialCounterPlugin.onHitsplatApplied(SpecialCounterPluginTest.hitsplat(target, HitsplatID.DAMAGE_ME));
    this.specialCounterPlugin.onGameTick(new GameTick());
    when(this.client.getTickCount()).thenReturn(2);
    let equipment = mock((ItemContainer).class);
    when(equipment.getItem(EquipmentInventorySlot.WEAPON.getSlotIdx())).thenReturn(new Item(ItemID.BGSG, 1));
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    reset(this.clientThread);
    (varbitChanged = new VarbitChanged());
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(0);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.client.getTickCount()).thenReturn(3);
    (captor = ArgumentCaptor.forClass((Runnable).class));
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    this.specialCounterPlugin.onHitsplatApplied(SpecialCounterPluginTest.hitsplat(target, HitsplatID.DAMAGE_ME));
    this.specialCounterPlugin.onGameTick(new GameTick());
    verify(this.notifier).notify(Notification.ON, "Bandos Godsword special attack threshold reached!");
  }

  testNotificationNotThreshold() {
    let player = mock((Player).class);
    let target = mock((NPC).class);
    when(this.client.getLocalPlayer()).thenReturn(player);
    when(player.getInteracting()).thenReturn(target);
    when(this.specialCounterConfig.bandosGodswordThreshold()).thenReturn(3);
    lenient().when(this.specialCounterConfig.thresholdNotification()).thenReturn(Notification.ON);
    when(this.client.getTickCount()).thenReturn(0);
    let varbitChanged = new VarbitChanged();
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(50);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.client.getTickCount()).thenReturn(1);
    let captor = ArgumentCaptor.forClass((Runnable).class);
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    this.specialCounterPlugin.onHitsplatApplied(SpecialCounterPluginTest.hitsplat(target, HitsplatID.DAMAGE_ME));
    this.specialCounterPlugin.onGameTick(new GameTick());
    when(this.client.getTickCount()).thenReturn(2);
    reset(this.clientThread);
    (varbitChanged = new VarbitChanged());
    varbitChanged.setVarpId(VarPlayerID.SA_ENERGY);
    varbitChanged.setValue(0);
    this.specialCounterPlugin.onVarbitChanged(varbitChanged);
    when(this.client.getTickCount()).thenReturn(3);
    (captor = ArgumentCaptor.forClass((Runnable).class));
    verify(this.clientThread).invokeLater(captor.capture());
    captor.getValue().run();
    this.specialCounterPlugin.onHitsplatApplied(SpecialCounterPluginTest.hitsplat(target, HitsplatID.DAMAGE_ME));
    this.specialCounterPlugin.onGameTick(new GameTick());
    verify(this.notifier, never()).notify(any());
  }

}

