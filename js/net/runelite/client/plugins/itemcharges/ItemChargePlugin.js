import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemChargeConfig } from './ItemChargeConfig.js';
import { ItemChargeInfobox } from './ItemChargeInfobox.js';
import { ItemWithCharge } from './ItemWithCharge.js';
import { ItemWithConfig } from './ItemWithConfig.js';
import { Ints } from '../../../../../../tools/runtime/com/google/common/primitives/Ints.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { EnumMap } from '../../../../../../tools/runtime/java/util/EnumMap.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { EquipmentInventorySlot } from '../../../api/EquipmentInventorySlot.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemChargeOverlay } from './ItemChargeOverlay.js';
import { ItemChargeType } from './ItemChargeType.js';

export class ItemChargePlugin extends Plugin {
  static __f_DODGY_CHECK_PATTERN_done = false;
  static get DODGY_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_DODGY_CHECK_PATTERN_done) { ItemChargePlugin.__f_DODGY_CHECK_PATTERN_done = true; ItemChargePlugin.__f_DODGY_CHECK_PATTERN = Pattern.compile("Your dodgy necklace has (\\d+) charges? left\\."); }
    return ItemChargePlugin.__f_DODGY_CHECK_PATTERN;
  }
  static set DODGY_CHECK_PATTERN(v) { ItemChargePlugin.__f_DODGY_CHECK_PATTERN = v; ItemChargePlugin.__f_DODGY_CHECK_PATTERN_done = true; }
  static __f_DODGY_PROTECT_PATTERN_done = false;
  static get DODGY_PROTECT_PATTERN() {
    if (!ItemChargePlugin.__f_DODGY_PROTECT_PATTERN_done) { ItemChargePlugin.__f_DODGY_PROTECT_PATTERN_done = true; ItemChargePlugin.__f_DODGY_PROTECT_PATTERN = Pattern.compile("Your dodgy necklace protects you\\..*It has (\\d+) charges? left\\."); }
    return ItemChargePlugin.__f_DODGY_PROTECT_PATTERN;
  }
  static set DODGY_PROTECT_PATTERN(v) { ItemChargePlugin.__f_DODGY_PROTECT_PATTERN = v; ItemChargePlugin.__f_DODGY_PROTECT_PATTERN_done = true; }
  static __f_DODGY_BREAK_PATTERN_done = false;
  static get DODGY_BREAK_PATTERN() {
    if (!ItemChargePlugin.__f_DODGY_BREAK_PATTERN_done) { ItemChargePlugin.__f_DODGY_BREAK_PATTERN_done = true; ItemChargePlugin.__f_DODGY_BREAK_PATTERN = Pattern.compile("Your dodgy necklace protects you\\..*It then crumbles to dust\\."); }
    return ItemChargePlugin.__f_DODGY_BREAK_PATTERN;
  }
  static set DODGY_BREAK_PATTERN(v) { ItemChargePlugin.__f_DODGY_BREAK_PATTERN = v; ItemChargePlugin.__f_DODGY_BREAK_PATTERN_done = true; }
  static __f_RING_OF_RECOIL_BREAK_MESSAGE_done = false;
  static get RING_OF_RECOIL_BREAK_MESSAGE() {
    if (!ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE_done) { ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE_done = true; ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE = "Your Ring of Recoil has shattered."; }
    return ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE;
  }
  static set RING_OF_RECOIL_BREAK_MESSAGE(v) { ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE = v; ItemChargePlugin.__f_RING_OF_RECOIL_BREAK_MESSAGE_done = true; }
  static __f_BINDING_BREAK_TEXT_done = false;
  static get BINDING_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_BINDING_BREAK_TEXT_done) { ItemChargePlugin.__f_BINDING_BREAK_TEXT_done = true; ItemChargePlugin.__f_BINDING_BREAK_TEXT = "Your Binding necklace has disintegrated."; }
    return ItemChargePlugin.__f_BINDING_BREAK_TEXT;
  }
  static set BINDING_BREAK_TEXT(v) { ItemChargePlugin.__f_BINDING_BREAK_TEXT = v; ItemChargePlugin.__f_BINDING_BREAK_TEXT_done = true; }
  static __f_RING_OF_FORGING_CHECK_PATTERN_done = false;
  static get RING_OF_FORGING_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN_done) { ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN_done = true; ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN = Pattern.compile("You can smelt ([0-9]+|one) more pieces? of iron ore before a ring melts\\."); }
    return ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN;
  }
  static set RING_OF_FORGING_CHECK_PATTERN(v) { ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN = v; ItemChargePlugin.__f_RING_OF_FORGING_CHECK_PATTERN_done = true; }
  static __f_RING_OF_FORGING_USED_TEXT_done = false;
  static get RING_OF_FORGING_USED_TEXT() {
    if (!ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT_done) { ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT_done = true; ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT = "You retrieve a bar of iron."; }
    return ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT;
  }
  static set RING_OF_FORGING_USED_TEXT(v) { ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT = v; ItemChargePlugin.__f_RING_OF_FORGING_USED_TEXT_done = true; }
  static __f_RING_OF_FORGING_BREAK_TEXT_done = false;
  static get RING_OF_FORGING_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT_done) { ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT_done = true; ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT = "Your Ring of Forging has melted."; }
    return ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT;
  }
  static set RING_OF_FORGING_BREAK_TEXT(v) { ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT = v; ItemChargePlugin.__f_RING_OF_FORGING_BREAK_TEXT_done = true; }
  static __f_RING_OF_FORGING_VARROCK_PLATEBODY_done = false;
  static get RING_OF_FORGING_VARROCK_PLATEBODY() {
    if (!ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY_done) { ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY_done = true; ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY = "The Varrock platebody enabled you to smelt your next ore simultaneously."; }
    return ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY;
  }
  static set RING_OF_FORGING_VARROCK_PLATEBODY(v) { ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY = v; ItemChargePlugin.__f_RING_OF_FORGING_VARROCK_PLATEBODY_done = true; }
  static __f_AMULET_OF_CHEMISTRY_CHECK_PATTERN_done = false;
  static get AMULET_OF_CHEMISTRY_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN_done) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN_done = true; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN = Pattern.compile("Your amulet of chemistry has (\\d) charges? left\\."); }
    return ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN;
  }
  static set AMULET_OF_CHEMISTRY_CHECK_PATTERN(v) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN = v; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_CHECK_PATTERN_done = true; }
  static __f_AMULET_OF_CHEMISTRY_USED_PATTERN_done = false;
  static get AMULET_OF_CHEMISTRY_USED_PATTERN() {
    if (!ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN_done) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN_done = true; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN = Pattern.compile("Your amulet of chemistry helps you create a \\d-dose potion\\. It has (\\d|one) charges? left\\."); }
    return ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN;
  }
  static set AMULET_OF_CHEMISTRY_USED_PATTERN(v) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN = v; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_USED_PATTERN_done = true; }
  static __f_AMULET_OF_CHEMISTRY_BREAK_PATTERN_done = false;
  static get AMULET_OF_CHEMISTRY_BREAK_PATTERN() {
    if (!ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN_done) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN_done = true; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN = Pattern.compile("Your amulet of chemistry helps you create a \\d-dose potion\\. It then crumbles to dust\\."); }
    return ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN;
  }
  static set AMULET_OF_CHEMISTRY_BREAK_PATTERN(v) { ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN = v; ItemChargePlugin.__f_AMULET_OF_CHEMISTRY_BREAK_PATTERN_done = true; }
  static __f_AMULET_OF_BOUNTY_CHECK_PATTERN_done = false;
  static get AMULET_OF_BOUNTY_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN_done) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN_done = true; ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN = Pattern.compile("Your amulet of bounty has (\\d+) charges? left\\."); }
    return ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN;
  }
  static set AMULET_OF_BOUNTY_CHECK_PATTERN(v) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN = v; ItemChargePlugin.__f_AMULET_OF_BOUNTY_CHECK_PATTERN_done = true; }
  static __f_AMULET_OF_BOUNTY_USED_PATTERN_done = false;
  static get AMULET_OF_BOUNTY_USED_PATTERN() {
    if (!ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN_done) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN_done = true; ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN = Pattern.compile("Your amulet of bounty saves some seeds for you\\. It has (\\d) charges? left\\."); }
    return ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN;
  }
  static set AMULET_OF_BOUNTY_USED_PATTERN(v) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN = v; ItemChargePlugin.__f_AMULET_OF_BOUNTY_USED_PATTERN_done = true; }
  static __f_AMULET_OF_BOUNTY_BREAK_TEXT_done = false;
  static get AMULET_OF_BOUNTY_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT_done) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT_done = true; ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT = "Your amulet of bounty saves some seeds for you. It then crumbles to dust."; }
    return ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT;
  }
  static set AMULET_OF_BOUNTY_BREAK_TEXT(v) { ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT = v; ItemChargePlugin.__f_AMULET_OF_BOUNTY_BREAK_TEXT_done = true; }
  static __f_CHRONICLE_ADD_PATTERN_done = false;
  static get CHRONICLE_ADD_PATTERN() {
    if (!ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN_done) { ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN_done = true; ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN = Pattern.compile("You add (?:\\d+|a single) charges? to your book\\. It now has (\\d+|one) charges?\\."); }
    return ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN;
  }
  static set CHRONICLE_ADD_PATTERN(v) { ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN = v; ItemChargePlugin.__f_CHRONICLE_ADD_PATTERN_done = true; }
  static __f_CHRONICLE_USE_AND_CHECK_PATTERN_done = false;
  static get CHRONICLE_USE_AND_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN_done) { ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN_done = true; ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN = Pattern.compile("Your book has (\\d+) charges left\\."); }
    return ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN;
  }
  static set CHRONICLE_USE_AND_CHECK_PATTERN(v) { ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN = v; ItemChargePlugin.__f_CHRONICLE_USE_AND_CHECK_PATTERN_done = true; }
  static __f_CHRONICLE_FULL_TEXT_done = false;
  static get CHRONICLE_FULL_TEXT() {
    if (!ItemChargePlugin.__f_CHRONICLE_FULL_TEXT_done) { ItemChargePlugin.__f_CHRONICLE_FULL_TEXT_done = true; ItemChargePlugin.__f_CHRONICLE_FULL_TEXT = "Your book is fully charged! It has 1,000 charges already."; }
    return ItemChargePlugin.__f_CHRONICLE_FULL_TEXT;
  }
  static set CHRONICLE_FULL_TEXT(v) { ItemChargePlugin.__f_CHRONICLE_FULL_TEXT = v; ItemChargePlugin.__f_CHRONICLE_FULL_TEXT_done = true; }
  static __f_CHRONICLE_ONE_CHARGE_TEXT_done = false;
  static get CHRONICLE_ONE_CHARGE_TEXT() {
    if (!ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT_done) { ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT_done = true; ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT = "You have one charge left in your book."; }
    return ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT;
  }
  static set CHRONICLE_ONE_CHARGE_TEXT(v) { ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT = v; ItemChargePlugin.__f_CHRONICLE_ONE_CHARGE_TEXT_done = true; }
  static __f_CHRONICLE_EMPTY_TEXT_done = false;
  static get CHRONICLE_EMPTY_TEXT() {
    if (!ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT_done) { ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT_done = true; ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT = "Your book has run out of charges."; }
    return ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT;
  }
  static set CHRONICLE_EMPTY_TEXT(v) { ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT = v; ItemChargePlugin.__f_CHRONICLE_EMPTY_TEXT_done = true; }
  static __f_CHRONICLE_NO_CHARGES_TEXT_done = false;
  static get CHRONICLE_NO_CHARGES_TEXT() {
    if (!ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT_done) { ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT_done = true; ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT = "Your book does not have any charges. Purchase some Teleport Cards from Diango."; }
    return ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT;
  }
  static set CHRONICLE_NO_CHARGES_TEXT(v) { ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT = v; ItemChargePlugin.__f_CHRONICLE_NO_CHARGES_TEXT_done = true; }
  static __f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN_done = false;
  static get BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN() {
    if (!ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN_done) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN_done = true; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN = Pattern.compile("Your bracelet of slaughter prevents your slayer count from decreasing. (?:It has (\\d{1,2}) charges? left\\.|It then crumbles to dust\\.|It then regenerates itself to full charge!)"); }
    return ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN;
  }
  static set BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN(v) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN = v; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN_done = true; }
  static __f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN_done = false;
  static get BRACELET_OF_SLAUGHTER_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN_done) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN_done = true; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN = Pattern.compile("Your bracelet of slaughter has (\\d{1,2}) charges? left\\."); }
    return ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN;
  }
  static set BRACELET_OF_SLAUGHTER_CHECK_PATTERN(v) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN = v; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_CHECK_PATTERN_done = true; }
  static __f_BRACELET_OF_SLAUGHTER_BREAK_TEXT_done = false;
  static get BRACELET_OF_SLAUGHTER_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT_done) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT_done = true; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT = "Your Bracelet of Slaughter has crumbled to dust."; }
    return ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT;
  }
  static set BRACELET_OF_SLAUGHTER_BREAK_TEXT(v) { ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT = v; ItemChargePlugin.__f_BRACELET_OF_SLAUGHTER_BREAK_TEXT_done = true; }
  static __f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN_done = false;
  static get EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN() {
    if (!ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN_done) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN_done = true; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN = Pattern.compile("Your expeditious bracelet helps you progress your slayer (?:task )?faster. (?:It has (\\d{1,2}) charges? left\\.|It then crumbles to dust\\.|It then regenerates itself to full charge!)"); }
    return ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN;
  }
  static set EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN(v) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN = v; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN_done = true; }
  static __f_EXPEDITIOUS_BRACELET_CHECK_PATTERN_done = false;
  static get EXPEDITIOUS_BRACELET_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN_done) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN_done = true; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN = Pattern.compile("Your expeditious bracelet has (\\d{1,2}) charges? left\\."); }
    return ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN;
  }
  static set EXPEDITIOUS_BRACELET_CHECK_PATTERN(v) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN = v; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_CHECK_PATTERN_done = true; }
  static __f_EXPEDITIOUS_BRACELET_BREAK_TEXT_done = false;
  static get EXPEDITIOUS_BRACELET_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT_done) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT_done = true; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT = "Your Expeditious Bracelet has crumbled to dust."; }
    return ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT;
  }
  static set EXPEDITIOUS_BRACELET_BREAK_TEXT(v) { ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT = v; ItemChargePlugin.__f_EXPEDITIOUS_BRACELET_BREAK_TEXT_done = true; }
  static __f_BLOOD_ESSENCE_CHECK_PATTERN_done = false;
  static get BLOOD_ESSENCE_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN_done) { ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN_done = true; ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN = Pattern.compile("Your blood essence has (\\d{1,4}) charges? remaining"); }
    return ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN;
  }
  static set BLOOD_ESSENCE_CHECK_PATTERN(v) { ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN = v; ItemChargePlugin.__f_BLOOD_ESSENCE_CHECK_PATTERN_done = true; }
  static __f_BLOOD_ESSENCE_EXTRACT_PATTERN_done = false;
  static get BLOOD_ESSENCE_EXTRACT_PATTERN() {
    if (!ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN_done) { ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN_done = true; ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN = Pattern.compile("You manage to extract power from the Blood Essence and craft (\\d{1,3}) extra runes?\\."); }
    return ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN;
  }
  static set BLOOD_ESSENCE_EXTRACT_PATTERN(v) { ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN = v; ItemChargePlugin.__f_BLOOD_ESSENCE_EXTRACT_PATTERN_done = true; }
  static __f_BLOOD_ESSENCE_ACTIVATE_TEXT_done = false;
  static get BLOOD_ESSENCE_ACTIVATE_TEXT() {
    if (!ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT_done) { ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT_done = true; ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT = "You activate the blood essence."; }
    return ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT;
  }
  static set BLOOD_ESSENCE_ACTIVATE_TEXT(v) { ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT = v; ItemChargePlugin.__f_BLOOD_ESSENCE_ACTIVATE_TEXT_done = true; }
  static __f_BRACELET_OF_CLAY_USE_TEXT_done = false;
  static get BRACELET_OF_CLAY_USE_TEXT() {
    if (!ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_done) { ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_done = true; ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT = "You manage to mine some clay."; }
    return ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT;
  }
  static set BRACELET_OF_CLAY_USE_TEXT(v) { ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT = v; ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_done = true; }
  static __f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN_done = false;
  static get BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN() {
    if (!ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN_done) { ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN_done = true; ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN = "You manage to mine some soft clay."; }
    return ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN;
  }
  static set BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN(v) { ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN = v; ItemChargePlugin.__f_BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN_done = true; }
  static __f_BRACELET_OF_CLAY_BREAK_TEXT_done = false;
  static get BRACELET_OF_CLAY_BREAK_TEXT() {
    if (!ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT_done) { ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT_done = true; ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT = "Your bracelet of clay crumbles to dust."; }
    return ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT;
  }
  static set BRACELET_OF_CLAY_BREAK_TEXT(v) { ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT = v; ItemChargePlugin.__f_BRACELET_OF_CLAY_BREAK_TEXT_done = true; }
  static __f_BRACELET_OF_CLAY_CHECK_PATTERN_done = false;
  static get BRACELET_OF_CLAY_CHECK_PATTERN() {
    if (!ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN_done) { ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN_done = true; ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN = Pattern.compile("You can mine (\\d{1,2}) more pieces? of soft clay before your bracelet crumbles to dust\\."); }
    return ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN;
  }
  static set BRACELET_OF_CLAY_CHECK_PATTERN(v) { ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN = v; ItemChargePlugin.__f_BRACELET_OF_CLAY_CHECK_PATTERN_done = true; }
  static __f_MAX_DODGY_CHARGES_done = false;
  static get MAX_DODGY_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_DODGY_CHARGES_done) { ItemChargePlugin.__f_MAX_DODGY_CHARGES_done = true; ItemChargePlugin.__f_MAX_DODGY_CHARGES = 10; }
    return ItemChargePlugin.__f_MAX_DODGY_CHARGES;
  }
  static set MAX_DODGY_CHARGES(v) { ItemChargePlugin.__f_MAX_DODGY_CHARGES = v; ItemChargePlugin.__f_MAX_DODGY_CHARGES_done = true; }
  static __f_MAX_BINDING_CHARGES_done = false;
  static get MAX_BINDING_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_BINDING_CHARGES_done) { ItemChargePlugin.__f_MAX_BINDING_CHARGES_done = true; ItemChargePlugin.__f_MAX_BINDING_CHARGES = 16; }
    return ItemChargePlugin.__f_MAX_BINDING_CHARGES;
  }
  static set MAX_BINDING_CHARGES(v) { ItemChargePlugin.__f_MAX_BINDING_CHARGES = v; ItemChargePlugin.__f_MAX_BINDING_CHARGES_done = true; }
  static __f_MAX_EXPLORER_RING_CHARGES_done = false;
  static get MAX_EXPLORER_RING_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES_done) { ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES_done = true; ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES = 30; }
    return ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES;
  }
  static set MAX_EXPLORER_RING_CHARGES(v) { ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES = v; ItemChargePlugin.__f_MAX_EXPLORER_RING_CHARGES_done = true; }
  static __f_MAX_RING_OF_FORGING_CHARGES_done = false;
  static get MAX_RING_OF_FORGING_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES_done) { ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES_done = true; ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES = 140; }
    return ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES;
  }
  static set MAX_RING_OF_FORGING_CHARGES(v) { ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES = v; ItemChargePlugin.__f_MAX_RING_OF_FORGING_CHARGES_done = true; }
  static __f_MAX_AMULET_OF_CHEMISTRY_CHARGES_done = false;
  static get MAX_AMULET_OF_CHEMISTRY_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES_done) { ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES_done = true; ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES = 5; }
    return ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES;
  }
  static set MAX_AMULET_OF_CHEMISTRY_CHARGES(v) { ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES = v; ItemChargePlugin.__f_MAX_AMULET_OF_CHEMISTRY_CHARGES_done = true; }
  static __f_MAX_AMULET_OF_BOUNTY_CHARGES_done = false;
  static get MAX_AMULET_OF_BOUNTY_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES_done) { ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES_done = true; ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES = 10; }
    return ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES;
  }
  static set MAX_AMULET_OF_BOUNTY_CHARGES(v) { ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES = v; ItemChargePlugin.__f_MAX_AMULET_OF_BOUNTY_CHARGES_done = true; }
  static __f_MAX_SLAYER_BRACELET_CHARGES_done = false;
  static get MAX_SLAYER_BRACELET_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES_done) { ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES_done = true; ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES = 30; }
    return ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES;
  }
  static set MAX_SLAYER_BRACELET_CHARGES(v) { ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES = v; ItemChargePlugin.__f_MAX_SLAYER_BRACELET_CHARGES_done = true; }
  static __f_MAX_BLOOD_ESSENCE_CHARGES_done = false;
  static get MAX_BLOOD_ESSENCE_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES_done) { ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES_done = true; ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES = 1000; }
    return ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES;
  }
  static set MAX_BLOOD_ESSENCE_CHARGES(v) { ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES = v; ItemChargePlugin.__f_MAX_BLOOD_ESSENCE_CHARGES_done = true; }
  static __f_MAX_BRACELET_OF_CLAY_CHARGES_done = false;
  static get MAX_BRACELET_OF_CLAY_CHARGES() {
    if (!ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES_done) { ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES_done = true; ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES = 28; }
    return ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES;
  }
  static set MAX_BRACELET_OF_CLAY_CHARGES(v) { ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES = v; ItemChargePlugin.__f_MAX_BRACELET_OF_CLAY_CHARGES_done = true; }
  varrockPlatebodySmeltTwo;
  client;
  clientThread;
  configManager;
  overlayManager;
  overlay;
  itemManager;
  infoBoxManager;
  notifier;
  config;
  lastCheckTick = 0;
  infoboxes = new EnumMap((EquipmentInventorySlot).class);
  loginFlag;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ItemChargeOverlay", anns: ["Inject"], ctor: () => ItemChargeOverlay },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    config: { type: "ItemChargeConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargePlugin.__clinitDone) return;
    ItemChargePlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ItemChargeConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invokeLater(() => this.updateExplorerRingCharges(this.client.getVarbitValue(VarbitID.LUMBRIDGE_FREE_ALCHS)));
    }
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.infoBoxManager.removeIf(__mref((ItemChargeInfobox).class, "isInstance"));
    this.infoboxes.clear();
    (this.lastCheckTick = (-1));
  }

  onGameStateChanged(e) {
    switch (e.getGameState()) {
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
    }
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), ItemChargeConfig.GROUP)))
    {
      return;
    }
    this.clientThread.invoke(__mref(this, "updateInfoboxes"));
  }

  onChatMessage(event) {
    if (((event.getType() == ChatMessageType.GAMEMESSAGE) || (event.getType() == ChatMessageType.SPAM)))
    {
      let message = Text.removeTags(event.getMessage());
      let dodgyCheckMatcher = ItemChargePlugin.DODGY_CHECK_PATTERN.matcher(message);
      let dodgyProtectMatcher = ItemChargePlugin.DODGY_PROTECT_PATTERN.matcher(message);
      let dodgyBreakMatcher = ItemChargePlugin.DODGY_BREAK_PATTERN.matcher(message);
      let ringOfForgingCheckMatcher = ItemChargePlugin.RING_OF_FORGING_CHECK_PATTERN.matcher(message);
      let amuletOfChemistryCheckMatcher = ItemChargePlugin.AMULET_OF_CHEMISTRY_CHECK_PATTERN.matcher(message);
      let amuletOfChemistryUsedMatcher = ItemChargePlugin.AMULET_OF_CHEMISTRY_USED_PATTERN.matcher(message);
      let amuletOfChemistryBreakMatcher = ItemChargePlugin.AMULET_OF_CHEMISTRY_BREAK_PATTERN.matcher(message);
      let amuletOfBountyCheckMatcher = ItemChargePlugin.AMULET_OF_BOUNTY_CHECK_PATTERN.matcher(message);
      let amuletOfBountyUsedMatcher = ItemChargePlugin.AMULET_OF_BOUNTY_USED_PATTERN.matcher(message);
      let chronicleAddMatcher = ItemChargePlugin.CHRONICLE_ADD_PATTERN.matcher(message);
      let chronicleUseAndCheckMatcher = ItemChargePlugin.CHRONICLE_USE_AND_CHECK_PATTERN.matcher(message);
      let slaughterActivateMatcher = ItemChargePlugin.BRACELET_OF_SLAUGHTER_ACTIVATE_PATTERN.matcher(message);
      let slaughterCheckMatcher = ItemChargePlugin.BRACELET_OF_SLAUGHTER_CHECK_PATTERN.matcher(message);
      let expeditiousActivateMatcher = ItemChargePlugin.EXPEDITIOUS_BRACELET_ACTIVATE_PATTERN.matcher(message);
      let expeditiousCheckMatcher = ItemChargePlugin.EXPEDITIOUS_BRACELET_CHECK_PATTERN.matcher(message);
      let bloodEssenceCheckMatcher = ItemChargePlugin.BLOOD_ESSENCE_CHECK_PATTERN.matcher(message);
      let bloodEssenceExtractMatcher = ItemChargePlugin.BLOOD_ESSENCE_EXTRACT_PATTERN.matcher(message);
      let braceletOfClayCheckMatcher = ItemChargePlugin.BRACELET_OF_CLAY_CHECK_PATTERN.matcher(message);
      if (message.contains(ItemChargePlugin.RING_OF_RECOIL_BREAK_MESSAGE))
      {
        this.notifier.notify(this.config.recoilNotification(), "Your Ring of Recoil has shattered");
      }
      else
      if (dodgyBreakMatcher.find())
      {
        this.notifier.notify(this.config.dodgyNotification(), "Your dodgy necklace has crumbled to dust.");
        this.updateDodgyNecklaceCharges(ItemChargePlugin.MAX_DODGY_CHARGES);
      }
      else
      if (dodgyCheckMatcher.find())
      {
        this.updateDodgyNecklaceCharges(Integer.parseInt(dodgyCheckMatcher.group(1)));
      }
      else
      if (dodgyProtectMatcher.find())
      {
        this.updateDodgyNecklaceCharges(Integer.parseInt(dodgyProtectMatcher.group(1)));
      }
      else
      if (amuletOfChemistryCheckMatcher.find())
      {
        this.updateAmuletOfChemistryCharges(Integer.parseInt(amuletOfChemistryCheckMatcher.group(1)));
      }
      else
      if (amuletOfChemistryUsedMatcher.find())
      {
        let match = amuletOfChemistryUsedMatcher.group(1);
        let charges = 1;
        if ((!__eq(match, "one")))
        {
          (charges = Integer.parseInt(match));
        }
        this.updateAmuletOfChemistryCharges(charges);
      }
      else
      if (amuletOfChemistryBreakMatcher.find())
      {
        this.notifier.notify(this.config.amuletOfChemistryNotification(), "Your amulet of chemistry has crumbled to dust.");
        this.updateAmuletOfChemistryCharges(ItemChargePlugin.MAX_AMULET_OF_CHEMISTRY_CHARGES);
      }
      else
      if (amuletOfBountyCheckMatcher.find())
      {
        this.updateAmuletOfBountyCharges(Integer.parseInt(amuletOfBountyCheckMatcher.group(1)));
      }
      else
      if (amuletOfBountyUsedMatcher.find())
      {
        this.updateAmuletOfBountyCharges(Integer.parseInt(amuletOfBountyUsedMatcher.group(1)));
      }
      else
      if (__eq(message, ItemChargePlugin.AMULET_OF_BOUNTY_BREAK_TEXT))
      {
        this.updateAmuletOfBountyCharges(ItemChargePlugin.MAX_AMULET_OF_BOUNTY_CHARGES);
      }
      else
      if (message.contains(ItemChargePlugin.BINDING_BREAK_TEXT))
      {
        this.notifier.notify(this.config.bindingNotification(), ItemChargePlugin.BINDING_BREAK_TEXT);
        this.updateBindingNecklaceCharges(ItemChargePlugin.MAX_BINDING_CHARGES);
      }
      else
      if (ringOfForgingCheckMatcher.find())
      {
        let match = ringOfForgingCheckMatcher.group(1);
        let charges = 1;
        if ((!__eq(match, "one")))
        {
          (charges = Integer.parseInt(match));
        }
        this.updateRingOfForgingCharges(charges);
      }
      else
      if (__eq(message, ItemChargePlugin.RING_OF_FORGING_USED_TEXT))
      {
        let equipment = this.client.getItemContainer(InventoryID.WORN);
        if (((equipment != null) && equipment.contains(ItemID.RING_OF_FORGING)))
        {
          let chargesUsed = (this.varrockPlatebodySmeltTwo ? 2 : 1);
          let charges = Ints.constrainToRange((this.getItemCharges(ItemChargeConfig.KEY_RING_OF_FORGING) - chargesUsed), 0, ItemChargePlugin.MAX_RING_OF_FORGING_CHARGES);
          this.updateRingOfForgingCharges(charges);
        }
      }
      else
      if (__eq(message, ItemChargePlugin.RING_OF_FORGING_BREAK_TEXT))
      {
        this.notifier.notify(this.config.ringOfForgingNotification(), "Your ring of forging has melted.");
        this.updateRingOfForgingCharges((ItemChargePlugin.MAX_RING_OF_FORGING_CHARGES + 1));
      }
      else
      if (chronicleAddMatcher.find())
      {
        let match = chronicleAddMatcher.group(1);
        if (__eq(match, "one"))
        {
          this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, 1);
        }
        else
        {
          this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, Integer.parseInt(match));
        }
      }
      else
      if (chronicleUseAndCheckMatcher.find())
      {
        this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, Integer.parseInt(chronicleUseAndCheckMatcher.group(1)));
      }
      else
      if (__eq(message, ItemChargePlugin.CHRONICLE_ONE_CHARGE_TEXT))
      {
        this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, 1);
      }
      else
      if ((__eq(message, ItemChargePlugin.CHRONICLE_EMPTY_TEXT) || __eq(message, ItemChargePlugin.CHRONICLE_NO_CHARGES_TEXT)))
      {
        this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, 0);
      }
      else
      if (__eq(message, ItemChargePlugin.CHRONICLE_FULL_TEXT))
      {
        this.setItemCharges(ItemChargeConfig.KEY_CHRONICLE, 1000);
      }
      else
      if (slaughterActivateMatcher.find())
      {
        let found = slaughterActivateMatcher.group(1);
        if ((found == null))
        {
          this.updateBraceletOfSlaughterCharges(ItemChargePlugin.MAX_SLAYER_BRACELET_CHARGES);
          this.notifier.notify(this.config.slaughterNotification(), ItemChargePlugin.BRACELET_OF_SLAUGHTER_BREAK_TEXT);
        }
        else
        {
          this.updateBraceletOfSlaughterCharges(Integer.parseInt(found));
        }
      }
      else
      if (slaughterCheckMatcher.find())
      {
        this.updateBraceletOfSlaughterCharges(Integer.parseInt(slaughterCheckMatcher.group(1)));
      }
      else
      if (expeditiousActivateMatcher.find())
      {
        let found = expeditiousActivateMatcher.group(1);
        if ((found == null))
        {
          this.updateExpeditiousBraceletCharges(ItemChargePlugin.MAX_SLAYER_BRACELET_CHARGES);
          this.notifier.notify(this.config.expeditiousNotification(), ItemChargePlugin.EXPEDITIOUS_BRACELET_BREAK_TEXT);
        }
        else
        {
          this.updateExpeditiousBraceletCharges(Integer.parseInt(found));
        }
      }
      else
      if (expeditiousCheckMatcher.find())
      {
        this.updateExpeditiousBraceletCharges(Integer.parseInt(expeditiousCheckMatcher.group(1)));
      }
      else
      if (bloodEssenceCheckMatcher.find())
      {
        this.updateBloodEssenceCharges(Integer.parseInt(bloodEssenceCheckMatcher.group(1)));
      }
      else
      if (bloodEssenceExtractMatcher.find())
      {
        this.updateBloodEssenceCharges((this.getItemCharges(ItemChargeConfig.KEY_BLOOD_ESSENCE) - Integer.parseInt(bloodEssenceExtractMatcher.group(1))));
      }
      else
      if (message.contains(ItemChargePlugin.BLOOD_ESSENCE_ACTIVATE_TEXT))
      {
        this.updateBloodEssenceCharges(ItemChargePlugin.MAX_BLOOD_ESSENCE_CHARGES);
      }
      else
      if (braceletOfClayCheckMatcher.find())
      {
        this.updateBraceletOfClayCharges(Integer.parseInt(braceletOfClayCheckMatcher.group(1)));
      }
      else
      if ((__eq(message, ItemChargePlugin.BRACELET_OF_CLAY_USE_TEXT) || __eq(message, ItemChargePlugin.BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN)))
      {
        let equipment = this.client.getItemContainer(InventoryID.WORN);
        if (((equipment != null) && equipment.contains(ItemID.JEWL_BRACELET_OF_CLAY)))
        {
          let inventory = this.client.getItemContainer(InventoryID.INV);
          let ignore = (((inventory != null) && (inventory.count() == 27)) && __eq(message, ItemChargePlugin.BRACELET_OF_CLAY_USE_TEXT_TRAHAEARN));
          if ((!ignore))
          {
            let charges = Ints.constrainToRange((this.getItemCharges(ItemChargeConfig.KEY_BRACELET_OF_CLAY) - 1), 0, ItemChargePlugin.MAX_BRACELET_OF_CLAY_CHARGES);
            this.updateBraceletOfClayCharges(charges);
          }
        }
      }
      else
      if (__eq(message, ItemChargePlugin.BRACELET_OF_CLAY_BREAK_TEXT))
      {
        this.notifier.notify(this.config.braceletOfClayNotification(), "Your bracelet of clay has crumbled to dust");
        this.updateBraceletOfClayCharges(ItemChargePlugin.MAX_BRACELET_OF_CLAY_CHARGES);
      }
      (this.varrockPlatebodySmeltTwo = __eq(message, ItemChargePlugin.RING_OF_FORGING_VARROCK_PLATEBODY));
    }
  }

  onItemContainerChanged(event) {
    if ((event.getContainerId() != InventoryID.WORN))
    {
      return;
    }
    this.updateInfoboxes();
  }

  onVarbitChanged(event) {
    if ((event.getVarbitId() == VarbitID.LUMBRIDGE_FREE_ALCHS))
    {
      this.updateExplorerRingCharges(event.getValue());
    }
    else
    if ((event.getVarpId() == VarPlayerID.NECKLACE_OF_BINDING))
    {
      this.updateBindingNecklaceCharges(event.getValue());
    }
  }

  onWidgetLoaded(widgetLoaded) {
    if ((widgetLoaded.getGroupId() == InterfaceID.OBJECTBOX))
    {
      this.clientThread.invokeLater(() => {
        let sprite = this.client.getWidget(InterfaceID.Objectbox.ITEM);
        if ((sprite != null))
        {
          switch (sprite.getItemId()) {
            case ItemID.DODGY_NECKLACE:
            case ItemID.RING_OF_FORGING:
            case ItemID.AMULET_OF_CHEMISTRY:
            case ItemID.BRACELET_OF_SLAUGHTER:
            case ItemID.EXPEDITIOUS_BRACELET:
          }
        }
});
    }
  }

  updateDodgyNecklaceCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_DODGY_NECKLACE, value_);
    this.updateInfoboxes();
  }

  updateAmuletOfChemistryCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_AMULET_OF_CHEMISTRY, value_);
    this.updateInfoboxes();
  }

  updateAmuletOfBountyCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_AMULET_OF_BOUNTY, value_);
    this.updateInfoboxes();
  }

  updateBindingNecklaceCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_BINDING_NECKLACE, value_);
    this.updateInfoboxes();
  }

  updateExplorerRingCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_EXPLORERS_RING, (ItemChargePlugin.MAX_EXPLORER_RING_CHARGES - value_));
    this.updateInfoboxes();
  }

  updateRingOfForgingCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_RING_OF_FORGING, value_);
    this.updateInfoboxes();
  }

  updateBraceletOfSlaughterCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_BRACELET_OF_SLAUGHTER, value_);
    this.updateInfoboxes();
  }

  updateExpeditiousBraceletCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_EXPEDITIOUS_BRACELET, value_);
    this.updateInfoboxes();
  }

  updateBloodEssenceCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_BLOOD_ESSENCE, value_);
    this.updateInfoboxes();
  }

  updateBraceletOfClayCharges(value_) {
    this.setItemCharges(ItemChargeConfig.KEY_BRACELET_OF_CLAY, value_);
    this.updateInfoboxes();
  }

  updateInfoboxes() {
    let itemContainer = this.client.getItemContainer(InventoryID.WORN);
    if ((itemContainer == null))
    {
      return;
    }
    let items = itemContainer.getItems();
    let showInfoboxes = this.config.showInfoboxes();
    for (const slot of EquipmentInventorySlot.values())
    {
      if ((slot.getSlotIdx() >= items.length))
      {
        break;
      }
      let i = items[slot.getSlotIdx()];
      let id = i.getId();
      let type = null;
      let charges = (-1);
      let itemWithCharge = ItemWithCharge.findItem(id);
      if ((itemWithCharge != null))
      {
        (type = itemWithCharge.getType());
        (charges = itemWithCharge.getCharges());
      }
      else
      {
        let itemWithConfig = ItemWithConfig.findItem(id);
        if ((itemWithConfig != null))
        {
          (type = itemWithConfig.getType());
          (charges = this.getItemCharges(itemWithConfig.getConfigKey()));
        }
      }
      let enabled = ((type != null) && type.getEnabled().test(this.config));
      if (((showInfoboxes && enabled) && (charges > 0)))
      {
        let infobox = this.infoboxes.get_(slot);
        if ((infobox != null))
        {
          if ((infobox.getItem() == id))
          {
            if ((infobox.getCount() == charges))
            {
              continue;
            }
            ItemChargePlugin.log.debug("Updating infobox count for {}", infobox);
            infobox.setCount(charges);
            continue;
          }
          ItemChargePlugin.log.debug("Rebuilding infobox {}", infobox);
          this.infoBoxManager.removeInfoBox(infobox);
          this.infoboxes.remove(slot);
        }
        let name = this.itemManager.getItemComposition(id).getName();
        let image = this.itemManager.getImage(id);
        (infobox = new ItemChargeInfobox(this, image, name, charges, id));
        this.infoBoxManager.addInfoBox(infobox);
        this.infoboxes.put(slot, infobox);
      }
      else
      {
        let infobox = this.infoboxes.remove(slot);
        if ((infobox != null))
        {
          ItemChargePlugin.log.debug("Removing infobox {}", infobox);
          this.infoBoxManager.removeInfoBox(infobox);
        }
      }
    }
  }

  getItemCharges(key) {
    let i = this.configManager.getConfiguration(ItemChargeConfig.GROUP, key, (Integer).class);
    if ((i != null))
    {
      this.configManager.unsetConfiguration(ItemChargeConfig.GROUP, key);
      this.configManager.setRSProfileConfiguration(ItemChargeConfig.GROUP, key, i);
      return i;
    }
    (i = this.configManager.getRSProfileConfiguration(ItemChargeConfig.GROUP, key, (Integer).class));
    return ((i == null) ? (-1) : i);
  }

  setItemCharges(key, value_) {
    this.configManager.setRSProfileConfiguration(ItemChargeConfig.GROUP, key, value_);
  }

  getColor(charges) {
    let color = Color.WHITE;
    if ((charges <= this.config.veryLowWarning()))
    {
      (color = this.config.veryLowWarningColor());
    }
    else
    if ((charges <= this.config.lowWarning()))
    {
      (color = this.config.lowWarningolor());
    }
    return color;
  }

}

