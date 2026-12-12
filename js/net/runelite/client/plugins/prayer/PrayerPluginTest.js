import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerType } from './PrayerType.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Prayer } from '../../../api/Prayer.js';
import { Skill } from '../../../api/Skill.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemEquipmentStats } from '../../game/ItemEquipmentStats.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { anyInt } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { reset } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { PrayerConfig } from './PrayerConfig.js';
import { PrayerPlugin } from './PrayerPlugin.js';

export class PrayerPluginTest {
  static __f_HIGH_PRAYER_BONUS_WEAPON_done = false;
  static get HIGH_PRAYER_BONUS_WEAPON() {
    if (!PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON_done) { PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON_done = true; PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON = new ItemStats(false, 0, 0, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).prayer(50).build()); }
    return PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON;
  }
  static set HIGH_PRAYER_BONUS_WEAPON(v) { PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON = v; PrayerPluginTest.__f_HIGH_PRAYER_BONUS_WEAPON_done = true; }
  prayerPlugin;
  client;
  config;
  overlayManager;
  infoBoxManager;
  itemManager;
  configManager;
  chatMessageManager;

  static __fieldAnns = {
    prayerPlugin: { type: "PrayerPlugin", anns: ["Inject"], ctor: () => PrayerPlugin },
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "PrayerConfig", anns: ["Mock","Bind"], ctor: () => PrayerConfig },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Mock","Bind"], ctor: () => ChatMessageManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PrayerPluginTest.__clinitDone) return;
    PrayerPluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testGetEstimatedTimeRemainingOverOneHour() {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item((-1), 1)]);
    when(this.itemManager.getItemStats(anyInt())).thenReturn(PrayerPluginTest.HIGH_PRAYER_BONUS_WEAPON);
    when(this.client.isPrayerActive(Prayer.PRESERVE)).thenReturn(true);
    when(this.client.getBoostedSkillLevel(Skill.PRAYER)).thenReturn(99);
    this.prayerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.WORN, itemContainer));
    assertEquals("1:19:12", this.prayerPlugin.getEstimatedTimeRemaining(false));
  }

  testGetEstimatedTimeRemainingUnderOneHour() {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([]);
    when(this.client.isPrayerActive(Prayer.PRESERVE)).thenReturn(true);
    when(this.client.getBoostedSkillLevel(Skill.PRAYER)).thenReturn(99);
    this.prayerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.WORN, itemContainer));
    assertEquals("29:42", this.prayerPlugin.getEstimatedTimeRemaining(false));
  }

  testGetEstimatedTimeRemainingFormatForOrbUnderOneHour() {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([]);
    when(this.client.isPrayerActive(Prayer.PRESERVE)).thenReturn(true);
    when(this.client.getBoostedSkillLevel(Skill.PRAYER)).thenReturn(99);
    this.prayerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.WORN, itemContainer));
    assertEquals("29m", this.prayerPlugin.getEstimatedTimeRemaining(true));
  }

  testGetEstimatedTimeRemainingFormatForOrbOverOneHour() {
    let itemContainer = mock((ItemContainer).class);
    when(itemContainer.getItems()).thenReturn([new Item((-1), 1)]);
    when(this.itemManager.getItemStats(anyInt())).thenReturn(PrayerPluginTest.HIGH_PRAYER_BONUS_WEAPON);
    when(this.client.isPrayerActive(Prayer.PRESERVE)).thenReturn(true);
    when(this.client.getBoostedSkillLevel(Skill.PRAYER)).thenReturn(99);
    this.prayerPlugin.onItemContainerChanged(new ItemContainerChanged(InventoryID.WORN, itemContainer));
    assertEquals("79m", this.prayerPlugin.getEstimatedTimeRemaining(true));
  }

  testTimeRemaining() {
    this.prayerPlugin.setPrayerBonus(42);
    this.assertTime(PrayerType.THICK_SKIN, "2:22:33");
    this.assertTime(PrayerType.BURST_OF_STRENGTH, "2:22:33");
    this.assertTime(PrayerType.CLARITY_OF_THOUGHT, "2:22:33");
    this.assertTime(PrayerType.SHARP_EYE, "2:22:33");
    this.assertTime(PrayerType.MYSTIC_WILL, "2:22:33");
    this.assertTime(PrayerType.ROCK_SKIN, "23:45");
    this.assertTime(PrayerType.SUPERHUMAN_STRENGTH, "23:45");
    this.assertTime(PrayerType.IMPROVED_REFLEXES, "23:45");
    this.assertTime(PrayerType.RAPID_RESTORE, "2:22:33");
    this.assertTime(PrayerType.RAPID_HEAL, "1:11:16");
    this.assertTime(PrayerType.PROTECT_ITEM, "1:11:16");
    this.assertTime(PrayerType.HAWK_EYE, "23:45");
    this.assertTime(PrayerType.MYSTIC_LORE, "23:45");
    this.assertTime(PrayerType.STEEL_SKIN, "11:52");
    this.assertTime(PrayerType.ULTIMATE_STRENGTH, "11:52");
    this.assertTime(PrayerType.INCREDIBLE_REFLEXES, "11:52");
    this.assertTime(PrayerType.PROTECT_FROM_MAGIC, "11:52");
    this.assertTime(PrayerType.PROTECT_FROM_MISSILES, "11:52");
    this.assertTime(PrayerType.PROTECT_FROM_MELEE, "11:52");
    this.assertTime(PrayerType.EAGLE_EYE, "11:52");
    this.assertTime(PrayerType.MYSTIC_MIGHT, "11:52");
    this.assertTime(PrayerType.RETRIBUTION, "47:31");
    this.assertTime(PrayerType.REDEMPTION, "23:45");
    this.assertTime(PrayerType.SMITE, "7:55");
    this.assertTime(PrayerType.PRESERVE, "1:11:16");
    this.assertTime(PrayerType.CHIVALRY, "11:52");
    this.assertTime(PrayerType.PIETY, "5:56");
    this.assertTime(PrayerType.RIGOUR, "5:56");
    this.assertTime(PrayerType.AUGURY, "5:56");
  }

  assertTime(prayer, time) {
    reset(this.client);
    when(this.client.getBoostedSkillLevel(Skill.PRAYER)).thenReturn(99);
    when(this.client.isPrayerActive(prayer.getPrayer())).thenReturn(true);
    let est = this.prayerPlugin.getEstimatedTimeRemaining(false);
    assertEquals(time, est);
  }

}

