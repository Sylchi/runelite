import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Layout } from './Layout.js';
import { PotionStorage } from './PotionStorage.js';
import { TabSprites } from './TabSprites.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { Constants } from '../../../../api/Constants.js';
import { Item } from '../../../../api/Item.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { KeyCode } from '../../../../api/KeyCode.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { MenuEntry } from '../../../../api/MenuEntry.js';
import { ScriptEvent } from '../../../../api/ScriptEvent.js';
import { ScriptID } from '../../../../api/ScriptID.js';
import { MenuEntryAdded } from '../../../../api/events/MenuEntryAdded.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { ScriptPostFired } from '../../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../../api/events/ScriptPreFired.js';
import { WidgetClosed } from '../../../../api/events/WidgetClosed.js';
import { WidgetDrag } from '../../../../api/events/WidgetDrag.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { SoundEffectID } from '../../../../api/gameval/SoundEffectID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ItemQuantityMode } from '../../../../api/widgets/ItemQuantityMode.js';
import { JavaScriptCallback } from '../../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { WidgetConfig } from '../../../../api/widgets/WidgetConfig.js';
import { WidgetType } from '../../../../api/widgets/WidgetType.js';
import { WidgetUtil } from '../../../../api/widgets/WidgetUtil.js';
import { ClientThread } from '../../../callback/ClientThread.js';
import { ChatMessageManager } from '../../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../../chat/QueuedMessage.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { ChatboxItemSearch } from '../../../game/chatbox/ChatboxItemSearch.js';
import { ChatboxPanelManager } from '../../../game/chatbox/ChatboxPanelManager.js';
import { BankSearch } from '../../bank/BankSearch.js';
import { BankTagsConfig } from '../BankTagsConfig.js';
import { BankTagsPlugin } from '../BankTagsPlugin.js';
import { TAG_SEARCH } from '../BankTagsPlugin.js';
import { VAR_TAG_SUFFIX } from '../BankTagsPlugin.js';
import { BankTagsService } from '../BankTagsService.js';
import { TagManager } from '../TagManager.js';
import { JagexColors } from '../../../ui/JagexColors.js';
import { ColorUtil } from '../../../util/ColorUtil.js';
import { Text } from '../../../util/Text.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { LayoutManager } from './LayoutManager.js';
import { TabManager } from './TabManager.js';
import { TagTab } from './TagTab.js';

