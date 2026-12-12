import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { Stream } from '../../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../api/Item.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { heal } from '../Builders.js';
import { perc } from '../Builders.js';
import { Effect } from '../Effect.js';
import { StatChange } from '../StatChange.js';
import { StatsChanges } from '../StatsChanges.js';
import { HITPOINTS } from '../stats/Stats.js';
import { RUN_ENERGY } from '../stats/Stats.js';

export class CastleWarsBandage {
  static __f_BRACELETS_done = false;
  static get BRACELETS() {
    if (!CastleWarsBandage.__f_BRACELETS_done) { CastleWarsBandage.__f_BRACELETS_done = true; CastleWarsBandage.__f_BRACELETS = ImmutableSet.of_(ItemID.JEWL_CASTLEWARS_BRACELET, ItemID.JEWL_CASTLEWARS_BRACELET2, ItemID.JEWL_CASTLEWARS_BRACELET3); }
    return CastleWarsBandage.__f_BRACELETS;
  }
  static set BRACELETS(v) { CastleWarsBandage.__f_BRACELETS = v; CastleWarsBandage.__f_BRACELETS_done = true; }
  static __f_BASE_HP_PERC_done = false;
  static get BASE_HP_PERC() {
    if (!CastleWarsBandage.__f_BASE_HP_PERC_done) { CastleWarsBandage.__f_BASE_HP_PERC_done = true; CastleWarsBandage.__f_BASE_HP_PERC = 0.1; }
    return CastleWarsBandage.__f_BASE_HP_PERC;
  }
  static set BASE_HP_PERC(v) { CastleWarsBandage.__f_BASE_HP_PERC = v; CastleWarsBandage.__f_BASE_HP_PERC_done = true; }
  static __f_BRACELET_HP_PERC_done = false;
  static get BRACELET_HP_PERC() {
    if (!CastleWarsBandage.__f_BRACELET_HP_PERC_done) { CastleWarsBandage.__f_BRACELET_HP_PERC_done = true; CastleWarsBandage.__f_BRACELET_HP_PERC = 0.15; }
    return CastleWarsBandage.__f_BRACELET_HP_PERC;
  }
  static set BRACELET_HP_PERC(v) { CastleWarsBandage.__f_BRACELET_HP_PERC = v; CastleWarsBandage.__f_BRACELET_HP_PERC_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (CastleWarsBandage.__clinitDone) return;
    CastleWarsBandage.__clinitDone = true;
  }

  calculate(client) {
    let equipmentContainer = client.getItemContainer(InventoryID.WORN);
    let percH = (this.hasBracelet(equipmentContainer) ? CastleWarsBandage.BRACELET_HP_PERC : CastleWarsBandage.BASE_HP_PERC);
    let hitPoints = heal(HITPOINTS, perc(percH, 0)).effect(client);
    let runEnergy = heal(RUN_ENERGY, 30).effect(client);
    let changes = new StatsChanges(2);
    changes.setStatChanges([hitPoints, runEnergy]);
    changes.setPositivity(Stream.of_(changes.getStatChanges()).map(__mref(StatChange, "getPositivity")).max(Comparator.naturalOrder()).get_());
    return changes;
  }

  hasBracelet(equipmentContainer) {
    if ((equipmentContainer == null))
    {
      return false;
    }
    let gloves = equipmentContainer.getItem(EquipmentInventorySlot.GLOVES.getSlotIdx());
    if ((gloves != null))
    {
      return CastleWarsBandage.BRACELETS.contains(gloves.getId());
    }
    return false;
  }

}

