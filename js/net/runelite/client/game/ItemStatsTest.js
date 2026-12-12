import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { ItemEquipmentStats } from './ItemEquipmentStats.js';
import { ItemStats } from './ItemStats.js';
import { EquipmentInventorySlot } from '../../api/EquipmentInventorySlot.js';

export class ItemStatsTest {
  static __f_WEAPON_done = false;
  static get WEAPON() {
    if (!ItemStatsTest.__f_WEAPON_done) { ItemStatsTest.__f_WEAPON_done = true; ItemStatsTest.__f_WEAPON = new ItemStats(true, 0, 0, ItemEquipmentStats.builder().slot(EquipmentInventorySlot.WEAPON.getSlotIdx()).build()); }
    return ItemStatsTest.__f_WEAPON;
  }
  static set WEAPON(v) { ItemStatsTest.__f_WEAPON = v; ItemStatsTest.__f_WEAPON_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatsTest.__clinitDone) return;
    ItemStatsTest.__clinitDone = true;
  }

  testMigratedApiDoesNotThrow() {
    new ItemStats(true, 0, 0, null).toHttpApiFormat();
    ItemStatsTest.WEAPON.toHttpApiFormat();
  }

}

