import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemChargeConfig } from './ItemChargeConfig.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Mockito } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemChargePlugin } from './ItemChargePlugin.js';

export class ItemChargePluginTest {
  static __f_CHECK_done = false;
  static get CHECK() {
    if (!ItemChargePluginTest.__f_CHECK_done) { ItemChargePluginTest.__f_CHECK_done = true; ItemChargePluginTest.__f_CHECK = "Your dodgy necklace has 10 charges left."; }
    return ItemChargePluginTest.__f_CHECK;
  }
  static set CHECK(v) { ItemChargePluginTest.__f_CHECK = v; ItemChargePluginTest.__f_CHECK_done = true; }
  static __f_PROTECT_done = false;
  static get PROTECT() {
    if (!ItemChargePluginTest.__f_PROTECT_done) { ItemChargePluginTest.__f_PROTECT_done = true; ItemChargePluginTest.__f_PROTECT = "Your dodgy necklace protects you. It has 9 charges left."; }
    return ItemChargePluginTest.__f_PROTECT;
  }
  static set PROTECT(v) { ItemChargePluginTest.__f_PROTECT = v; ItemChargePluginTest.__f_PROTECT_done = true; }
  static __f_PROTECT_1_done = false;
  static get PROTECT_1() {
    if (!ItemChargePluginTest.__f_PROTECT_1_done) { ItemChargePluginTest.__f_PROTECT_1_done = true; ItemChargePluginTest.__f_PROTECT_1 = "Your dodgy necklace protects you. <col=ff0000>It has 1 charge left.</col>"; }
    return ItemChargePluginTest.__f_PROTECT_1;
  }
  static set PROTECT_1(v) { ItemChargePluginTest.__f_PROTECT_1 = v; ItemChargePluginTest.__f_PROTECT_1_done = true; }
  static __f_BREAK_done = false;
  static get BREAK() {
    if (!ItemChargePluginTest.__f_BREAK_done) { ItemChargePluginTest.__f_BREAK_done = true; ItemChargePluginTest.__f_BREAK = "Your dodgy necklace protects you. <col=ff0000>It then crumbles to dust.</col>"; }
    return ItemChargePluginTest.__f_BREAK;
  }
  static set BREAK(v) { ItemChargePluginTest.__f_BREAK = v; ItemChargePluginTest.__f_BREAK_done = true; }
  static __f_CHECK_RING_OF_FORGING_FULL_done = false;
  static get CHECK_RING_OF_FORGING_FULL() {
    if (!ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL_done) { ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL_done = true; ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL = "You can smelt 140 more pieces of iron ore before a ring melts."; }
    return ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL;
  }
  static set CHECK_RING_OF_FORGING_FULL(v) { ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL = v; ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_FULL_done = true; }
  static __f_CHECK_RING_OF_FORGING_ONE_done = false;
  static get CHECK_RING_OF_FORGING_ONE() {
    if (!ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE_done) { ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE_done = true; ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE = "You can smelt one more piece of iron ore before a ring melts."; }
    return ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE;
  }
  static set CHECK_RING_OF_FORGING_ONE(v) { ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE = v; ItemChargePluginTest.__f_CHECK_RING_OF_FORGING_ONE_done = true; }
  static __f_USED_RING_OF_FORGING_done = false;
  static get USED_RING_OF_FORGING() {
    if (!ItemChargePluginTest.__f_USED_RING_OF_FORGING_done) { ItemChargePluginTest.__f_USED_RING_OF_FORGING_done = true; ItemChargePluginTest.__f_USED_RING_OF_FORGING = "You retrieve a bar of iron."; }
    return ItemChargePluginTest.__f_USED_RING_OF_FORGING;
  }
  static set USED_RING_OF_FORGING(v) { ItemChargePluginTest.__f_USED_RING_OF_FORGING = v; ItemChargePluginTest.__f_USED_RING_OF_FORGING_done = true; }
  static __f_BREAK_RING_OF_FORGING_done = false;
  static get BREAK_RING_OF_FORGING() {
    if (!ItemChargePluginTest.__f_BREAK_RING_OF_FORGING_done) { ItemChargePluginTest.__f_BREAK_RING_OF_FORGING_done = true; ItemChargePluginTest.__f_BREAK_RING_OF_FORGING = "<col=7f007f>Your Ring of Forging has melted.</col>"; }
    return ItemChargePluginTest.__f_BREAK_RING_OF_FORGING;
  }
  static set BREAK_RING_OF_FORGING(v) { ItemChargePluginTest.__f_BREAK_RING_OF_FORGING = v; ItemChargePluginTest.__f_BREAK_RING_OF_FORGING_done = true; }
  static __f_USED_RING_OF_FORGING_VARROCK_PLATEBODY_done = false;
  static get USED_RING_OF_FORGING_VARROCK_PLATEBODY() {
    if (!ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY_done) { ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY_done = true; ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY = "The Varrock platebody enabled you to smelt your next ore simultaneously."; }
    return ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY;
  }
  static set USED_RING_OF_FORGING_VARROCK_PLATEBODY(v) { ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY = v; ItemChargePluginTest.__f_USED_RING_OF_FORGING_VARROCK_PLATEBODY_done = true; }
  static __f_CHECK_AMULET_OF_CHEMISTRY_done = false;
  static get CHECK_AMULET_OF_CHEMISTRY() {
    if (!ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_done) { ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_done = true; ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY = "Your amulet of chemistry has 5 charges left."; }
    return ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY;
  }
  static set CHECK_AMULET_OF_CHEMISTRY(v) { ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY = v; ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_done = true; }
  static __f_CHECK_AMULET_OF_CHEMISTRY_1_done = false;
  static get CHECK_AMULET_OF_CHEMISTRY_1() {
    if (!ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1_done) { ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1_done = true; ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1 = "Your amulet of chemistry has 1 charge left."; }
    return ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1;
  }
  static set CHECK_AMULET_OF_CHEMISTRY_1(v) { ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1 = v; ItemChargePluginTest.__f_CHECK_AMULET_OF_CHEMISTRY_1_done = true; }
  static __f_USED_AMULET_OF_CHEMISTRY_done = false;
  static get USED_AMULET_OF_CHEMISTRY() {
    if (!ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_done) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_done = true; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY = "Your amulet of chemistry helps you create a 4-dose potion. It has 4 charges left."; }
    return ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY;
  }
  static set USED_AMULET_OF_CHEMISTRY(v) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY = v; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_done = true; }
  static __f_USED_AMULET_OF_CHEMISTRY_3_DOSES_done = false;
  static get USED_AMULET_OF_CHEMISTRY_3_DOSES() {
    if (!ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES_done) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES_done = true; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES = "Your amulet of chemistry helps you create a 3-dose potion. It has 2 charges left."; }
    return ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES;
  }
  static set USED_AMULET_OF_CHEMISTRY_3_DOSES(v) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES = v; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_3_DOSES_done = true; }
  static __f_USED_AMULET_OF_CHEMISTRY_2_DOSES_done = false;
  static get USED_AMULET_OF_CHEMISTRY_2_DOSES() {
    if (!ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES_done) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES_done = true; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES = "Your amulet of chemistry helps you create a 2-dose potion. It has one charge left."; }
    return ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES;
  }
  static set USED_AMULET_OF_CHEMISTRY_2_DOSES(v) { ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES = v; ItemChargePluginTest.__f_USED_AMULET_OF_CHEMISTRY_2_DOSES_done = true; }
  static __f_BREAK_AMULET_OF_CHEMISTRY_done = false;
  static get BREAK_AMULET_OF_CHEMISTRY() {
    if (!ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_done) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_done = true; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY = "Your amulet of chemistry helps you create a 4-dose potion. It then crumbles to dust."; }
    return ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY;
  }
  static set BREAK_AMULET_OF_CHEMISTRY(v) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY = v; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_done = true; }
  static __f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES_done = false;
  static get BREAK_AMULET_OF_CHEMISTRY_3_DOSES() {
    if (!ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES_done) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES_done = true; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES = "Your amulet of chemistry helps you create a 3-dose potion. It then crumbles to dust."; }
    return ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES;
  }
  static set BREAK_AMULET_OF_CHEMISTRY_3_DOSES(v) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES = v; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_3_DOSES_done = true; }
  static __f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES_done = false;
  static get BREAK_AMULET_OF_CHEMISTRY_2_DOSES() {
    if (!ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES_done) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES_done = true; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES = "Your amulet of chemistry helps you create a 2-dose potion. It then crumbles to dust."; }
    return ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES;
  }
  static set BREAK_AMULET_OF_CHEMISTRY_2_DOSES(v) { ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES = v; ItemChargePluginTest.__f_BREAK_AMULET_OF_CHEMISTRY_2_DOSES_done = true; }
  static __f_CHRONICLE_CHECK_CHARGES_FULL_done = false;
  static get CHRONICLE_CHECK_CHARGES_FULL() {
    if (!ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL_done) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL_done = true; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL = "Your book has 1000 charges left."; }
    return ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL;
  }
  static set CHRONICLE_CHECK_CHARGES_FULL(v) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL = v; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_FULL_done = true; }
  static __f_CHRONICLE_CHECK_CHARGES_ONE_done = false;
  static get CHRONICLE_CHECK_CHARGES_ONE() {
    if (!ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE_done) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE_done = true; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE = "You have one charge left in your book."; }
    return ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE;
  }
  static set CHRONICLE_CHECK_CHARGES_ONE(v) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE = v; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_ONE_done = true; }
  static __f_CHRONICLE_CHECK_CHARGES_EMPTY_done = false;
  static get CHRONICLE_CHECK_CHARGES_EMPTY() {
    if (!ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY_done) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY_done = true; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY = "Your book has run out of charges."; }
    return ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY;
  }
  static set CHRONICLE_CHECK_CHARGES_EMPTY(v) { ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY = v; ItemChargePluginTest.__f_CHRONICLE_CHECK_CHARGES_EMPTY_done = true; }
  static __f_CHRONICLE_TELEPORT_done = false;
  static get CHRONICLE_TELEPORT() {
    if (!ItemChargePluginTest.__f_CHRONICLE_TELEPORT_done) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_done = true; ItemChargePluginTest.__f_CHRONICLE_TELEPORT = "<col=ef1020>Your book has 999 charges left.</col>"; }
    return ItemChargePluginTest.__f_CHRONICLE_TELEPORT;
  }
  static set CHRONICLE_TELEPORT(v) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT = v; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_done = true; }
  static __f_CHRONICLE_TELEPORT_ONE_done = false;
  static get CHRONICLE_TELEPORT_ONE() {
    if (!ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE_done) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE_done = true; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE = "<col=ef1020>You have one charge left in your book.</col>"; }
    return ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE;
  }
  static set CHRONICLE_TELEPORT_ONE(v) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE = v; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_ONE_done = true; }
  static __f_CHRONICLE_TELEPORT_EMPTY_done = false;
  static get CHRONICLE_TELEPORT_EMPTY() {
    if (!ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY_done) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY_done = true; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY = "<col=ef1020>Your book has run out of charges.</col>"; }
    return ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY;
  }
  static set CHRONICLE_TELEPORT_EMPTY(v) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY = v; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_EMPTY_done = true; }
  static __f_CHRONICLE_TELEPORT_FAIL_done = false;
  static get CHRONICLE_TELEPORT_FAIL() {
    if (!ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL_done) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL_done = true; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL = "Your book does not have any charges. Purchase some Teleport Cards from Diango."; }
    return ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL;
  }
  static set CHRONICLE_TELEPORT_FAIL(v) { ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL = v; ItemChargePluginTest.__f_CHRONICLE_TELEPORT_FAIL_done = true; }
  static __f_CHRONICLE_ADD_SINGLE_CHARGE_done = false;
  static get CHRONICLE_ADD_SINGLE_CHARGE() {
    if (!ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_done) { ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_done = true; ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE = "You add a single charge to your book. It now has one charge."; }
    return ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE;
  }
  static set CHRONICLE_ADD_SINGLE_CHARGE(v) { ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE = v; ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_done = true; }
  static __f_CHRONICLE_ADD_SINGLE_CHARGE_FULL_done = false;
  static get CHRONICLE_ADD_SINGLE_CHARGE_FULL() {
    if (!ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL_done) { ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL_done = true; ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL = "You add a single charge to your book. It now has 1000 charges."; }
    return ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL;
  }
  static set CHRONICLE_ADD_SINGLE_CHARGE_FULL(v) { ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL = v; ItemChargePluginTest.__f_CHRONICLE_ADD_SINGLE_CHARGE_FULL_done = true; }
  static __f_CHRONICLE_ADD_MULTIPLE_CHARGES_done = false;
  static get CHRONICLE_ADD_MULTIPLE_CHARGES() {
    if (!ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES_done) { ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES_done = true; ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES = "You add 5 charges to your book. It now has 5 charges."; }
    return ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES;
  }
  static set CHRONICLE_ADD_MULTIPLE_CHARGES(v) { ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES = v; ItemChargePluginTest.__f_CHRONICLE_ADD_MULTIPLE_CHARGES_done = true; }
  static __f_CHRONICLE_ADD_FULL_done = false;
  static get CHRONICLE_ADD_FULL() {
    if (!ItemChargePluginTest.__f_CHRONICLE_ADD_FULL_done) { ItemChargePluginTest.__f_CHRONICLE_ADD_FULL_done = true; ItemChargePluginTest.__f_CHRONICLE_ADD_FULL = "Your book is fully charged! It has 1,000 charges already."; }
    return ItemChargePluginTest.__f_CHRONICLE_ADD_FULL;
  }
  static set CHRONICLE_ADD_FULL(v) { ItemChargePluginTest.__f_CHRONICLE_ADD_FULL = v; ItemChargePluginTest.__f_CHRONICLE_ADD_FULL_done = true; }
  static __f_CHECK_BRACELET_OF_SLAUGHTER_done = false;
  static get CHECK_BRACELET_OF_SLAUGHTER() {
    if (!ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_done) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_done = true; ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER = "Your bracelet of slaughter has 25 charges left."; }
    return ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER;
  }
  static set CHECK_BRACELET_OF_SLAUGHTER(v) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER = v; ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_done = true; }
  static __f_CHECK_BRACELET_OF_SLAUGHTER_1_done = false;
  static get CHECK_BRACELET_OF_SLAUGHTER_1() {
    if (!ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1_done) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1_done = true; ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1 = "Your bracelet of slaughter has 1 charge left."; }
    return ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1;
  }
  static set CHECK_BRACELET_OF_SLAUGHTER_1(v) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1 = v; ItemChargePluginTest.__f_CHECK_BRACELET_OF_SLAUGHTER_1_done = true; }
  static __f_ACTIVATE_BRACELET_OF_SLAUGHTER_done = false;
  static get ACTIVATE_BRACELET_OF_SLAUGHTER() {
    if (!ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER_done) { ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER_done = true; ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER = "Your bracelet of slaughter prevents your slayer count from decreasing. It has 16 charges left."; }
    return ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER;
  }
  static set ACTIVATE_BRACELET_OF_SLAUGHTER(v) { ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER = v; ItemChargePluginTest.__f_ACTIVATE_BRACELET_OF_SLAUGHTER_done = true; }
  static __f_BREAK_BRACELET_OF_SLAUGHTER_done = false;
  static get BREAK_BRACELET_OF_SLAUGHTER() {
    if (!ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER_done) { ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER_done = true; ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER = "Your bracelet of slaughter prevents your slayer count from decreasing. <col=ff0000>It then crumbles to dust.</col>"; }
    return ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER;
  }
  static set BREAK_BRACELET_OF_SLAUGHTER(v) { ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER = v; ItemChargePluginTest.__f_BREAK_BRACELET_OF_SLAUGHTER_done = true; }
  static __f_REGENERATE_BRACELET_OF_SLAUGHTER_done = false;
  static get REGENERATE_BRACELET_OF_SLAUGHTER() {
    if (!ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER_done) { ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER_done = true; ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER = "Your bracelet of slaughter prevents your slayer count from decreasing. <col=047f06>It then regenerates itself to full charge!</col>"; }
    return ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER;
  }
  static set REGENERATE_BRACELET_OF_SLAUGHTER(v) { ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER = v; ItemChargePluginTest.__f_REGENERATE_BRACELET_OF_SLAUGHTER_done = true; }
  static __f_CHECK_EXPEDITIOUS_BRACELET_done = false;
  static get CHECK_EXPEDITIOUS_BRACELET() {
    if (!ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_done) { ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_done = true; ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET = "Your expeditious bracelet has 6 charges left."; }
    return ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET;
  }
  static set CHECK_EXPEDITIOUS_BRACELET(v) { ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET = v; ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_done = true; }
  static __f_CHECK_EXPEDITIOUS_BRACELET_1_done = false;
  static get CHECK_EXPEDITIOUS_BRACELET_1() {
    if (!ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1_done) { ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1_done = true; ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1 = "Your expeditious bracelet has 1 charge left."; }
    return ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1;
  }
  static set CHECK_EXPEDITIOUS_BRACELET_1(v) { ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1 = v; ItemChargePluginTest.__f_CHECK_EXPEDITIOUS_BRACELET_1_done = true; }
  static __f_ACTIVATE_EXPEDITIOUS_BRACELET_done = false;
  static get ACTIVATE_EXPEDITIOUS_BRACELET() {
    if (!ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET_done) { ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET_done = true; ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET = "Your expeditious bracelet helps you progress your slayer task faster. It has 11 charges left."; }
    return ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET;
  }
  static set ACTIVATE_EXPEDITIOUS_BRACELET(v) { ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET = v; ItemChargePluginTest.__f_ACTIVATE_EXPEDITIOUS_BRACELET_done = true; }
  static __f_BREAK_EXPEDITIOUS_BRACELET_done = false;
  static get BREAK_EXPEDITIOUS_BRACELET() {
    if (!ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET_done) { ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET_done = true; ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET = "Your expeditious bracelet helps you progress your slayer task faster. <col=ff0000>It then crumbles to dust.</col>"; }
    return ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET;
  }
  static set BREAK_EXPEDITIOUS_BRACELET(v) { ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET = v; ItemChargePluginTest.__f_BREAK_EXPEDITIOUS_BRACELET_done = true; }
  static __f_ACTIVATE_BLOOD_ESSENCE_done = false;
  static get ACTIVATE_BLOOD_ESSENCE() {
    if (!ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE_done) { ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE_done = true; ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE = "You activate the blood essence."; }
    return ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE;
  }
  static set ACTIVATE_BLOOD_ESSENCE(v) { ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE = v; ItemChargePluginTest.__f_ACTIVATE_BLOOD_ESSENCE_done = true; }
  static __f_EXTRACT_BLOOD_ESSENCE_done = false;
  static get EXTRACT_BLOOD_ESSENCE() {
    if (!ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE_done) { ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE_done = true; ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE = "You manage to extract power from the Blood Essence and craft 67 extra runes."; }
    return ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE;
  }
  static set EXTRACT_BLOOD_ESSENCE(v) { ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE = v; ItemChargePluginTest.__f_EXTRACT_BLOOD_ESSENCE_done = true; }
  static __f_CHECK_BLOOD_ESSENCE_done = false;
  static get CHECK_BLOOD_ESSENCE() {
    if (!ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE_done) { ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE_done = true; ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE = "Your blood essence has 56 charges remaining"; }
    return ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE;
  }
  static set CHECK_BLOOD_ESSENCE(v) { ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE = v; ItemChargePluginTest.__f_CHECK_BLOOD_ESSENCE_done = true; }
  static __f_CHECK_BRACELET_OF_CLAY_done = false;
  static get CHECK_BRACELET_OF_CLAY() {
    if (!ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY_done) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY_done = true; ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY = "You can mine 13 more pieces of soft clay before your bracelet crumbles to dust."; }
    return ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY;
  }
  static set CHECK_BRACELET_OF_CLAY(v) { ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY = v; ItemChargePluginTest.__f_CHECK_BRACELET_OF_CLAY_done = true; }
  static __f_USED_BRACELET_OF_CLAY_done = false;
  static get USED_BRACELET_OF_CLAY() {
    if (!ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_done) { ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_done = true; ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY = "You manage to mine some clay."; }
    return ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY;
  }
  static set USED_BRACELET_OF_CLAY(v) { ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY = v; ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_done = true; }
  static __f_USED_BRACELET_OF_CLAY_TRAHAEARN_done = false;
  static get USED_BRACELET_OF_CLAY_TRAHAEARN() {
    if (!ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN_done) { ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN_done = true; ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN = "You manage to mine some soft clay."; }
    return ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN;
  }
  static set USED_BRACELET_OF_CLAY_TRAHAEARN(v) { ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN = v; ItemChargePluginTest.__f_USED_BRACELET_OF_CLAY_TRAHAEARN_done = true; }
  static __f_BREAK_BRACELET_OF_CLAY_done = false;
  static get BREAK_BRACELET_OF_CLAY() {
    if (!ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY_done) { ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY_done = true; ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY = "Your bracelet of clay crumbles to dust."; }
    return ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY;
  }
  static set BREAK_BRACELET_OF_CLAY(v) { ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY = v; ItemChargePluginTest.__f_BREAK_BRACELET_OF_CLAY_done = true; }
  client;
  overlayManager;
  notifier;
  infoBoxManager;
  config;
  configManager;
  itemManager;
  itemChargePlugin;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Mock","Bind"] },
    overlayManager: { type: "OverlayManager", anns: ["Mock","Bind"], ctor: () => OverlayManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    config: { type: "ItemChargeConfig", anns: ["Mock","Bind"] },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    itemChargePlugin: { type: "ItemChargePlugin", anns: ["Inject"], ctor: () => ItemChargePlugin },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargePluginTest.__clinitDone) return;
    ItemChargePluginTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testDodgyCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_DODGY_NECKLACE, 10);
  }

  testDodgyProtect() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.PROTECT, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_DODGY_NECKLACE, 9);
  }

  testDodgyProtect1() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.PROTECT_1, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_DODGY_NECKLACE, 1);
  }

  testDodgyBreak() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_DODGY_NECKLACE, 10);
  }

  testRofOne() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_RING_OF_FORGING_ONE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 1);
  }

  testRofTwo() {
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, (Integer).class)).thenReturn(140);
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.RING_OF_FORGING)).thenReturn(true);
    when(equipmentItemContainer.getItems()).thenReturn(new Array(0));
    let chatMessageEffect = new ChatMessage(null, ChatMessageType.SPAM, "", ItemChargePluginTest.USED_RING_OF_FORGING_VARROCK_PLATEBODY, "", 0);
    let chatMessageUse = new ChatMessage(null, ChatMessageType.SPAM, "", ItemChargePluginTest.USED_RING_OF_FORGING, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessageEffect);
    this.itemChargePlugin.onChatMessage(chatMessageUse);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 138);
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, (Integer).class)).thenReturn(138);
    this.itemChargePlugin.onChatMessage(chatMessageUse);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 137);
  }

  testRofFull() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_RING_OF_FORGING_FULL, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 140);
  }

  testRof() {
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, (Integer).class)).thenReturn(90);
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.RING_OF_FORGING)).thenReturn(true);
    when(equipmentItemContainer.getItems()).thenReturn(new Array(0));
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_RING_OF_FORGING, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 89);
  }

  testRofBreak() {
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.RING_OF_FORGING)).thenReturn(true);
    when(equipmentItemContainer.getItems()).thenReturn(new Array(0));
    let breakMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_RING_OF_FORGING, "", 0);
    this.itemChargePlugin.onChatMessage(breakMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 141);
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, (Integer).class)).thenReturn(141);
    let useMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_RING_OF_FORGING, "", 0);
    this.itemChargePlugin.onChatMessage(useMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_RING_OF_FORGING, 140);
  }

  testChemistryCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_AMULET_OF_CHEMISTRY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 5);
  }

  testChemistry1() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_AMULET_OF_CHEMISTRY_1, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 1);
  }

  testChemistryUsed4() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_AMULET_OF_CHEMISTRY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 4);
  }

  testChemistryUsed3() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_AMULET_OF_CHEMISTRY_3_DOSES, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 2);
  }

  testChemistryUsed2() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_AMULET_OF_CHEMISTRY_2_DOSES, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 1);
  }

  testChemistryBreak() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_AMULET_OF_CHEMISTRY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 5);
  }

  testChemistryBreak3() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_AMULET_OF_CHEMISTRY_3_DOSES, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
  }

  testChemistryBreak2() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_AMULET_OF_CHEMISTRY_2_DOSES, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, 5);
  }

  testChronicleCheckFull() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_CHECK_CHARGES_FULL, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1000);
  }

  testChronicleChargeOne() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_CHECK_CHARGES_ONE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1);
  }

  testChronicleChargeEmpty() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_CHECK_CHARGES_EMPTY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 0);
  }

  testChronicleTeleport() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_TELEPORT, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 999);
  }

  testChronicleTeleportOne() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_TELEPORT_ONE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1);
  }

  testChronicleTeleportEmpty() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_TELEPORT_EMPTY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 0);
  }

  testChronicleTeleportFail() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_TELEPORT_FAIL, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 0);
  }

  testChronicleAddSingleCharge() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_ADD_SINGLE_CHARGE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1);
  }

  testChronicleAddSingleChargeFull() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_ADD_SINGLE_CHARGE_FULL, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1000);
  }

  testChronicleAddMultipleCharges() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_ADD_MULTIPLE_CHARGES, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 5);
  }

  testChronicleAddFull() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHRONICLE_ADD_FULL, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_CHRONICLE, 1000);
  }

  testSlaughterCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_BRACELET_OF_SLAUGHTER, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, 25);
  }

  testSlaughterCheck1() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_BRACELET_OF_SLAUGHTER_1, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, 1);
  }

  testSlaughterActivate() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", ItemChargePluginTest.ACTIVATE_BRACELET_OF_SLAUGHTER, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, 16);
  }

  testSlaughterBreak() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_BRACELET_OF_SLAUGHTER, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, 30);
  }

  testSlaughterRegenerate() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.REGENERATE_BRACELET_OF_SLAUGHTER, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, 30);
  }

  testExpeditiousCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_EXPEDITIOUS_BRACELET, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_EXPEDITIOUS_BRACELET, 6);
  }

  testExpeditiousCheck1() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_EXPEDITIOUS_BRACELET_1, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_EXPEDITIOUS_BRACELET, 1);
  }

  testExpeditiousActivate() {
    let chatMessage = new ChatMessage(null, ChatMessageType.SPAM, "", ItemChargePluginTest.ACTIVATE_EXPEDITIOUS_BRACELET, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_EXPEDITIOUS_BRACELET, 11);
  }

  testExpeditiousBreak() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_EXPEDITIOUS_BRACELET, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_EXPEDITIOUS_BRACELET, 30);
  }

  testBloodEssenceActivate() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.ACTIVATE_BLOOD_ESSENCE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BLOOD_ESSENCE, 1000);
  }

  testBloodEssenceExtract() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.EXTRACT_BLOOD_ESSENCE, "", 0);
    when(this.configManager.getConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BLOOD_ESSENCE, (Integer).class)).thenReturn(1000);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BLOOD_ESSENCE, 933);
  }

  testBloodEssenceCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_BLOOD_ESSENCE, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BLOOD_ESSENCE, 56);
  }

  testBraceletOfClayCheck() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.CHECK_BRACELET_OF_CLAY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, 13);
  }

  testBraceletOfClayUsed() {
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, (Integer).class)).thenReturn(25);
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.JEWL_BRACELET_OF_CLAY)).thenReturn(true);
    when(equipmentItemContainer.getItems()).thenReturn(new Array(0));
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_BRACELET_OF_CLAY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, 24);
  }

  testBraceletOfClayBreak() {
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.BREAK_BRACELET_OF_CLAY, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, 28);
  }

  testBraceletOfClayUseTrahaearn() {
    when(this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, (Integer).class)).thenReturn(13);
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.JEWL_BRACELET_OF_CLAY)).thenReturn(true);
    when(equipmentItemContainer.getItems()).thenReturn(new Array(0));
    let inventoryItemContainer = mock((ItemContainer).class);
    when(inventoryItemContainer.count()).thenReturn(26);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(inventoryItemContainer);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_BRACELET_OF_CLAY_TRAHAEARN, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager).setRSProfileConfiguration(ItemChargeConfig.GROUP, ItemChargeConfig.KEY_BRACELET_OF_CLAY, 12);
  }

  testBraceletOfClayUseTrahaearn1FreeInvSlot() {
    let equipmentItemContainer = mock((ItemContainer).class);
    when(this.client.getItemContainer(InventoryID.WORN)).thenReturn(equipmentItemContainer);
    when(equipmentItemContainer.contains(ItemID.JEWL_BRACELET_OF_CLAY)).thenReturn(true);
    let inventoryItemContainer = mock((ItemContainer).class);
    when(inventoryItemContainer.count()).thenReturn(27);
    when(this.client.getItemContainer(InventoryID.INV)).thenReturn(inventoryItemContainer);
    let chatMessage = new ChatMessage(null, ChatMessageType.GAMEMESSAGE, "", ItemChargePluginTest.USED_BRACELET_OF_CLAY_TRAHAEARN, "", 0);
    this.itemChargePlugin.onChatMessage(chatMessage);
    verify(this.configManager, Mockito.times(0)).setRSProfileConfiguration(Mockito.anyString(), Mockito.anyString(), Mockito.anyInt());
  }

}

