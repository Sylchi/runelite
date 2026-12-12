import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemStatChanges } from './ItemStatChanges.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { Skill } from '../../../api/Skill.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Stats } from './stats/Stats.js';
import { assertArrayEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { Effect } from './Effect.js';
import { StatChange } from './StatChange.js';
import { StatsChanges } from './StatsChanges.js';

export class ItemStatEffectTest {
  static __f_REVITALISATION_TABLE;
  static get REVITALISATION_TABLE() {
    ItemStatEffectTest.__clinit();
    return ItemStatEffectTest.__f_REVITALISATION_TABLE;
  }
  static set REVITALISATION_TABLE(v) { ItemStatEffectTest.__clinit(); ItemStatEffectTest.__f_REVITALISATION_TABLE = v; }
  static __f_SUPER_RESTORE_TABLE;
  static get SUPER_RESTORE_TABLE() {
    ItemStatEffectTest.__clinit();
    return ItemStatEffectTest.__f_SUPER_RESTORE_TABLE;
  }
  static set SUPER_RESTORE_TABLE(v) { ItemStatEffectTest.__clinit(); ItemStatEffectTest.__f_SUPER_RESTORE_TABLE = v; }
  static __f_SANFEW_TABLE;
  static get SANFEW_TABLE() {
    ItemStatEffectTest.__clinit();
    return ItemStatEffectTest.__f_SANFEW_TABLE;
  }
  static set SANFEW_TABLE(v) { ItemStatEffectTest.__clinit(); ItemStatEffectTest.__f_SANFEW_TABLE = v; }
  client;
  itemStats = new ItemStatChanges();

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatEffectTest.__clinitDone) return;
    ItemStatEffectTest.__clinitDone = true;
    (ItemStatEffectTest.REVITALISATION_TABLE = new ImmutableMap.Builder().put(1, 11).put(50, 26).put(3, 11).put(53, 26).put(4, 12).put(54, 27).put(6, 12).put(56, 27).put(7, 13).put(57, 28).put(9, 13).put(59, 28).put(10, 14).put(60, 29).put(13, 14).put(63, 29).put(14, 15).put(64, 30).put(16, 15).put(66, 30).put(17, 16).put(67, 31).put(19, 16).put(69, 31).put(20, 17).put(70, 32).put(23, 17).put(73, 32).put(24, 18).put(74, 33).put(26, 18).put(76, 33).put(27, 19).put(77, 34).put(29, 19).put(79, 34).put(30, 20).put(80, 35).put(33, 20).put(83, 35).put(34, 21).put(84, 36).put(36, 21).put(86, 36).put(37, 22).put(87, 37).put(39, 22).put(89, 37).put(40, 23).put(90, 38).put(43, 23).put(93, 38).put(44, 24).put(94, 39).put(46, 24).put(96, 39).put(47, 25).put(97, 40).put(49, 25).put(99, 40).build());
    (ItemStatEffectTest.SUPER_RESTORE_TABLE = new ImmutableMap.Builder().put(1, 8).put(36, 17).put(72, 26).put(3, 8).put(39, 17).put(75, 26).put(4, 9).put(40, 18).put(76, 27).put(7, 9).put(43, 18).put(79, 27).put(8, 10).put(44, 19).put(80, 28).put(11, 10).put(47, 19).put(83, 28).put(12, 11).put(48, 20).put(84, 29).put(15, 11).put(51, 20).put(87, 29).put(16, 12).put(52, 21).put(88, 30).put(19, 12).put(55, 21).put(91, 30).put(20, 13).put(56, 22).put(92, 31).put(23, 13).put(59, 22).put(95, 31).put(24, 14).put(60, 23).put(96, 32).put(27, 14).put(63, 23).put(99, 32).put(28, 15).put(64, 24).put(31, 15).put(67, 24).put(32, 16).put(68, 25).put(35, 16).put(71, 25).build());
    (ItemStatEffectTest.SANFEW_TABLE = new ImmutableMap.Builder().put(1, 4).put(34, 14).put(67, 24).put(3, 4).put(36, 14).put(69, 24).put(4, 5).put(37, 15).put(70, 25).put(6, 5).put(39, 15).put(73, 25).put(7, 6).put(40, 16).put(74, 26).put(9, 6).put(43, 16).put(76, 26).put(10, 7).put(44, 17).put(77, 27).put(13, 7).put(46, 17).put(79, 27).put(14, 8).put(47, 18).put(80, 28).put(16, 8).put(49, 18).put(83, 28).put(17, 9).put(50, 19).put(84, 29).put(19, 9).put(53, 19).put(86, 29).put(20, 10).put(54, 20).put(87, 30).put(23, 10).put(56, 20).put(89, 30).put(24, 11).put(57, 21).put(90, 31).put(26, 11).put(59, 21).put(93, 31).put(27, 12).put(60, 22).put(94, 32).put(29, 12).put(63, 22).put(96, 32).put(30, 13).put(64, 23).put(97, 33).put(33, 13).put(66, 23).put(99, 33).build());
  }

  prepare() {
    when(this.client.getBoostedSkillLevel(any((Skill).class))).thenReturn(0);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(mock((ItemContainer).class));
  }

  testRevitalisationPlus() {
    let item = this.itemStats.get_(ItemID.RAIDS_VIAL_REVITALISATION_STRONG_1);
    this.matchWikiTable(ItemStatEffectTest.REVITALISATION_TABLE, item);
  }

  testSuperRestore() {
    let item = this.itemStats.get_(ItemID._1DOSE2RESTORE);
    this.matchWikiTable(ItemStatEffectTest.SUPER_RESTORE_TABLE, item);
  }

  testSanfewSerum() {
    let item = this.itemStats.get_(ItemID.SANFEW_SALVE_1_DOSE);
    this.matchWikiTable(ItemStatEffectTest.SANFEW_TABLE, item);
  }

  testRockCake() {
    let dwarvenRockCake = new ItemStatChanges().get_(ItemID.HUNDRED_DWARF_COOL_ROCKCAKE);
    assertArrayEquals([(-1), (-13)], this.rockCakeChange(121, dwarvenRockCake));
    assertArrayEquals([(-1), (-11)], this.rockCakeChange(106, dwarvenRockCake));
    assertArrayEquals([(-1), (-10)], this.rockCakeChange(99, dwarvenRockCake));
    assertArrayEquals([(-1), (-10)], this.rockCakeChange(90, dwarvenRockCake));
    assertArrayEquals([(-1), (-9)], this.rockCakeChange(89, dwarvenRockCake));
    assertArrayEquals([(-1), (-1)], this.rockCakeChange(2, dwarvenRockCake));
    assertArrayEquals([0, 0], this.rockCakeChange(1, dwarvenRockCake));
    assertArrayEquals([0, 0], this.rockCakeChange(0, dwarvenRockCake));
  }

  testLocatorOrb() {
    let locatorOrb = new ItemStatChanges().get_(ItemID.DS2_ORB);
    assertEquals((-10), this.hitpointsChange(99, locatorOrb));
    assertEquals((-10), this.hitpointsChange(90, locatorOrb));
    assertEquals((-10), this.hitpointsChange(11, locatorOrb));
    assertEquals((-9), this.hitpointsChange(10, locatorOrb));
    assertEquals((-4), this.hitpointsChange(5, locatorOrb));
    assertEquals((-1), this.hitpointsChange(2, locatorOrb));
    assertEquals(0, this.hitpointsChange(1, locatorOrb));
    assertEquals(0, this.hitpointsChange(0, locatorOrb));
  }

  matchWikiTable(table, item) {
    for (const entry of table.entrySet())
    {
      let level = entry.getKey();
      let theoretical = entry.getValue();
      when(this.client.getRealSkillLevel(any((Skill).class))).thenReturn(level);
      let changes = item.calculate(this.client).getStatChanges();
      for (const change of changes)
      {
        assertEquals(theoretical, change.getTheoretical());
      }
    }
  }

  testAncientBrew() {
    let ancientBrew = new ItemStatChanges().get_(ItemID._4DOSEANCIENTBREW);
    assertEquals(4, this.skillChange(Skill.PRAYER, 99, 99, ancientBrew));
    assertEquals(11, this.skillChange(Skill.PRAYER, 99, 90, ancientBrew));
    assertEquals(11, this.skillChange(Skill.PRAYER, 99, 0, ancientBrew));
    assertEquals(2, this.skillChange(Skill.PRAYER, 50, 50, ancientBrew));
    assertEquals(7, this.skillChange(Skill.PRAYER, 50, 40, ancientBrew));
    assertEquals(0, this.skillChange(Skill.PRAYER, 1, 1, ancientBrew));
    assertEquals(1, this.skillChange(Skill.PRAYER, 1, 0, ancientBrew));
    assertArrayEquals([2, 4, 103], this.skillChanges(Skill.PRAYER, 99, 101, ancientBrew));
    assertArrayEquals([0, 4, 125], this.skillChanges(Skill.PRAYER, 99, 125, ancientBrew));
    assertEquals(5, this.skillChange(Skill.MAGIC, 65, 1, ancientBrew));
    assertEquals(3, this.skillChange(Skill.MAGIC, 65, 67, ancientBrew));
    assertEquals(6, this.skillChange(Skill.MAGIC, 99, 19, ancientBrew));
    assertEquals(6, this.skillChange(Skill.MAGIC, 99, 99, ancientBrew));
    assertEquals((-1), this.skillChange(Skill.ATTACK, 99, 1, ancientBrew));
    assertEquals((-9), this.skillChange(Skill.ATTACK, 79, 79, ancientBrew));
    assertEquals((-11), this.skillChange(Skill.ATTACK, 99, 99, ancientBrew));
    assertEquals((-13), this.skillChange(Skill.ATTACK, 99, 118, ancientBrew));
    assertEquals(0, this.skillChange(Skill.STRENGTH, 1, 0, ancientBrew));
    assertEquals((-2), this.skillChange(Skill.STRENGTH, 7, 2, ancientBrew));
    assertEquals((-3), this.skillChange(Skill.STRENGTH, 7, 10, ancientBrew));
    assertEquals((-14), this.skillChange(Skill.STRENGTH, 99, 120, ancientBrew));
  }

  testZamorakBrew() {
    let zamorakBrew = new ItemStatChanges().get_(ItemID._4DOSEPOTIONOFZAMORAK);
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 91, 91, zamorakBrew));
    assertEquals((-9), this.skillChange(Skill.HITPOINTS, 91, 81, zamorakBrew));
    assertEquals((-8), this.skillChange(Skill.HITPOINTS, 91, 72, zamorakBrew));
    assertEquals((-7), this.skillChange(Skill.HITPOINTS, 91, 64, zamorakBrew));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 31, zamorakBrew));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 28, zamorakBrew));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 25, zamorakBrew));
    assertEquals((-2), this.skillChange(Skill.HITPOINTS, 91, 22, zamorakBrew));
  }

  testZamorakMix() {
    let zamorakMix = new ItemStatChanges().get_(ItemID.BRUTAL_2DOSEPOTIONOFZAMORAK);
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 91, 91, zamorakMix));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 81, zamorakMix));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 78, zamorakMix));
    assertEquals((-3), this.skillChange(Skill.HITPOINTS, 91, 75, zamorakMix));
    assertEquals(3, this.skillChange(Skill.HITPOINTS, 91, 31, zamorakMix));
    assertEquals(2, this.skillChange(Skill.HITPOINTS, 91, 34, zamorakMix));
    assertEquals(2, this.skillChange(Skill.HITPOINTS, 91, 36, zamorakMix));
    assertEquals(2, this.skillChange(Skill.HITPOINTS, 91, 38, zamorakMix));
    assertEquals(0, this.skillChange(Skill.HITPOINTS, 91, 50, zamorakMix));
  }

  testAmbrosia() {
    let ambrosia = new ItemStatChanges().get_(ItemID.TOA_SUPPLY_PANICHEAL_2);
    assertEquals(124, this.skillChange(Skill.HITPOINTS, 99, 1, ambrosia));
    assertEquals(26, this.skillChange(Skill.HITPOINTS, 99, 99, ambrosia));
    assertEquals(10, this.skillChange(Skill.HITPOINTS, 99, 115, ambrosia));
    assertEquals(0, this.skillChange(Skill.HITPOINTS, 99, 125, ambrosia));
    assertEquals(122, this.skillChange(Skill.PRAYER, 99, 1, ambrosia));
    assertEquals(24, this.skillChange(Skill.PRAYER, 99, 99, ambrosia));
    assertEquals(10, this.skillChange(Skill.PRAYER, 99, 113, ambrosia));
    assertEquals(0, this.skillChange(Skill.PRAYER, 99, 123, ambrosia));
  }

  testMoonlightPotion() {
    let moonlightPotion = new ItemStatChanges().get_(ItemID._1DOSEMOONLIGHTPOTION);
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(11);
    assertEquals(12, this.skillChange(Skill.ATTACK, 99, 1, moonlightPotion));
    assertEquals(0, this.skillChange(Skill.STRENGTH, 99, 99, moonlightPotion));
    assertEquals(0, this.skillChange(Skill.DEFENCE, 40, 33, moonlightPotion));
    assertEquals(0, this.skillChange(Skill.PRAYER, 99, 54, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(38);
    assertEquals(12, this.skillChange(Skill.ATTACK, 99, 99, moonlightPotion));
    assertEquals(12, this.skillChange(Skill.STRENGTH, 99, 99, moonlightPotion));
    assertEquals(4, this.skillChange(Skill.DEFENCE, 40, 43, moonlightPotion));
    assertEquals(31, this.skillChange(Skill.PRAYER, 99, 0, moonlightPotion));
    assertEquals(9, this.skillChange(Skill.PRAYER, 99, 90, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(54);
    assertEquals(3, this.skillChange(Skill.ATTACK, 60, 71, moonlightPotion));
    assertEquals(2, this.skillChange(Skill.STRENGTH, 60, 67, moonlightPotion));
    assertEquals(2, this.skillChange(Skill.DEFENCE, 60, 67, moonlightPotion));
    assertEquals(31, this.skillChange(Skill.PRAYER, 99, 10, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(65);
    assertEquals(12, this.skillChange(Skill.ATTACK, 50, 19, moonlightPotion));
    assertEquals(13, this.skillChange(Skill.STRENGTH, 58, 22, moonlightPotion));
    assertEquals(0, this.skillChange(Skill.DEFENCE, 34, 40, moonlightPotion));
    assertEquals(26, this.skillChange(Skill.PRAYER, 42, 0, moonlightPotion));
    assertEquals(4, this.skillChange(Skill.PRAYER, 42, 38, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(77);
    assertEquals(30, this.skillChange(Skill.PRAYER, 77, 18, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(80);
    assertEquals(6, this.skillChange(Skill.ATTACK, 80, 91, moonlightPotion));
    assertEquals(7, this.skillChange(Skill.STRENGTH, 92, 103, moonlightPotion));
    assertEquals(8, this.skillChange(Skill.DEFENCE, 75, 89, moonlightPotion));
    assertEquals(31, this.skillChange(Skill.PRAYER, 77, 18, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(99);
    assertEquals(19, this.skillChange(Skill.ATTACK, 99, 99, moonlightPotion));
    assertEquals(19, this.skillChange(Skill.STRENGTH, 99, 99, moonlightPotion));
    assertEquals(26, this.skillChange(Skill.DEFENCE, 99, 99, moonlightPotion));
    assertEquals(36, this.skillChange(Skill.PRAYER, 99, 0, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(102);
    assertEquals(37, this.skillChange(Skill.PRAYER, 99, 0, moonlightPotion));
    when(this.client.getBoostedSkillLevel(Skill.HERBLORE)).thenReturn(104);
    assertEquals(33, this.skillChange(Skill.PRAYER, 34, 1, moonlightPotion));
    assertEquals(38, this.skillChange(Skill.PRAYER, 54, 0, moonlightPotion));
  }

  testMoonlightMoth() {
    let moonlightMoth = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_MOONMOTH);
    assertEquals(0, this.skillChange(Skill.PRAYER, 1, 1, moonlightMoth));
    assertEquals(5, this.skillChange(Skill.PRAYER, 7, 2, moonlightMoth));
    assertEquals(22, this.skillChange(Skill.PRAYER, 30, 0, moonlightMoth));
    assertEquals(19, this.skillChange(Skill.PRAYER, 68, 49, moonlightMoth));
    assertEquals(22, this.skillChange(Skill.PRAYER, 99, 70, moonlightMoth));
    let moonlightMothMix = new ItemStatChanges().get_(ItemID.HUNTER_MIX_MOONMOTH_1DOSE);
    assertEquals(0, this.skillChange(Skill.PRAYER, 1, 1, moonlightMothMix));
    assertEquals(5, this.skillChange(Skill.PRAYER, 7, 2, moonlightMothMix));
    assertEquals(22, this.skillChange(Skill.PRAYER, 30, 0, moonlightMothMix));
    assertEquals(19, this.skillChange(Skill.PRAYER, 68, 49, moonlightMothMix));
    assertEquals(22, this.skillChange(Skill.PRAYER, 99, 70, moonlightMothMix));
  }

  testSunlightMoth() {
    let sunlightMoth = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_SUNMOTH);
    assertEquals(16, this.skillChange(Skill.AGILITY, 50, 1, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.ATTACK, 70, 70, sunlightMoth));
    assertEquals(17, this.skillChange(Skill.CONSTRUCTION, 66, 49, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.COOKING, 70, 70, sunlightMoth));
    assertEquals(12, this.skillChange(Skill.CRAFTING, 70, 58, sunlightMoth));
    assertEquals(21, this.skillChange(Skill.DEFENCE, 75, 2, sunlightMoth));
    assertEquals(13, this.skillChange(Skill.FARMING, 83, 70, sunlightMoth));
    assertEquals(1, this.skillChange(Skill.FIREMAKING, 71, 70, sunlightMoth));
    assertEquals(19, this.skillChange(Skill.FISHING, 89, 70, sunlightMoth));
    assertEquals(7, this.skillChange(Skill.FLETCHING, 77, 70, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.HERBLORE, 1, 1, sunlightMoth));
    assertEquals(1, this.skillChange(Skill.HITPOINTS, 84, 83, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.HUNTER, 75, 77, sunlightMoth));
    assertEquals(12, this.skillChange(Skill.MAGIC, 30, 0, sunlightMoth));
    assertEquals(19, this.skillChange(Skill.MINING, 68, 49, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.PRAYER, 99, 70, sunlightMoth));
    assertEquals(25, this.skillChange(Skill.RANGED, 99, 70, sunlightMoth));
    assertEquals(25, this.skillChange(Skill.RUNECRAFT, 99, 70, sunlightMoth));
    assertEquals(12, this.skillChange(Skill.SLAYER, 99, 87, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.SMITHING, 31, 31, sunlightMoth));
    assertEquals(0, this.skillChange(Skill.STRENGTH, 68, 81, sunlightMoth));
    assertEquals(11, this.skillChange(Skill.THIEVING, 28, 10, sunlightMoth));
    assertEquals(3, this.skillChange(Skill.WOODCUTTING, 54, 51, sunlightMoth));
    let sunlightMothMix = new ItemStatChanges().get_(ItemID.HUNTER_MIX_SUNMOTH_1DOSE);
    assertEquals(16, this.skillChange(Skill.AGILITY, 50, 1, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.ATTACK, 70, 70, sunlightMothMix));
    assertEquals(17, this.skillChange(Skill.CONSTRUCTION, 66, 49, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.COOKING, 70, 70, sunlightMothMix));
    assertEquals(12, this.skillChange(Skill.CRAFTING, 70, 58, sunlightMothMix));
    assertEquals(21, this.skillChange(Skill.DEFENCE, 75, 2, sunlightMothMix));
    assertEquals(13, this.skillChange(Skill.FARMING, 83, 70, sunlightMothMix));
    assertEquals(1, this.skillChange(Skill.FIREMAKING, 71, 70, sunlightMothMix));
    assertEquals(19, this.skillChange(Skill.FISHING, 89, 70, sunlightMothMix));
    assertEquals(7, this.skillChange(Skill.FLETCHING, 77, 70, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.HERBLORE, 1, 1, sunlightMothMix));
    assertEquals(1, this.skillChange(Skill.HITPOINTS, 84, 83, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.HUNTER, 75, 77, sunlightMothMix));
    assertEquals(12, this.skillChange(Skill.MAGIC, 30, 0, sunlightMothMix));
    assertEquals(19, this.skillChange(Skill.MINING, 68, 49, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.PRAYER, 99, 70, sunlightMothMix));
    assertEquals(25, this.skillChange(Skill.RANGED, 99, 70, sunlightMothMix));
    assertEquals(25, this.skillChange(Skill.RUNECRAFT, 99, 70, sunlightMothMix));
    assertEquals(12, this.skillChange(Skill.SLAYER, 99, 87, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.SMITHING, 31, 31, sunlightMothMix));
    assertEquals(0, this.skillChange(Skill.STRENGTH, 68, 81, sunlightMothMix));
    assertEquals(11, this.skillChange(Skill.THIEVING, 28, 10, sunlightMothMix));
    assertEquals(3, this.skillChange(Skill.WOODCUTTING, 54, 51, sunlightMothMix));
  }

  testRubyHarvest() {
    let rubyHarvest = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_RUBY);
    assertEquals(16, this.skillChange(Skill.ATTACK, 82, 82, rubyHarvest));
  }

  testSapphireGlacial() {
    let sapphireGlacial = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_GLACIALIS);
    assertEquals(13, this.skillChange(Skill.DEFENCE, 64, 64, sapphireGlacial));
  }

  testBlackWarlock() {
    let blackWarlock = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_WARLOCK);
    assertEquals(13, this.skillChange(Skill.STRENGTH, 64, 64, blackWarlock));
  }

  testSnowyKnight() {
    let snowyKnight = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_SNOWY);
    assertEquals(5, this.skillChange(Skill.HITPOINTS, 49, 44, snowyKnight));
    assertEquals(0, this.skillChange(Skill.HITPOINTS, 64, 64, snowyKnight));
    assertEquals(15, this.skillChange(Skill.HITPOINTS, 99, 77, snowyKnight));
    let snowyKnightMix = new ItemStatChanges().get_(ItemID.HUNTER_MIX_SNOWY_1DOSE);
    assertEquals(5, this.skillChange(Skill.HITPOINTS, 50, 45, snowyKnightMix));
    assertEquals(0, this.skillChange(Skill.HITPOINTS, 64, 64, snowyKnightMix));
    assertEquals(8, this.skillChange(Skill.HITPOINTS, 99, 10, snowyKnightMix));
  }

  prayerRestoreVariants() {
    let equipment = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    let ppot = new ItemStatChanges().get_(ItemID._2DOSEPRAYERRESTORE);
    when(equipment.getItem(EquipmentInventorySlot.RING.getSlotIdx())).thenReturn(new Item(ItemID.ROTG, 1));
    assertEquals(31, this.skillChange(Skill.PRAYER, 99, 0, ppot));
    for (const ring of [ItemID.NZONE_ROTG, ItemID.SW_ROTG, ItemID.PVPA_ROTG])
    {
      when(equipment.getItem(EquipmentInventorySlot.RING.getSlotIdx())).thenReturn(new Item(ring, 1));
      assertEquals(33, this.skillChange(Skill.PRAYER, 99, 0, ppot));
    }
  }

  leagueCombatMasteryHealingPassives() {
    let shark = new ItemStatChanges().get_(ItemID.SHARK);
    let saradominBrew = new ItemStatChanges().get_(ItemID._4DOSEPOTIONOFSARADOMIN);
    let moonlightMoth = new ItemStatChanges().get_(ItemID.BUTTERFLY_JAR_MOONMOTH);
    let prayerPotion = new ItemStatChanges().get_(ItemID._4DOSEPRAYERRESTORE);
    let divineSuperCombat = new ItemStatChanges().get_(ItemID._4DOSEDIVINECOMBAT);
    let bloodPint = new ItemStatChanges().get_(ItemID.BLOOD_PINT);
    assertEquals(20, this.skillChange(Skill.HITPOINTS, 99, 1, shark));
    assertEquals(16, this.skillChange(Skill.HITPOINTS, 99, 1, saradominBrew));
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 99, 99, divineSuperCombat));
    when(this.client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_MELEE_PROGRESS)).thenReturn(2);
    assertEquals(24, this.skillChange(Skill.HITPOINTS, 99, 1, shark));
    assertEquals(19, this.skillChange(Skill.HITPOINTS, 99, 1, saradominBrew));
    assertEquals(22, this.skillChange(Skill.PRAYER, 99, 1, moonlightMoth));
    assertEquals(31, this.skillChange(Skill.PRAYER, 99, 1, prayerPotion));
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 99, 99, divineSuperCombat));
    assertEquals((-5), this.skillChange(Skill.PRAYER, 99, 99, bloodPint));
    when(this.client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_MELEE_PROGRESS)).thenReturn(5);
    assertEquals(27, this.skillChange(Skill.PRAYER, 99, 1, moonlightMoth));
    assertEquals(38, this.skillChange(Skill.PRAYER, 99, 1, prayerPotion));
    assertEquals((-5), this.skillChange(Skill.PRAYER, 99, 99, bloodPint));
  }

  sunlitBracerHealingBoost() {
    let karambwan = new ItemStatChanges().get_(ItemID.TBWT_COOKED_KARAMBWAN);
    let shark = new ItemStatChanges().get_(ItemID.SHARK);
    let saradominBrew = new ItemStatChanges().get_(ItemID._4DOSEPOTIONOFSARADOMIN);
    let equipment = mock((ItemContainer).class);
    when(equipment.contains(ItemID.SUNLIGHT_CUFFS)).thenReturn(true);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipment);
    assertEquals(36, this.skillChange(Skill.HITPOINTS, 99, 1, karambwan));
    assertEquals(40, this.skillChange(Skill.HITPOINTS, 99, 1, shark));
    assertEquals(32, this.skillChange(Skill.HITPOINTS, 99, 99, saradominBrew));
    when(this.client.getVarbitValue(VarbitID.LEAGUE_COMBAT_MASTERY_MELEE_PROGRESS)).thenReturn(2);
    assertEquals(39, this.skillChange(Skill.HITPOINTS, 99, 1, karambwan));
    assertEquals(44, this.skillChange(Skill.HITPOINTS, 99, 1, shark));
    assertEquals(35, this.skillChange(Skill.HITPOINTS, 99, 99, saradominBrew));
  }

  testHaddock() {
    let haddock = this.itemStats.get_(ItemID.HADDOCK);
    assertArrayEquals([0, 10, 121], this.skillChanges(Skill.HITPOINTS, 99, 121, haddock));
    assertArrayEquals([0, 10, 109], this.skillChanges(Skill.HITPOINTS, 99, 109, haddock));
    assertArrayEquals([9, 10, 109], this.skillChanges(Skill.HITPOINTS, 99, 100, haddock));
    assertArrayEquals([10, 10, 109], this.skillChanges(Skill.HITPOINTS, 99, 99, haddock));
    assertArrayEquals([11, 11, 109], this.skillChanges(Skill.HITPOINTS, 99, 98, haddock));
    assertArrayEquals([18, 18, 19], this.skillChanges(Skill.HITPOINTS, 99, 1, haddock));
  }

  testBlightedOverload() {
    let blightedOverload = new ItemStatChanges().get_(ItemID.DEADMAN4DOSEOVERLOAD);
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 49, 44, blightedOverload));
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 64, 64, blightedOverload));
    assertEquals((-10), this.skillChange(Skill.HITPOINTS, 99, 77, blightedOverload));
    assertEquals(13, this.skillChange(Skill.STRENGTH, 36, 36, blightedOverload));
    assertEquals(17, this.skillChange(Skill.STRENGTH, 66, 66, blightedOverload));
    assertEquals(19, this.skillChange(Skill.STRENGTH, 74, 74, blightedOverload));
    assertEquals(20, this.skillChange(Skill.STRENGTH, 83, 83, blightedOverload));
    assertEquals(22, this.skillChange(Skill.STRENGTH, 99, 99, blightedOverload));
    assertEquals(0, this.skillChange(Skill.DEFENCE, 1, 0, blightedOverload));
    assertEquals((-1), this.skillChange(Skill.DEFENCE, 1, 1, blightedOverload));
    assertEquals((-3), this.skillChange(Skill.DEFENCE, 29, 29, blightedOverload));
    assertEquals((-6), this.skillChange(Skill.DEFENCE, 54, 54, blightedOverload));
    assertEquals((-8), this.skillChange(Skill.DEFENCE, 71, 71, blightedOverload));
    assertEquals((-10), this.skillChange(Skill.DEFENCE, 90, 90, blightedOverload));
    assertEquals((-9), this.skillChange(Skill.DEFENCE, 99, 89, blightedOverload));
    assertEquals((-10), this.skillChange(Skill.DEFENCE, 99, 99, blightedOverload));
    assertEquals((-11), this.skillChange(Skill.DEFENCE, 99, 101, blightedOverload));
    assertEquals((-12), this.skillChange(Skill.DEFENCE, 99, 113, blightedOverload));
    assertEquals(7, this.skillChange(Skill.RANGED, 3, 3, blightedOverload));
    assertEquals(11, this.skillChange(Skill.RANGED, 49, 49, blightedOverload));
    assertEquals(14, this.skillChange(Skill.RANGED, 72, 72, blightedOverload));
    assertEquals(15, this.skillChange(Skill.RANGED, 87, 87, blightedOverload));
    assertEquals(16, this.skillChange(Skill.RANGED, 99, 99, blightedOverload));
    assertEquals(1, this.skillChange(Skill.MAGIC, 8, 8, blightedOverload));
    assertEquals(3, this.skillChange(Skill.MAGIC, 28, 28, blightedOverload));
    assertEquals(7, this.skillChange(Skill.MAGIC, 68, 68, blightedOverload));
    assertEquals(9, this.skillChange(Skill.MAGIC, 80, 80, blightedOverload));
    assertEquals(9, this.skillChange(Skill.MAGIC, 89, 89, blightedOverload));
    assertEquals(10, this.skillChange(Skill.MAGIC, 99, 89, blightedOverload));
    assertEquals(9, this.skillChange(Skill.MAGIC, 99, 100, blightedOverload));
  }

  skillChange(skill, maxValue, currentValue, effect) {
    return this.skillChanges(skill, maxValue, currentValue, effect)[0];
  }

  skillChanges(skill, maxValue, currentValue, effect) {
    if ((effect == null))
    {
      throw new IllegalArgumentException("Applied effect is null");
    }
    when(this.client.getRealSkillLevel(skill)).thenReturn(maxValue);
    when(this.client.getBoostedSkillLevel(skill)).thenReturn(currentValue);
    let statsChanges = effect.calculate(this.client);
    for (const statChange of statsChanges.getStatChanges())
    {
      if ((!__eq(statChange.getStat().getName(), skill.getName())))
      {
        continue;
      }
      return [statChange.getRelative(), statChange.getTheoretical(), statChange.getAbsolute()];
    }
    return [0, 0, currentValue];
  }

  rockCakeChange(currentHitpoints, effect) {
    if ((effect == null))
    {
      throw new IllegalArgumentException("Applied effect is null");
    }
    when(this.client.getBoostedSkillLevel(Skill.HITPOINTS)).thenReturn(currentHitpoints);
    let statsChanges = effect.calculate(this.client).getStatChanges();
    let hitpointsChanges = new ArrayList(statsChanges.length);
    for (const statChange of statsChanges)
    {
      if ((statChange.getStat() != Stats.HITPOINTS))
      {
        throw new RuntimeException(("Rock cake yielded non-Hitpoints stat change: " + statChange));
      }
      hitpointsChanges.add(statChange.getRelative());
    }
    return hitpointsChanges.stream().mapToInt((x) => x).toArray();
  }

  hitpointsChange(currentHitpoints, effect) {
    if ((effect == null))
    {
      throw new IllegalArgumentException("Applied effect is null");
    }
    when(this.client.getBoostedSkillLevel(Skill.HITPOINTS)).thenReturn(currentHitpoints);
    let statsChanges = effect.calculate(this.client);
    for (const statChange of statsChanges.getStatChanges())
    {
      if ((statChange.getStat() != Stats.HITPOINTS))
      {
        continue;
      }
      return statChange.getRelative();
    }
    return 0;
  }

}

