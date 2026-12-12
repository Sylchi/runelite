import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemStatOverlay } from './ItemStatOverlay.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemEquipmentStats } from '../../game/ItemEquipmentStats.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { Text } from '../../util/Text.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemStatConfig } from './ItemStatConfig.js';

export class ItemStatOverlayTest {
  static __f_ABYSSAL_DAGGER_done = false;
  static get ABYSSAL_DAGGER() {
    if (!ItemStatOverlayTest.__f_ABYSSAL_DAGGER_done) { ItemStatOverlayTest.__f_ABYSSAL_DAGGER_done = true; ItemStatOverlayTest.__f_ABYSSAL_DAGGER = new ItemStats(true, 0.453, 8, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).isTwoHanded(false).astab(75).aslash(40).acrush((-4)).amagic(1).dmagic(1).str(75).aspeed(4).build()); }
    return ItemStatOverlayTest.__f_ABYSSAL_DAGGER;
  }
  static set ABYSSAL_DAGGER(v) { ItemStatOverlayTest.__f_ABYSSAL_DAGGER = v; ItemStatOverlayTest.__f_ABYSSAL_DAGGER_done = true; }
  static __f_KATANA_done = false;
  static get KATANA() {
    if (!ItemStatOverlayTest.__f_KATANA_done) { ItemStatOverlayTest.__f_KATANA_done = true; ItemStatOverlayTest.__f_KATANA = new ItemStats(true, 0, 8, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).isTwoHanded(true).astab(7).aslash(45).dstab(3).dslash(7).dcrush(7).drange((-3)).str(40).aspeed(4).build()); }
    return ItemStatOverlayTest.__f_KATANA;
  }
  static set KATANA(v) { ItemStatOverlayTest.__f_KATANA = v; ItemStatOverlayTest.__f_KATANA_done = true; }
  static __f_BLOWPIPE_done = false;
  static get BLOWPIPE() {
    if (!ItemStatOverlayTest.__f_BLOWPIPE_done) { ItemStatOverlayTest.__f_BLOWPIPE_done = true; ItemStatOverlayTest.__f_BLOWPIPE = new ItemStats(true, 0, 0, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).isTwoHanded(true).arange(60).rstr(40).aspeed(3).build()); }
    return ItemStatOverlayTest.__f_BLOWPIPE;
  }
  static set BLOWPIPE(v) { ItemStatOverlayTest.__f_BLOWPIPE = v; ItemStatOverlayTest.__f_BLOWPIPE_done = true; }
  static __f_HEAVY_BALLISTA_done = false;
  static get HEAVY_BALLISTA() {
    if (!ItemStatOverlayTest.__f_HEAVY_BALLISTA_done) { ItemStatOverlayTest.__f_HEAVY_BALLISTA_done = true; ItemStatOverlayTest.__f_HEAVY_BALLISTA = new ItemStats(true, 4, 8, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).isTwoHanded(true).arange(110).aspeed(7).build()); }
    return ItemStatOverlayTest.__f_HEAVY_BALLISTA;
  }
  static set HEAVY_BALLISTA(v) { ItemStatOverlayTest.__f_HEAVY_BALLISTA = v; ItemStatOverlayTest.__f_HEAVY_BALLISTA_done = true; }
  overlay;
  client;
  config;
  itemManager;

  static __fieldAnns = {
    overlay: { type: "ItemStatOverlay", anns: ["Inject"], ctor: () => ItemStatOverlay },
    client: { type: "Client", anns: ["Mock","Bind"] },
    config: { type: "ItemStatConfig", anns: ["Mock","Bind"], ctor: () => ItemStatConfig },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatOverlayTest.__clinitDone) return;
    ItemStatOverlayTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.config.colorBetterUncapped()).thenReturn(new Color(0));
    when(this.config.colorWorse()).thenReturn(new Color(0));
  }

  testUnarmedAttackSpeed() {
    assertEquals(ItemStatOverlay.UNARMED.getEquipment().getAspeed(), ItemStatOverlayTest.ABYSSAL_DAGGER.getEquipment().getAspeed());
    assertEquals(ItemStatOverlay.UNARMED.getEquipment().getAspeed(), ItemStatOverlayTest.KATANA.getEquipment().getAspeed());
    assertEquals((-1), (ItemStatOverlayTest.BLOWPIPE.getEquipment().getAspeed() - ItemStatOverlay.UNARMED.getEquipment().getAspeed()));
    assertEquals(3, (ItemStatOverlayTest.HEAVY_BALLISTA.getEquipment().getAspeed() - ItemStatOverlay.UNARMED.getEquipment().getAspeed()));
  }

  testBuildStatBonusString() {
    let equipment = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    let tooltip;
    let sanitizedTooltip;
    (tooltip = this.overlay.buildStatBonusString(ItemStatOverlayTest.ABYSSAL_DAGGER));
    (sanitizedTooltip = Text.sanitizeMultilineText(tooltip));
    assertTrue(sanitizedTooltip.contains("Stab: +75"));
    assertTrue(sanitizedTooltip.contains("Slash: +40"));
    assertTrue(sanitizedTooltip.contains("Crush: -4"));
    assertEquals(2, StringUtils.countMatches(sanitizedTooltip, "Magic: +1"));
    assertTrue(sanitizedTooltip.contains("Melee Str: +75"));
    assertFalse(sanitizedTooltip.contains("Speed:"));
    (tooltip = this.overlay.buildStatBonusString(ItemStatOverlayTest.KATANA));
    (sanitizedTooltip = Text.sanitizeMultilineText(tooltip));
    assertTrue(sanitizedTooltip.contains("Stab: +7"));
    assertTrue(sanitizedTooltip.contains("Slash: +45"));
    assertTrue(sanitizedTooltip.contains("Stab: +3"));
    assertTrue(sanitizedTooltip.contains("Slash: +7"));
    assertTrue(sanitizedTooltip.contains("Crush: +7"));
    assertTrue(sanitizedTooltip.contains("Range: -3"));
    assertTrue(sanitizedTooltip.contains("Melee Str: +40"));
    assertFalse(sanitizedTooltip.contains("Speed:"));
    (tooltip = this.overlay.buildStatBonusString(ItemStatOverlayTest.BLOWPIPE));
    (sanitizedTooltip = Text.sanitizeMultilineText(tooltip));
    assertTrue(sanitizedTooltip.contains("Range: +60"));
    assertTrue(sanitizedTooltip.contains("Range Str: +40"));
    assertTrue(sanitizedTooltip.contains("Speed: -1"));
    assertFalse(sanitizedTooltip.contains("Stab:"));
    (tooltip = this.overlay.buildStatBonusString(ItemStatOverlayTest.HEAVY_BALLISTA));
    (sanitizedTooltip = Text.sanitizeMultilineText(tooltip));
    assertTrue(sanitizedTooltip.contains("Range: +110"));
    assertTrue(sanitizedTooltip.contains("Speed: +3"));
    assertFalse(sanitizedTooltip.contains("Stab:"));
  }

}