export class TabInterface {
  static __f_FILTERED_CHARS_done = false;
  static get FILTERED_CHARS() {
    if (!TabInterface.__f_FILTERED_CHARS_done) { TabInterface.__f_FILTERED_CHARS_done = true; TabInterface.__f_FILTERED_CHARS = (c) => ("</>:".indexOf(c) == (-1)); }
    return TabInterface.__f_FILTERED_CHARS;
  }
  static set FILTERED_CHARS(v) { TabInterface.__f_FILTERED_CHARS = v; TabInterface.__f_FILTERED_CHARS_done = true; }
  static __f_HILIGHT_COLOR_done = false;
  static get HILIGHT_COLOR() {
    if (!TabInterface.__f_HILIGHT_COLOR_done) { TabInterface.__f_HILIGHT_COLOR_done = true; TabInterface.__f_HILIGHT_COLOR = JagexColors.MENU_TARGET; }
    return TabInterface.__f_HILIGHT_COLOR;
  }
  static set HILIGHT_COLOR(v) { TabInterface.__f_HILIGHT_COLOR = v; TabInterface.__f_HILIGHT_COLOR_done = true; }
  static __f_SCROLL_UP_done = false;
  static get SCROLL_UP() {
    if (!TabInterface.__f_SCROLL_UP_done) { TabInterface.__f_SCROLL_UP_done = true; TabInterface.__f_SCROLL_UP = "Scroll up"; }
    return TabInterface.__f_SCROLL_UP;
  }
  static set SCROLL_UP(v) { TabInterface.__f_SCROLL_UP = v; TabInterface.__f_SCROLL_UP_done = true; }
  static __f_SCROLL_DOWN_done = false;
  static get SCROLL_DOWN() {
    if (!TabInterface.__f_SCROLL_DOWN_done) { TabInterface.__f_SCROLL_DOWN_done = true; TabInterface.__f_SCROLL_DOWN = "Scroll down"; }
    return TabInterface.__f_SCROLL_DOWN;
  }
  static set SCROLL_DOWN(v) { TabInterface.__f_SCROLL_DOWN = v; TabInterface.__f_SCROLL_DOWN_done = true; }
  static __f_NEW_TAB_done = false;
  static get NEW_TAB() {
    if (!TabInterface.__f_NEW_TAB_done) { TabInterface.__f_NEW_TAB_done = true; TabInterface.__f_NEW_TAB = "New tag tab"; }
    return TabInterface.__f_NEW_TAB;
  }
  static set NEW_TAB(v) { TabInterface.__f_NEW_TAB = v; TabInterface.__f_NEW_TAB_done = true; }
  static __f_REMOVE_TAB_done = false;
  static get REMOVE_TAB() {
    if (!TabInterface.__f_REMOVE_TAB_done) { TabInterface.__f_REMOVE_TAB_done = true; TabInterface.__f_REMOVE_TAB = "Delete tag tab"; }
    return TabInterface.__f_REMOVE_TAB;
  }
  static set REMOVE_TAB(v) { TabInterface.__f_REMOVE_TAB = v; TabInterface.__f_REMOVE_TAB_done = true; }
  static __f_EXPORT_TAB_done = false;
  static get EXPORT_TAB() {
    if (!TabInterface.__f_EXPORT_TAB_done) { TabInterface.__f_EXPORT_TAB_done = true; TabInterface.__f_EXPORT_TAB = "Export tag tab"; }
    return TabInterface.__f_EXPORT_TAB;
  }
  static set EXPORT_TAB(v) { TabInterface.__f_EXPORT_TAB = v; TabInterface.__f_EXPORT_TAB_done = true; }
  static __f_IMPORT_TAB_done = false;
  static get IMPORT_TAB() {
    if (!TabInterface.__f_IMPORT_TAB_done) { TabInterface.__f_IMPORT_TAB_done = true; TabInterface.__f_IMPORT_TAB = "Import tag tab"; }
    return TabInterface.__f_IMPORT_TAB;
  }
  static set IMPORT_TAB(v) { TabInterface.__f_IMPORT_TAB = v; TabInterface.__f_IMPORT_TAB_done = true; }
  static __f_VIEW_TAB_done = false;
  static get VIEW_TAB() {
    if (!TabInterface.__f_VIEW_TAB_done) { TabInterface.__f_VIEW_TAB_done = true; TabInterface.__f_VIEW_TAB = "View tag tab"; }
    return TabInterface.__f_VIEW_TAB;
  }
  static set VIEW_TAB(v) { TabInterface.__f_VIEW_TAB = v; TabInterface.__f_VIEW_TAB_done = true; }
  static __f_RENAME_TAB_done = false;
  static get RENAME_TAB() {
    if (!TabInterface.__f_RENAME_TAB_done) { TabInterface.__f_RENAME_TAB_done = true; TabInterface.__f_RENAME_TAB = "Rename tag tab"; }
    return TabInterface.__f_RENAME_TAB;
  }
  static set RENAME_TAB(v) { TabInterface.__f_RENAME_TAB = v; TabInterface.__f_RENAME_TAB_done = true; }
  static __f_CHANGE_ICON_done = false;
  static get CHANGE_ICON() {
    if (!TabInterface.__f_CHANGE_ICON_done) { TabInterface.__f_CHANGE_ICON_done = true; TabInterface.__f_CHANGE_ICON = "Change icon"; }
    return TabInterface.__f_CHANGE_ICON;
  }
  static set CHANGE_ICON(v) { TabInterface.__f_CHANGE_ICON = v; TabInterface.__f_CHANGE_ICON_done = true; }
  static __f_REMOVE_TAG_done = false;
  static get REMOVE_TAG() {
    if (!TabInterface.__f_REMOVE_TAG_done) { TabInterface.__f_REMOVE_TAG_done = true; TabInterface.__f_REMOVE_TAG = "Remove-tag"; }
    return TabInterface.__f_REMOVE_TAG;
  }
  static set REMOVE_TAG(v) { TabInterface.__f_REMOVE_TAG = v; TabInterface.__f_REMOVE_TAG_done = true; }
  static __f_TAG_GEAR_done = false;
  static get TAG_GEAR() {
    if (!TabInterface.__f_TAG_GEAR_done) { TabInterface.__f_TAG_GEAR_done = true; TabInterface.__f_TAG_GEAR = "Tag-equipment"; }
    return TabInterface.__f_TAG_GEAR;
  }
  static set TAG_GEAR(v) { TabInterface.__f_TAG_GEAR = v; TabInterface.__f_TAG_GEAR_done = true; }
  static __f_TAG_INVENTORY_done = false;
  static get TAG_INVENTORY() {
    if (!TabInterface.__f_TAG_INVENTORY_done) { TabInterface.__f_TAG_INVENTORY_done = true; TabInterface.__f_TAG_INVENTORY = "Tag-inventory"; }
    return TabInterface.__f_TAG_INVENTORY;
  }
  static set TAG_INVENTORY(v) { TabInterface.__f_TAG_INVENTORY = v; TabInterface.__f_TAG_INVENTORY_done = true; }
  static __f_TAGTABS_done = false;
  static get TAGTABS() {
    if (!TabInterface.__f_TAGTABS_done) { TabInterface.__f_TAGTABS_done = true; TabInterface.__f_TAGTABS = "tagtabs"; }
    return TabInterface.__f_TAGTABS;
  }
  static set TAGTABS(v) { TabInterface.__f_TAGTABS = v; TabInterface.__f_TAGTABS_done = true; }
  static __f_OPEN_TAB_MENU_done = false;
  static get OPEN_TAB_MENU() {
    if (!TabInterface.__f_OPEN_TAB_MENU_done) { TabInterface.__f_OPEN_TAB_MENU_done = true; TabInterface.__f_OPEN_TAB_MENU = "View tag tabs"; }
    return TabInterface.__f_OPEN_TAB_MENU;
  }
  static set OPEN_TAB_MENU(v) { TabInterface.__f_OPEN_TAB_MENU = v; TabInterface.__f_OPEN_TAB_MENU_done = true; }
  static __f_ENABLE_LAYOUT_done = false;
  static get ENABLE_LAYOUT() {
    if (!TabInterface.__f_ENABLE_LAYOUT_done) { TabInterface.__f_ENABLE_LAYOUT_done = true; TabInterface.__f_ENABLE_LAYOUT = "Enable layout"; }
    return TabInterface.__f_ENABLE_LAYOUT;
  }
  static set ENABLE_LAYOUT(v) { TabInterface.__f_ENABLE_LAYOUT = v; TabInterface.__f_ENABLE_LAYOUT_done = true; }
  static __f_DISABLE_LAYOUT_done = false;
  static get DISABLE_LAYOUT() {
    if (!TabInterface.__f_DISABLE_LAYOUT_done) { TabInterface.__f_DISABLE_LAYOUT_done = true; TabInterface.__f_DISABLE_LAYOUT = "Disable layout"; }
    return TabInterface.__f_DISABLE_LAYOUT;
  }
  static set DISABLE_LAYOUT(v) { TabInterface.__f_DISABLE_LAYOUT = v; TabInterface.__f_DISABLE_LAYOUT_done = true; }
  static __f_REMOVE_LAYOUT_done = false;
  static get REMOVE_LAYOUT() {
    if (!TabInterface.__f_REMOVE_LAYOUT_done) { TabInterface.__f_REMOVE_LAYOUT_done = true; TabInterface.__f_REMOVE_LAYOUT = "Remove-layout"; }
    return TabInterface.__f_REMOVE_LAYOUT;
  }
  static set REMOVE_LAYOUT(v) { TabInterface.__f_REMOVE_LAYOUT = v; TabInterface.__f_REMOVE_LAYOUT_done = true; }
  static __f_DUPLICATE_ITEM_done = false;
  static get DUPLICATE_ITEM() {
    if (!TabInterface.__f_DUPLICATE_ITEM_done) { TabInterface.__f_DUPLICATE_ITEM_done = true; TabInterface.__f_DUPLICATE_ITEM = "Duplicate-item"; }
    return TabInterface.__f_DUPLICATE_ITEM;
  }
  static set DUPLICATE_ITEM(v) { TabInterface.__f_DUPLICATE_ITEM = v; TabInterface.__f_DUPLICATE_ITEM_done = true; }
  static __f_TAB_HEIGHT_done = false;
  static get TAB_HEIGHT() {
    if (!TabInterface.__f_TAB_HEIGHT_done) { TabInterface.__f_TAB_HEIGHT_done = true; TabInterface.__f_TAB_HEIGHT = 40; }
    return TabInterface.__f_TAB_HEIGHT;
  }
  static set TAB_HEIGHT(v) { TabInterface.__f_TAB_HEIGHT = v; TabInterface.__f_TAB_HEIGHT_done = true; }
  static __f_TAB_WIDTH_done = false;
  static get TAB_WIDTH() {
    if (!TabInterface.__f_TAB_WIDTH_done) { TabInterface.__f_TAB_WIDTH_done = true; TabInterface.__f_TAB_WIDTH = 39; }
    return TabInterface.__f_TAB_WIDTH;
  }
  static set TAB_WIDTH(v) { TabInterface.__f_TAB_WIDTH = v; TabInterface.__f_TAB_WIDTH_done = true; }
  static __f_BUTTON_HEIGHT_done = false;
  static get BUTTON_HEIGHT() {
    if (!TabInterface.__f_BUTTON_HEIGHT_done) { TabInterface.__f_BUTTON_HEIGHT_done = true; TabInterface.__f_BUTTON_HEIGHT = 20; }
    return TabInterface.__f_BUTTON_HEIGHT;
  }
  static set BUTTON_HEIGHT(v) { TabInterface.__f_BUTTON_HEIGHT = v; TabInterface.__f_BUTTON_HEIGHT_done = true; }
  static __f_MARGIN_done = false;
  static get MARGIN() {
    if (!TabInterface.__f_MARGIN_done) { TabInterface.__f_MARGIN_done = true; TabInterface.__f_MARGIN = 1; }
    return TabInterface.__f_MARGIN;
  }
  static set MARGIN(v) { TabInterface.__f_MARGIN = v; TabInterface.__f_MARGIN_done = true; }
  static __f_SCROLL_TICK_done = false;
  static get SCROLL_TICK() {
    if (!TabInterface.__f_SCROLL_TICK_done) { TabInterface.__f_SCROLL_TICK_done = true; TabInterface.__f_SCROLL_TICK = 500; }
    return TabInterface.__f_SCROLL_TICK;
  }
  static set SCROLL_TICK(v) { TabInterface.__f_SCROLL_TICK = v; TabInterface.__f_SCROLL_TICK_done = true; }
  static __f_BANK_BOTTOM_OFFSET_done = false;
  static get BANK_BOTTOM_OFFSET() {
    if (!TabInterface.__f_BANK_BOTTOM_OFFSET_done) { TabInterface.__f_BANK_BOTTOM_OFFSET_done = true; TabInterface.__f_BANK_BOTTOM_OFFSET = 39; }
    return TabInterface.__f_BANK_BOTTOM_OFFSET;
  }
  static set BANK_BOTTOM_OFFSET(v) { TabInterface.__f_BANK_BOTTOM_OFFSET = v; TabInterface.__f_BANK_BOTTOM_OFFSET_done = true; }
  static __f_BANK_ITEM_WIDTH_done = false;
  static get BANK_ITEM_WIDTH() {
    if (!TabInterface.__f_BANK_ITEM_WIDTH_done) { TabInterface.__f_BANK_ITEM_WIDTH_done = true; TabInterface.__f_BANK_ITEM_WIDTH = BankTagsPlugin.BANK_ITEM_WIDTH; }
    return TabInterface.__f_BANK_ITEM_WIDTH;
  }
  static set BANK_ITEM_WIDTH(v) { TabInterface.__f_BANK_ITEM_WIDTH = v; TabInterface.__f_BANK_ITEM_WIDTH_done = true; }
  static __f_BANK_ITEM_HEIGHT_done = false;
  static get BANK_ITEM_HEIGHT() {
    if (!TabInterface.__f_BANK_ITEM_HEIGHT_done) { TabInterface.__f_BANK_ITEM_HEIGHT_done = true; TabInterface.__f_BANK_ITEM_HEIGHT = BankTagsPlugin.BANK_ITEM_HEIGHT; }
    return TabInterface.__f_BANK_ITEM_HEIGHT;
  }
  static set BANK_ITEM_HEIGHT(v) { TabInterface.__f_BANK_ITEM_HEIGHT = v; TabInterface.__f_BANK_ITEM_HEIGHT_done = true; }
  static __f_BANK_ITEM_X_PADDING_done = false;
  static get BANK_ITEM_X_PADDING() {
    if (!TabInterface.__f_BANK_ITEM_X_PADDING_done) { TabInterface.__f_BANK_ITEM_X_PADDING_done = true; TabInterface.__f_BANK_ITEM_X_PADDING = BankTagsPlugin.BANK_ITEM_X_PADDING; }
    return TabInterface.__f_BANK_ITEM_X_PADDING;
  }
  static set BANK_ITEM_X_PADDING(v) { TabInterface.__f_BANK_ITEM_X_PADDING = v; TabInterface.__f_BANK_ITEM_X_PADDING_done = true; }
  static __f_BANK_ITEM_Y_PADDING_done = false;
  static get BANK_ITEM_Y_PADDING() {
    if (!TabInterface.__f_BANK_ITEM_Y_PADDING_done) { TabInterface.__f_BANK_ITEM_Y_PADDING_done = true; TabInterface.__f_BANK_ITEM_Y_PADDING = BankTagsPlugin.BANK_ITEM_Y_PADDING; }
    return TabInterface.__f_BANK_ITEM_Y_PADDING;
  }
  static set BANK_ITEM_Y_PADDING(v) { TabInterface.__f_BANK_ITEM_Y_PADDING = v; TabInterface.__f_BANK_ITEM_Y_PADDING_done = true; }
  static __f_BANK_ITEMS_PER_ROW_done = false;
  static get BANK_ITEMS_PER_ROW() {
    if (!TabInterface.__f_BANK_ITEMS_PER_ROW_done) { TabInterface.__f_BANK_ITEMS_PER_ROW_done = true; TabInterface.__f_BANK_ITEMS_PER_ROW = BankTagsPlugin.BANK_ITEMS_PER_ROW; }
    return TabInterface.__f_BANK_ITEMS_PER_ROW;
  }
  static set BANK_ITEMS_PER_ROW(v) { TabInterface.__f_BANK_ITEMS_PER_ROW = v; TabInterface.__f_BANK_ITEMS_PER_ROW_done = true; }
  static __f_BANK_ITEM_START_X_done = false;
  static get BANK_ITEM_START_X() {
    if (!TabInterface.__f_BANK_ITEM_START_X_done) { TabInterface.__f_BANK_ITEM_START_X_done = true; TabInterface.__f_BANK_ITEM_START_X = BankTagsPlugin.BANK_ITEM_START_X; }
    return TabInterface.__f_BANK_ITEM_START_X;
  }
  static set BANK_ITEM_START_X(v) { TabInterface.__f_BANK_ITEM_START_X = v; TabInterface.__f_BANK_ITEM_START_X_done = true; }
  static __f_BANK_ITEM_START_Y_done = false;
  static get BANK_ITEM_START_Y() {
    if (!TabInterface.__f_BANK_ITEM_START_Y_done) { TabInterface.__f_BANK_ITEM_START_Y_done = true; TabInterface.__f_BANK_ITEM_START_Y = BankTagsPlugin.BANK_ITEM_START_Y; }
    return TabInterface.__f_BANK_ITEM_START_Y;
  }
  static set BANK_ITEM_START_Y(v) { TabInterface.__f_BANK_ITEM_START_Y = v; TabInterface.__f_BANK_ITEM_START_Y_done = true; }
  static __f_TAB_OP_OPEN_TAG_done = false;
  static get TAB_OP_OPEN_TAG() {
    if (!TabInterface.__f_TAB_OP_OPEN_TAG_done) { TabInterface.__f_TAB_OP_OPEN_TAG_done = true; TabInterface.__f_TAB_OP_OPEN_TAG = 1; }
    return TabInterface.__f_TAB_OP_OPEN_TAG;
  }
  static set TAB_OP_OPEN_TAG(v) { TabInterface.__f_TAB_OP_OPEN_TAG = v; TabInterface.__f_TAB_OP_OPEN_TAG_done = true; }
  static __f_TAB_OP_CHANGE_ICON_done = false;
  static get TAB_OP_CHANGE_ICON() {
    if (!TabInterface.__f_TAB_OP_CHANGE_ICON_done) { TabInterface.__f_TAB_OP_CHANGE_ICON_done = true; TabInterface.__f_TAB_OP_CHANGE_ICON = 2; }
    return TabInterface.__f_TAB_OP_CHANGE_ICON;
  }
  static set TAB_OP_CHANGE_ICON(v) { TabInterface.__f_TAB_OP_CHANGE_ICON = v; TabInterface.__f_TAB_OP_CHANGE_ICON_done = true; }
  static __f_TAB_OP_LAYOUT_done = false;
  static get TAB_OP_LAYOUT() {
    if (!TabInterface.__f_TAB_OP_LAYOUT_done) { TabInterface.__f_TAB_OP_LAYOUT_done = true; TabInterface.__f_TAB_OP_LAYOUT = 3; }
    return TabInterface.__f_TAB_OP_LAYOUT;
  }
  static set TAB_OP_LAYOUT(v) { TabInterface.__f_TAB_OP_LAYOUT = v; TabInterface.__f_TAB_OP_LAYOUT_done = true; }
  static __f_TAB_OP_EXPORT_TAB_done = false;
  static get TAB_OP_EXPORT_TAB() {
    if (!TabInterface.__f_TAB_OP_EXPORT_TAB_done) { TabInterface.__f_TAB_OP_EXPORT_TAB_done = true; TabInterface.__f_TAB_OP_EXPORT_TAB = 4; }
    return TabInterface.__f_TAB_OP_EXPORT_TAB;
  }
  static set TAB_OP_EXPORT_TAB(v) { TabInterface.__f_TAB_OP_EXPORT_TAB = v; TabInterface.__f_TAB_OP_EXPORT_TAB_done = true; }
  static __f_TAB_OP_RENAME_TAB_done = false;
  static get TAB_OP_RENAME_TAB() {
    if (!TabInterface.__f_TAB_OP_RENAME_TAB_done) { TabInterface.__f_TAB_OP_RENAME_TAB_done = true; TabInterface.__f_TAB_OP_RENAME_TAB = 5; }
    return TabInterface.__f_TAB_OP_RENAME_TAB;
  }
  static set TAB_OP_RENAME_TAB(v) { TabInterface.__f_TAB_OP_RENAME_TAB = v; TabInterface.__f_TAB_OP_RENAME_TAB_done = true; }
  static __f_TAB_OP_DELETE_TAB_done = false;
  static get TAB_OP_DELETE_TAB() {
    if (!TabInterface.__f_TAB_OP_DELETE_TAB_done) { TabInterface.__f_TAB_OP_DELETE_TAB_done = true; TabInterface.__f_TAB_OP_DELETE_TAB = 6; }
    return TabInterface.__f_TAB_OP_DELETE_TAB;
  }
  static set TAB_OP_DELETE_TAB(v) { TabInterface.__f_TAB_OP_DELETE_TAB = v; TabInterface.__f_TAB_OP_DELETE_TAB_done = true; }
  static __f_NEWTAB_OP_NEW_TAB_done = false;
  static get NEWTAB_OP_NEW_TAB() {
    if (!TabInterface.__f_NEWTAB_OP_NEW_TAB_done) { TabInterface.__f_NEWTAB_OP_NEW_TAB_done = true; TabInterface.__f_NEWTAB_OP_NEW_TAB = 1; }
    return TabInterface.__f_NEWTAB_OP_NEW_TAB;
  }
  static set NEWTAB_OP_NEW_TAB(v) { TabInterface.__f_NEWTAB_OP_NEW_TAB = v; TabInterface.__f_NEWTAB_OP_NEW_TAB_done = true; }
  static __f_NEWTAB_OP_IMPORT_TAB_done = false;
  static get NEWTAB_OP_IMPORT_TAB() {
    if (!TabInterface.__f_NEWTAB_OP_IMPORT_TAB_done) { TabInterface.__f_NEWTAB_OP_IMPORT_TAB_done = true; TabInterface.__f_NEWTAB_OP_IMPORT_TAB = 2; }
    return TabInterface.__f_NEWTAB_OP_IMPORT_TAB;
  }
  static set NEWTAB_OP_IMPORT_TAB(v) { TabInterface.__f_NEWTAB_OP_IMPORT_TAB = v; TabInterface.__f_NEWTAB_OP_IMPORT_TAB_done = true; }
  static __f_NEWTAB_OP_OPEN_TAB_MENU_done = false;
  static get NEWTAB_OP_OPEN_TAB_MENU() {
    if (!TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU_done) { TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU_done = true; TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU = 3; }
    return TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU;
  }
  static set NEWTAB_OP_OPEN_TAB_MENU(v) { TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU = v; TabInterface.__f_NEWTAB_OP_OPEN_TAB_MENU_done = true; }
  static __f_TAGTAB_CHILD_OFFSET_done = false;
  static get TAGTAB_CHILD_OFFSET() {
    if (!TabInterface.__f_TAGTAB_CHILD_OFFSET_done) { TabInterface.__f_TAGTAB_CHILD_OFFSET_done = true; TabInterface.__f_TAGTAB_CHILD_OFFSET = 4; }
    return TabInterface.__f_TAGTAB_CHILD_OFFSET;
  }
  static set TAGTAB_CHILD_OFFSET(v) { TabInterface.__f_TAGTAB_CHILD_OFFSET = v; TabInterface.__f_TAGTAB_CHILD_OFFSET_done = true; }
  client;
  clientThread;
  plugin;
  itemManager;
  tagManager;
  tabManager;
  layoutManager;
  chatboxPanelManager;
  config;
  bankSearch;
  searchProvider;
  chatMessageManager;
  enabled;
  activeTag;
  activeLayout;
  activeOptions = 0;
  tagTabActive;
  tagTabFirstChildIdx = (-1);
  tabScrollOffset = 0;
  startScroll = Instant.now();
  tabCount = 0;
  parent;
  scrollComponent;
  upButton;
  downButton;
  newTab;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    activeTag: { type: "String", anns: ["Getter"], ctor: () => String },
    tagTabActive: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    12: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "BankTagsPlugin", ctor: () => BankTagsPlugin }, { type: "ItemManager", ctor: () => ItemManager }, { type: "TagManager", ctor: () => TagManager }, { type: "TabManager", ctor: () => TabManager }, { type: "LayoutManager", ctor: () => LayoutManager }, { type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "BankTagsConfig" }, { type: "BankSearch", ctor: () => BankSearch }, { type: "ChatboxItemSearch", ctor: () => ChatboxItemSearch }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }],
  };

  constructor(client, clientThread, plugin, itemManager, tagManager, tabManager, layoutManager, chatboxPanelManager, config, bankSearch, searchProvider, chatMessageManager) {
    (this.client = client);
    (this.clientThread = clientThread);
    (this.plugin = plugin);
    (this.itemManager = itemManager);
    (this.tagManager = tagManager);
    (this.tabManager = tabManager);
    (this.layoutManager = layoutManager);
    (this.chatboxPanelManager = chatboxPanelManager);
    (this.config = config);
    (this.bankSearch = bankSearch);
    (this.searchProvider = searchProvider);
    (this.chatMessageManager = chatMessageManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabInterface.__clinitDone) return;
    TabInterface.__clinitDone = true;
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.BANKMAIN_INIT))
    {
      let tabs = this.config.tabs();
      if ((this.enabled != tabs))
      {
        (this.enabled = tabs);
        if (tabs)
        {
          this.init();
        }
        else
        {
          this.deinit();
        }
      }
    }
    else
    if (((event.getScriptId() == ScriptID.BANKMAIN_SIZE_CHECK) && this.enabled))
    {
      let intStack = this.client.getIntStack();
      let intStackSize = this.client.getIntStackSize();
      let w = this.client.getWidget(intStack[(intStackSize - 5)]);
      let width = intStack[(intStackSize - 4)];
      let height = intStack[(intStackSize - 3)];
      if (((w.getWidth() != width) || (w.getHeight() != height)))
      {
        TabInterface.log.debug("Bank resize!");
        this.clientThread.invokeLater(() => {
          this.repositionButtons();
          this.layoutTabs();
});
      }
    }
    else
    if ((event.getScriptId() == ScriptID.BANKMAIN_SEARCH_TOGGLE))
    {
      if (((this.activeTag != null) || this.tagTabActive))
      {
        this.closeTag(false);
      }
    }
    else
    if (((event.getScriptId() == ScriptID.BANKMAIN_FINISHBUILDING) && this.enabled))
    {
      if (this.tagTabActive)
      {
        this.hideBank();
      }
      this.repositionButtons();
      this.rebuildTabs();
      let tagTabHeight = this.rebuildTagTabTab();
      if (this.tagTabActive)
      {
        let bankTitle = this.client.getWidget(InterfaceID.Bankmain.TITLE);
        bankTitle.setText("Tag tab tab");
      }
      else
      if ((this.activeTag != null))
      {
        let bankTitle = this.client.getWidget(InterfaceID.Bankmain.TITLE);
        bankTitle.setText((("Tag tab <col=ff0000>" + this.activeTag) + "</col>"));
      }
      if (this.tagTabActive)
      {
        let intStack = this.client.getIntStack();
        let intStackSize = this.client.getIntStackSize();
        (intStack[(intStackSize - 9)] = tagTabHeight);
      }
    }
  }

  onScriptPostFired(ev) {
    if ((ev.getScriptId() == ScriptID.BANKMAIN_POPUP_TAB_DRAW))
    {
      this.repositionButtons();
      this.layoutTabs();
    }
  }

  onWidgetClosed(event) {
    if (((event.getGroupId() == InterfaceID.BANKMAIN) && event.isUnload()))
    {
      (this.enabled = false);
      (this.upButton = (this.downButton = (this.newTab = (this.scrollComponent = (this.parent = null)))));
      (this.activeTag = null);
      (this.activeLayout = null);
      (this.activeOptions = 0);
      this.plugin.openTag(null, null);
      (this.tagTabActive = false);
      (this.tagTabFirstChildIdx = (-1));
    }
  }

  init() {
    (this.parent == null);
    (this.parent = this.client.getWidget(InterfaceID.Bankmain.ITEMS_CONTAINER));
    (this.scrollComponent = this.parent.createChild((-1), WidgetType.TEXT));
    this.scrollComponent.setHasListener(true);
    this.scrollComponent.setNoScrollThrough(true);
    this.scrollComponent.setOnScrollWheelListener((event) => this.scrollTab(event.getMouseY()));
    (this.upButton = this.createGraphic(this.parent, "", TabSprites.UP_ARROW.getSpriteId(), (-1), TabInterface.TAB_WIDTH, TabInterface.BUTTON_HEIGHT, TabInterface.MARGIN, 0));
    this.upButton.setAction(1, TabInterface.SCROLL_UP);
    let clickmask = this.upButton.getClickMask();
    (clickmask |= WidgetConfig.DRAG_ON);
    this.upButton.setClickMask(clickmask);
    this.upButton.setHasListener(true);
    this.upButton.setOnOpListener((event) => this.scrollTab((-1)));
    (this.downButton = this.createGraphic(this.parent, "", TabSprites.DOWN_ARROW.getSpriteId(), (-1), TabInterface.TAB_WIDTH, TabInterface.BUTTON_HEIGHT, TabInterface.MARGIN, 0));
    this.downButton.setAction(1, TabInterface.SCROLL_DOWN);
    (clickmask = this.downButton.getClickMask());
    (clickmask |= WidgetConfig.DRAG_ON);
    this.downButton.setClickMask(clickmask);
    this.downButton.setHasListener(true);
    this.downButton.setOnOpListener((event) => this.scrollTab(1));
    (this.newTab = this.createGraphic(this.parent, "", TabSprites.NEW_TAB.getSpriteId(), (-1), TabInterface.TAB_WIDTH, 39, TabInterface.MARGIN, 0));
    this.newTab.setHasListener(true);
    this.newTab.setAction(TabInterface.NEWTAB_OP_NEW_TAB, TabInterface.NEW_TAB);
    this.newTab.setAction(TabInterface.NEWTAB_OP_IMPORT_TAB, TabInterface.IMPORT_TAB);
    this.newTab.setAction(TabInterface.NEWTAB_OP_OPEN_TAB_MENU, TabInterface.OPEN_TAB_MENU);
    this.newTab.setOnOpListener(__mref(this, "handleNewTab"));
    this.tabManager.clear();
    this.tabManager.loadAllTabNames().forEach(__mref(this, "loadTab"));
    (this.tabScrollOffset = this.config.position());
    this.scrollTab(0);
    if ((this.config.rememberTab() && (!Strings.isNullOrEmpty(this.config.tab()))))
    {
      this.client.setVarbit(VarbitID.BANK_CURRENTTAB, 0);
      let tab = this.config.tab();
      let layout = this.layoutManager.loadLayout(tab);
      this.plugin.openTag(tab, layout);
    }
  }

  deinit() {
    (this.enabled = false);
    (this.activeTag = null);
    (this.activeLayout = null);
    (this.activeOptions = 0);
    this.plugin.openTag(null, null);
    (this.upButton = (this.downButton = (this.newTab = (this.scrollComponent = null))));
    if ((this.parent != null))
    {
      this.parent.deleteAllChildren();
      (this.parent = null);
    }
    this.tabManager.clear();
  }

  handleDeposit(event, inventory) {
    let container = this.client.getItemContainer((inventory ? InventoryID.INV : InventoryID.WORN));
    if ((container == null))
    {
      return;
    }
    let items = Arrays.stream(container.getItems()).filter(__mref(Objects, "nonNull")).map(__mref(Item, "getId")).filter((id) => (id != (-1))).collect(Collectors.toList());
    if ((!Strings.isNullOrEmpty(event.getMenuTarget())))
    {
      if (((this.activeTag != null) && __eq(Text.removeTags(event.getMenuTarget()), this.activeTag)))
      {
        for (const item of items)
        {
          this.tagManager.addTag(item, this.activeTag, false);
        }
        this.reloadActiveTab();
      }
      return;
    }
    this.chatboxPanelManager.openTextInput(((inventory ? "Inventory" : "Equipment") + " tags:")).addCharValidator(TabInterface.FILTERED_CHARS).onDone((newTags) => this.clientThread.invoke(() => {
      let tags = Text.fromCSV(newTags.toLowerCase());
      for (const item of items)
      {
        this.tagManager.addTags(item, tags, false);
      }
      this.reloadActiveTab();
})).build();
  }

  handleNewTab(event) {
    switch ((event.getOp() - 1)) {
      case (typeof NEWTAB_OP_NEW_TAB === 'undefined' ? null : NEWTAB_OP_NEW_TAB):
      case (typeof NEWTAB_OP_IMPORT_TAB === 'undefined' ? null : NEWTAB_OP_IMPORT_TAB):
      case (typeof NEWTAB_OP_OPEN_TAB_MENU === 'undefined' ? null : NEWTAB_OP_OPEN_TAB_MENU):
    }
  }

  importTag(dataIter) {
    let name = dataIter.next();
    if (__eq("banktags", name))
    {
      dataIter.next();
      (name = dataIter.next());
    }
    let sb = new StringBuilder();
    for (const c of name.toCharArray())
    {
      if (TabInterface.FILTERED_CHARS.test(c))
      {
        sb.append(c);
      }
    }
    if ((sb.length == 0))
    {
      return null;
    }
    (name = sb.toString());
    let tab = this.tabManager.load(name);
    tab.setIconItemId(Integer.parseInt(dataIter.next()));
    while (dataIter.hasNext())
    {
      let token = dataIter.next();
      if (__eq("layout", token))
      {
        break;
      }
      let itemId = Integer.parseInt(token);
      this.tagManager.addTag(itemId, name, (itemId < 0));
    }
    if (dataIter.hasNext())
    {
      let l = new Layout(name);
      while (dataIter.hasNext())
      {
        let idx = Integer.parseInt(dataIter.next());
        let itemId = Integer.parseInt(dataIter.next());
        l.setItemAtPos(itemId, idx);
        this.tagManager.addTag(itemId, name, false);
      }
      this.layoutManager.saveLayout(l);
    }
    return tab;
  }

  importBtlTag(dataIter) {
    let header = dataIter.next();
    let name = header.substring("banktaglayoutsplugin:".length);
    let sb = new StringBuilder();
    for (const c of name.toCharArray())
    {
      if (TabInterface.FILTERED_CHARS.test(c))
      {
        sb.append(c);
      }
    }
    if ((sb.length == 0))
    {
      return null;
    }
    (name = sb.toString());
    let tab = this.tabManager.load(name);
    let l = new Layout(name);
    while (dataIter.hasNext())
    {
      let token = dataIter.next();
      if (token.startsWith("banktag:"))
      {
        break;
      }
      let s = token.split(":");
      let itemId = Integer.parseInt(s[0]);
      let idx = Integer.parseInt(s[1]);
      l.setItemAtPos(itemId, idx);
    }
    tab.setIconItemId(Integer.parseInt(dataIter.next()));
    while (dataIter.hasNext())
    {
      let token = dataIter.next();
      let itemId = Integer.parseInt(token);
      this.tagManager.addTag(itemId, name, (itemId < 0));
    }
    this.layoutManager.saveLayout(l);
    return tab;
  }

  opTagTab(event) {
    switch ((event.getOp() - 1)) {
      case (typeof TAB_OP_OPEN_TAG === 'undefined' ? null : TAB_OP_OPEN_TAG):
      case (typeof TAB_OP_CHANGE_ICON === 'undefined' ? null : TAB_OP_CHANGE_ICON):
      case (typeof TAB_OP_LAYOUT === 'undefined' ? null : TAB_OP_LAYOUT):
      case (typeof TAB_OP_DELETE_TAB === 'undefined' ? null : TAB_OP_DELETE_TAB):
      case (typeof TAB_OP_EXPORT_TAB === 'undefined' ? null : TAB_OP_EXPORT_TAB):
      case (typeof TAB_OP_RENAME_TAB === 'undefined' ? null : TAB_OP_RENAME_TAB):
    }
  }

  onMenuEntryAdded(event) {
    if (((((this.activeOptions & BankTagsService.OPTION_ALLOW_MODIFICATIONS) != 0) && (event.getActionParam1() == InterfaceID.Bankmain.ITEMS)) && (__eq(event.getOption(), "Examine") || (__eq(event.getOption(), "Withdraw-All-but-1") && (!this.client.getItemContainer(InventoryID.BANK).contains(event.getItemId()))))))
    {
      let index = (__eq(event.getOption(), "Examine") ? (-1) : (-2));
      if ((this.activeLayout != null))
      {
        this.client.createMenuEntry(index).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(event.getTarget()).setOption(TabInterface.DUPLICATE_ITEM).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).setItemId(event.getItemId()).onClick(__mref(this, "opDuplicateItem"));
      }
      if (((this.activeLayout != null) && (this.activeLayout.count(this.itemManager.canonicalize(event.getItemId())) > 1)))
      {
        this.client.createMenuEntry(index).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(event.getTarget()).setOption(TabInterface.REMOVE_LAYOUT).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).onClick(__mref(this, "opRemoveLayout"));
      }
      else
      {
        let hidden = this.tagManager.isHidden(this.activeTag);
        this.client.createMenuEntry((-1)).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(event.getTarget()).setOption((((!hidden) && ((this.activeOptions & BankTagsService.OPTION_HIDE_TAG_NAME) == 0)) ? (((TabInterface.REMOVE_TAG + " (") + this.activeTag) + ")") : TabInterface.REMOVE_TAG)).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).setItemId(event.getItemId()).onClick((e) => {
          let itemId = e.getItemId();
          if ((this.activeLayout != null))
          {
            this.activeLayout.removeItem(itemId);
            this.layoutManager.saveLayout(this.activeLayout);
          }
          this.tagManager.removeTag(itemId, this.activeTag);
          this.bankSearch.layoutBank();
});
      }
    }
    else
    if ((((this.activeTag != null) && (event.getActionParam1() == InterfaceID.Bankmain.ITEMS)) && __eq(event.getOption(), TabInterface.DUPLICATE_ITEM)))
    {
      event.getMenuEntry().setType(MenuAction.RUNELITE_LOW_PRIORITY);
      event.getMenuEntry().onClick(__mref(this, "opDuplicateItem"));
    }
    if ((((this.activeTag != null) && (event.getActionParam1() == InterfaceID.Bankmain.ITEMS)) && __eq(event.getOption(), TabInterface.REMOVE_LAYOUT)))
    {
      event.getMenuEntry().setType(MenuAction.RUNELITE_LOW_PRIORITY);
      event.getMenuEntry().onClick(__mref(this, "opRemoveLayout"));
    }
    else
    if (((event.getActionParam1() == InterfaceID.Bankmain.DEPOSITINV) && __eq(event.getOption(), "Deposit inventory")))
    {
      this.createMenuEntry(event, TabInterface.TAG_INVENTORY, event.getTarget());
      if ((((this.activeTag != null) && (!this.tagManager.isHidden(this.activeTag))) && ((this.activeOptions & (BankTagsService.OPTION_ALLOW_MODIFICATIONS | BankTagsService.OPTION_HIDE_TAG_NAME)) == BankTagsService.OPTION_ALLOW_MODIFICATIONS)))
      {
        this.createMenuEntry(event, TabInterface.TAG_INVENTORY, ColorUtil.wrapWithColorTag(this.activeTag, TabInterface.HILIGHT_COLOR));
      }
    }
    else
    if (((event.getActionParam1() == InterfaceID.Bankmain.DEPOSITWORN) && __eq(event.getOption(), "Deposit worn items")))
    {
      this.createMenuEntry(event, TabInterface.TAG_GEAR, event.getTarget());
      if ((((this.activeTag != null) && (!this.tagManager.isHidden(this.activeTag))) && ((this.activeOptions & (BankTagsService.OPTION_ALLOW_MODIFICATIONS | BankTagsService.OPTION_HIDE_TAG_NAME)) == BankTagsService.OPTION_ALLOW_MODIFICATIONS)))
      {
        this.createMenuEntry(event, TabInterface.TAG_GEAR, ColorUtil.wrapWithColorTag(this.activeTag, TabInterface.HILIGHT_COLOR));
      }
    }
    this.layoutManager.onMenuEntryAdded(event, this);
  }

  opDuplicateItem(e) {
    let id = this.itemManager.canonicalize(e.getItemId());
    TabInterface.log.debug("Duplicate item {} at {}", this.itemManager.getItemComposition(id).getName(), e.getParam0());
    this.activeLayout.addItemAfter(id, e.getParam0());
    this.layoutManager.saveLayout(this.activeLayout);
    this.bankSearch.layoutBank();
  }

  opRemoveLayout(e) {
    this.activeLayout.removeItemAtPos(e.getParam0());
    this.layoutManager.saveLayout(this.activeLayout);
    this.bankSearch.layoutBank();
  }

  onMenuOptionClicked(event) {
    if (((((this.chatboxPanelManager.getCurrentInput() != null) && (event.getWidget() != null)) && (!__eq(event.getMenuOption(), TabInterface.SCROLL_UP))) && (!__eq(event.getMenuOption(), TabInterface.SCROLL_DOWN))))
    {
      let interfaceId = WidgetUtil.componentToInterface(event.getWidget().getId());
      if (((((interfaceId == InterfaceID.BANKMAIN) || (interfaceId == InterfaceID.BANKSIDE)) || (interfaceId == InterfaceID.SHARED_BANK)) || (interfaceId == InterfaceID.SHARED_BANK_SIDE)))
      {
        this.chatboxPanelManager.close();
      }
    }
    let menuEntry = event.getMenuEntry();
    if (((event.getMenuOption().startsWith("View tab") || __eq(event.getMenuOption(), "View all items")) || ((menuEntry.getType() == MenuAction.CC_OP) && (menuEntry.getParam1() == InterfaceID.Bankmain.POTIONSTORE_BUTTON))))
    {
      this.closeTag(false);
    }
    else
    if (((event.getMenuAction() == MenuAction.RUNELITE) && (((event.getParam1() == InterfaceID.Bankmain.DEPOSITINV) && __eq(event.getMenuOption(), TabInterface.TAG_INVENTORY)) || ((event.getParam1() == InterfaceID.Bankmain.DEPOSITWORN) && __eq(event.getMenuOption(), TabInterface.TAG_GEAR)))))
    {
      this.handleDeposit(event, (event.getParam1() == InterfaceID.Bankmain.DEPOSITINV));
    }
    this.layoutManager.onMenuOptionClicked(event);
  }

  onWidgetDrag(event) {
    if ((!this.enabled))
    {
      return;
    }
    let draggedOn = this.client.getDraggedOnWidget();
    let draggedWidget = this.client.getDraggedWidget();
    if ((((draggedWidget.getId() == InterfaceID.Bankmain.ITEMS) && (this.activeTag != null)) && (((this.activeLayout == null) && this.config.preventTagTabDrags()) || ((this.activeOptions & BankTagsService.OPTION_ALLOW_MODIFICATIONS) == 0))))
    {
      this.client.setDraggedOnWidget(null);
    }
    let shiftDown = this.client.isKeyPressed(KeyCode.KC_SHIFT);
    if ((draggedOn == null))
    {
      return;
    }
    if ((this.client.getMouseCurrentButton() == 0))
    {
      if ((((((!this.tagTabActive) && (draggedWidget.getId() == InterfaceID.Bankmain.ITEMS)) && (draggedWidget.getItemId() != (-1))) && (draggedOn.getParent() == this.parent)) && (draggedOn.getIndex() >= TabInterface.TAGTAB_CHILD_OFFSET)))
      {
        TabInterface.log.debug("Dragged {} to tab {}", draggedWidget.getItemId(), Text.removeTags(draggedOn.getName()));
        this.tagManager.addTag(draggedWidget.getItemId(), draggedOn.getName(), shiftDown);
        this.reloadActiveTab();
      }
      else
      if ((((this.tagTabActive && (draggedWidget.getId() == InterfaceID.Bankmain.ITEMS)) && (draggedOn.getId() == InterfaceID.Bankmain.ITEMS)) || ((((draggedWidget.getParent() == this.parent) && (draggedOn.getParent() == this.parent)) && (draggedWidget.getIndex() >= TabInterface.TAGTAB_CHILD_OFFSET)) && (draggedOn.getIndex() >= TabInterface.TAGTAB_CHILD_OFFSET))))
      {
        TabInterface.log.debug("Reorder tag tab {} <-> {}", draggedWidget, draggedOn);
        this.moveTagTab(draggedWidget, draggedOn);
      }
      else
      {
        this.rebuildTabs();
      }
    }
    else
    if ((draggedWidget.getItemId() != (-1)))
    {
      let entries = this.client.getMenuEntries();
      if ((entries.length > 0))
      {
        let entry = entries[(entries.length - 1)];
        if ((((draggedWidget.getItemId() > 0) && __eq(entry.getOption(), TabInterface.VIEW_TAB)) && (draggedOn.getId() != draggedWidget.getId())))
        {
          entry.setOption(((TAG_SEARCH + Text.removeTags(entry.getTarget())) + (shiftDown ? VAR_TAG_SUFFIX : "")));
          entry.setTarget(draggedWidget.getName());
        }
        if (__eq(entry.getOption(), TabInterface.SCROLL_UP))
        {
          this.scrollTick((-1));
        }
        else
        if (__eq(entry.getOption(), TabInterface.SCROLL_DOWN))
        {
          this.scrollTick(1);
        }
      }
    }
  }

  moveTagTab(source, dest) {
    if (Strings.isNullOrEmpty(dest.getName()))
    {
      return;
    }
    if ((this.client.getVarbitValue(VarbitID.BANK_INSERTMODE) == 0))
    {
      this.tabManager.swap(source.getName(), dest.getName());
    }
    else
    {
      this.tabManager.insert(source.getName(), dest.getName());
    }
    this.tabManager.save();
    this.rebuildTabs();
    this.rebuildTagTabTab();
  }

  addTabActions(tab, w) {
    w.setAction(TabInterface.TAB_OP_OPEN_TAG, TabInterface.VIEW_TAB);
    w.setAction(TabInterface.TAB_OP_CHANGE_ICON, TabInterface.CHANGE_ICON);
    if ((!__eq(TabInterface.TAGTABS, tab.getTag())))
    {
      let layout = this.layoutManager.loadLayout(tab.getTag());
      w.setAction(TabInterface.TAB_OP_LAYOUT, ((layout != null) ? TabInterface.DISABLE_LAYOUT : TabInterface.ENABLE_LAYOUT));
    }
    w.setAction(TabInterface.TAB_OP_EXPORT_TAB, TabInterface.EXPORT_TAB);
    w.setAction(TabInterface.TAB_OP_RENAME_TAB, TabInterface.RENAME_TAB);
    w.setAction(TabInterface.TAB_OP_DELETE_TAB, TabInterface.REMOVE_TAB);
    w.setHasListener(true);
    w.setOnOpListener(__mref(this, "opTagTab"));
  }

  addTabOptions(w) {
    let clickmask = w.getClickMask();
    (clickmask |= WidgetConfig.DRAG);
    (clickmask |= WidgetConfig.DRAG_ON);
    w.setClickMask(clickmask);
    w.setDragDeadTime(5);
    w.setDragDeadZone(5);
    w.setItemQuantity(10000);
    w.setItemQuantityMode(ItemQuantityMode.NEVER);
  }

  loadTab(tag) {
    let tagTab = this.tabManager.load(tag);
    this.tabManager.add(tagTab);
  }

  deleteTab(tag) {
    if (__eq(tag, this.activeTag))
    {
      this.closeTag(true);
    }
    this.tabManager.remove(tag);
    this.tabManager.save();
    this.layoutManager.removeLayout(tag);
    this.repositionButtons();
    this.rebuildTabs();
    this.rebuildTagTabTab();
    this.scrollTab(0);
  }

  renameTab(oldTag) {
    this.chatboxPanelManager.openTextInput((("Enter new tag name for tag \"" + oldTag) + "\":")).addCharValidator(TabInterface.FILTERED_CHARS).onDone((newTag) => this.clientThread.invoke(() => {
      if (((!Strings.isNullOrEmpty(newTag)) && (!__eqIgnoreCase(newTag, oldTag))))
      {
        if ((this.tabManager.find(newTag) == null))
        {
          let tagTab = this.tabManager.find(oldTag);
          let layout = this.layoutManager.loadLayout(oldTag);
          this.tabManager.remove(oldTag);
          this.layoutManager.removeLayout(oldTag);
          tagTab.setTag(newTag);
          this.tabManager.add(tagTab);
          this.tabManager.save();
          if (__eq(this.activeTag, oldTag))
          {
            (this.activeTag = newTag);
          }
          if ((layout != null))
          {
            let newLayout = new Layout(newTag, layout.getLayout());
            this.layoutManager.saveLayout(newLayout);
          }
          this.tagManager.renameTag(oldTag, newTag);
          this.rebuildTabs();
          this.rebuildTagTabTab();
          this.reloadActiveTab();
        }
        else
        {
          this.chatboxPanelManager.openTextMenuInput("The specified bank tag already exists.").option((("1. Merge into existing tag \"" + newTag) + "\"."), () => this.clientThread.invoke(() => {
            this.tagManager.renameTag(oldTag, newTag);
            this.deleteTab(oldTag);
            if (__eq(oldTag, this.activeTag))
            {
              this.plugin.openBankTag(newTag);
            }
            else
            {
              this.reloadActiveTab();
            }
  })).option("2. Choose a different name.", () => this.clientThread.invoke(() => this.renameTab(oldTag))).build();
        }
      }
})).build();
  }

  scrollTick(direction) {
    if ((this.startScroll.until(Instant.now(), ChronoUnit.MILLIS) >= TabInterface.SCROLL_TICK))
    {
      (this.startScroll = Instant.now());
      this.scrollTab(direction);
    }
  }

  scrollTab(d) {
    (this.tabScrollOffset += d);
    let maxScroll = (this.tabManager.size() - this.tabCount);
    if ((this.tabScrollOffset > maxScroll))
    {
      (this.tabScrollOffset = maxScroll);
    }
    if ((this.tabScrollOffset < 0))
    {
      (this.tabScrollOffset = 0);
    }
    this.config.position(this.tabScrollOffset);
    this.layoutTabs();
  }

  openTag(tag, layout, options, relayout) {
    (this.activeTag = tag);
    (this.activeLayout = layout);
    (this.activeOptions = options);
    (this.tagTabActive = __eq(TabInterface.TAGTABS, tag));
    this.config.tab(tag);
    if (relayout)
    {
      this.bankSearch.reset(true);
    }
  }

  closeTag(relayout) {
    (this.activeTag = null);
    (this.activeLayout = null);
    (this.activeOptions = 0);
    (this.tagTabActive = false);
    this.plugin.openTag(null, null);
    this.config.tab("");
    if (relayout)
    {
      this.bankSearch.reset(true);
    }
  }

  reloadActiveTab() {
    if ((this.activeTag != null))
    {
      this.plugin.openBankTag(this.activeTag);
    }
  }

  repositionButtons() {
    let height = (this.parent.getHeight() - TabInterface.BANK_BOTTOM_OFFSET);
    let widget = this.client.getWidget(InterfaceID.Bankmain.INCINERATOR_TARGET);
    if (((widget != null) && (!widget.isHidden())))
    {
      (height = Math.min(height, widget.getRelativeY()));
    }
    (widget = this.client.getWidget(InterfaceID.Bankmain.POPUP_BUTTON_OUT));
    if (((widget != null) && (!widget.isHidden())))
    {
      (height = Math.min(height, widget.getRelativeY()));
    }
    let popupTab = this.client.getWidget(InterfaceID.Bankmain.STORAGE_POPUP_TAB);
    if (((popupTab != null) && (!popupTab.isHidden())))
    {
      (widget = this.client.getWidget(InterfaceID.Bankmain.GIM_STORAGE));
      if (((widget != null) && (!widget.isHidden())))
      {
        (height = Math.min(height, (popupTab.getRelativeY() + widget.getRelativeY())));
      }
      (widget = this.client.getWidget(InterfaceID.Bankmain.POTIONSTORE_BUTTON));
      if (((widget != null) && (!widget.isHidden())))
      {
        (height = Math.min(height, (popupTab.getRelativeY() + widget.getRelativeY())));
      }
    }
    this.scrollComponent.setOriginalY((41 + TabInterface.BUTTON_HEIGHT));
    this.scrollComponent.setOriginalWidth((TabInterface.TAB_WIDTH + (TabInterface.MARGIN * 2)));
    let tabLayerHeight = height;
    (-this.scrollComponent.getOriginalY());
    (-TabInterface.BUTTON_HEIGHT);
    (this.tabCount = (Math.trunc(tabLayerHeight / (TabInterface.TAB_HEIGHT + TabInterface.MARGIN))));
    this.scrollComponent.setOriginalHeight((this.tabCount * (TabInterface.TAB_HEIGHT + TabInterface.MARGIN)));
    this.scrollComponent.revalidate();
    this.upButton.setOriginalY(41);
    this.upButton.revalidate();
    this.downButton.setOriginalY((((41 + TabInterface.BUTTON_HEIGHT) + (this.tabCount * (TabInterface.TAB_HEIGHT + TabInterface.MARGIN))) + TabInterface.MARGIN));
    this.downButton.revalidate();
  }

  rebuildTabs() {
    this.parent.setChildren(Arrays.copyOf(this.parent.getChildren(), TabInterface.TAGTAB_CHILD_OFFSET));
    let tabs = this.tabManager.getTabs();
    for (const tab of tabs)
    {
      let background = this.createGraphic(this.parent, ColorUtil.wrapWithColorTag(tab.getTag(), TabInterface.HILIGHT_COLOR), (__eq(tab.getTag(), this.activeTag) ? TabSprites.TAB_BACKGROUND_ACTIVE : TabSprites.TAB_BACKGROUND).getSpriteId(), (-1), TabInterface.TAB_WIDTH, TabInterface.TAB_HEIGHT, TabInterface.MARGIN, (-1));
      this.addTabActions(tab, background);
      let icon = this.createGraphic(this.parent, ColorUtil.wrapWithColorTag(tab.getTag(), TabInterface.HILIGHT_COLOR), (-1), tab.getIconItemId(), Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT, (TabInterface.MARGIN + 3), (-1));
      this.addTabOptions(icon);
    }
    this.layoutTabs();
  }

  layoutTabs() {
    let children = this.parent.getChildren();
    let draggedWidget = this.client.getDraggedWidget();
    for (let i = TabInterface.TAGTAB_CHILD_OFFSET; (i < children.length); (i++))
    {
      let child = children[i];
      if ((draggedWidget != child))
      {
        child.setHidden(true);
      }
    }
    let y = this.scrollComponent.getOriginalY();
    (y += TabInterface.MARGIN);
    for (let i = this.tabScrollOffset; (((i < (this.tabScrollOffset + this.tabCount)) && (((i * 2) + 1) < (children.length - TabInterface.TAGTAB_CHILD_OFFSET))) && (children[(TabInterface.TAGTAB_CHILD_OFFSET + (i * 2))] != null)); (i++))
    {
      let background = children[(TabInterface.TAGTAB_CHILD_OFFSET + (i * 2))];
      background.setOriginalY(y);
      background.setHidden(false);
      background.revalidate();
      let icon = children[((TabInterface.TAGTAB_CHILD_OFFSET + (i * 2)) + 1)];
      icon.setOriginalY((y + 4));
      icon.setHidden(false);
      icon.revalidate();
      (y += (TabInterface.TAB_HEIGHT + TabInterface.MARGIN));
    }
  }

  rebuildTagTabTab() {
    let itemX = TabInterface.BANK_ITEM_START_X;
    let itemY = TabInterface.BANK_ITEM_START_Y;
    let rowIndex = 0;
    let parent = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    if ((this.tagTabFirstChildIdx == (-1)))
    {
      (this.tagTabFirstChildIdx = parent.getChildren().length);
    }
    let idx = this.tagTabFirstChildIdx;
    let w;
    while (((w = parent.getChild((idx++))) != null))
    {
      w.setHidden(true);
    }
    if ((!this.tagTabActive))
    {
      return 0;
    }
    (idx = this.tagTabFirstChildIdx);
    for (const tagTab of this.tabManager.getTabs())
    {
      let menu = parent.getChild((idx++));
      if ((menu == null))
      {
        (menu = parent.createChild((-1), WidgetType.GRAPHIC));
        menu.setOriginalWidth(TabInterface.BANK_ITEM_WIDTH);
        menu.setOriginalHeight(TabInterface.BANK_ITEM_HEIGHT);
      }
      menu.setHidden(false);
      menu.setOriginalX(itemX);
      menu.setOriginalY(itemY);
      menu.setName(ColorUtil.wrapWithColorTag(tagTab.getTag(), TabInterface.HILIGHT_COLOR));
      menu.setItemId(tagTab.getIconItemId());
      menu.setItemQuantity((-1));
      menu.setBorderType(1);
      this.addTabActions(tagTab, menu);
      this.addTabOptions(menu);
      menu.revalidate();
      (rowIndex++);
      if ((rowIndex == TabInterface.BANK_ITEMS_PER_ROW))
      {
        (itemX = TabInterface.BANK_ITEM_START_X);
        (itemY += (TabInterface.BANK_ITEM_Y_PADDING + TabInterface.BANK_ITEM_HEIGHT));
        (rowIndex = 0);
      }
      else
      {
        (itemX += (TabInterface.BANK_ITEM_X_PADDING + TabInterface.BANK_ITEM_WIDTH));
      }
    }
    return (itemY + TabInterface.BANK_ITEM_HEIGHT);
  }

  hideBank() {
    let parent = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    for (const w of parent.getChildren())
    {
      w.setHidden(true);
    }
  }

  createGraphic(container, name, spriteId, itemId, width, height, x, y) {
    let widget = container.createChild((-1), WidgetType.GRAPHIC);
    widget.setOriginalWidth(width);
    widget.setOriginalHeight(height);
    widget.setOriginalX(x);
    widget.setOriginalY(y);
    widget.setSpriteId(spriteId);
    if ((itemId > (-1)))
    {
      widget.setItemId(itemId);
      widget.setItemQuantity((-1));
      widget.setBorderType(1);
    }
    widget.setName(name);
    widget.revalidate();
    return widget;
  }

  createMenuEntry(event, option, target) {
    this.client.createMenuEntry((-1)).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(target).setOption(option).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier());
  }

  sendChatMessage(message) {
    this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
  }

}

export const FILTERED_CHARS = TabInterface.FILTERED_CHARS;
export const DUPLICATE_ITEM = TabInterface.DUPLICATE_ITEM;
export const REMOVE_LAYOUT = TabInterface.REMOVE_LAYOUT;

