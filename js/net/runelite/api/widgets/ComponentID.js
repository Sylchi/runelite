import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { InterfaceID } from '../gameval/InterfaceID.js';

export class ComponentID {
  static __f_ACHIEVEMENT_DIARY_CONTAINER_done = false;
  static get ACHIEVEMENT_DIARY_CONTAINER() {
    if (!ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER_done) { ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER_done = true; ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER = InterfaceID.AreaTask.TASKBOX; }
    return ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER;
  }
  static set ACHIEVEMENT_DIARY_CONTAINER(v) { ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER = v; ComponentID.__f_ACHIEVEMENT_DIARY_CONTAINER_done = true; }
  static __f_ACHIEVEMENT_DIARY_SCROLL_TEXT_done = false;
  static get ACHIEVEMENT_DIARY_SCROLL_TEXT() {
    if (!ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT_done) { ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT_done = true; ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT = InterfaceID.Journalscroll.TEXTLAYER; }
    return ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT;
  }
  static set ACHIEVEMENT_DIARY_SCROLL_TEXT(v) { ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT = v; ComponentID.__f_ACHIEVEMENT_DIARY_SCROLL_TEXT_done = true; }
  static __f_ADVENTURE_LOG_CONTAINER_done = false;
  static get ADVENTURE_LOG_CONTAINER() {
    if (!ComponentID.__f_ADVENTURE_LOG_CONTAINER_done) { ComponentID.__f_ADVENTURE_LOG_CONTAINER_done = true; ComponentID.__f_ADVENTURE_LOG_CONTAINER = InterfaceID.Menu.LJ_LAYER2; }
    return ComponentID.__f_ADVENTURE_LOG_CONTAINER;
  }
  static set ADVENTURE_LOG_CONTAINER(v) { ComponentID.__f_ADVENTURE_LOG_CONTAINER = v; ComponentID.__f_ADVENTURE_LOG_CONTAINER_done = true; }
  static __f_BANK_CONTAINER_done = false;
  static get BANK_CONTAINER() {
    if (!ComponentID.__f_BANK_CONTAINER_done) { ComponentID.__f_BANK_CONTAINER_done = true; ComponentID.__f_BANK_CONTAINER = InterfaceID.Bankmain.UNIVERSE; }
    return ComponentID.__f_BANK_CONTAINER;
  }
  static set BANK_CONTAINER(v) { ComponentID.__f_BANK_CONTAINER = v; ComponentID.__f_BANK_CONTAINER_done = true; }
  static __f_BANK_CONTENT_CONTAINER_done = false;
  static get BANK_CONTENT_CONTAINER() {
    if (!ComponentID.__f_BANK_CONTENT_CONTAINER_done) { ComponentID.__f_BANK_CONTENT_CONTAINER_done = true; ComponentID.__f_BANK_CONTENT_CONTAINER = InterfaceID.Bankmain.ITEMS_CONTAINER; }
    return ComponentID.__f_BANK_CONTENT_CONTAINER;
  }
  static set BANK_CONTENT_CONTAINER(v) { ComponentID.__f_BANK_CONTENT_CONTAINER = v; ComponentID.__f_BANK_CONTENT_CONTAINER_done = true; }
  static __f_BANK_DEPOSIT_EQUIPMENT_done = false;
  static get BANK_DEPOSIT_EQUIPMENT() {
    if (!ComponentID.__f_BANK_DEPOSIT_EQUIPMENT_done) { ComponentID.__f_BANK_DEPOSIT_EQUIPMENT_done = true; ComponentID.__f_BANK_DEPOSIT_EQUIPMENT = InterfaceID.Bankmain.HORIZONTAL_LINE; }
    return ComponentID.__f_BANK_DEPOSIT_EQUIPMENT;
  }
  static set BANK_DEPOSIT_EQUIPMENT(v) { ComponentID.__f_BANK_DEPOSIT_EQUIPMENT = v; ComponentID.__f_BANK_DEPOSIT_EQUIPMENT_done = true; }
  static __f_BANK_DEPOSIT_INVENTORY_done = false;
  static get BANK_DEPOSIT_INVENTORY() {
    if (!ComponentID.__f_BANK_DEPOSIT_INVENTORY_done) { ComponentID.__f_BANK_DEPOSIT_INVENTORY_done = true; ComponentID.__f_BANK_DEPOSIT_INVENTORY = InterfaceID.Bankmain.DEPOSITWORN; }
    return ComponentID.__f_BANK_DEPOSIT_INVENTORY;
  }
  static set BANK_DEPOSIT_INVENTORY(v) { ComponentID.__f_BANK_DEPOSIT_INVENTORY = v; ComponentID.__f_BANK_DEPOSIT_INVENTORY_done = true; }
  static __f_BANK_EQUIPMENT_PARENT_done = false;
  static get BANK_EQUIPMENT_PARENT() {
    if (!ComponentID.__f_BANK_EQUIPMENT_PARENT_done) { ComponentID.__f_BANK_EQUIPMENT_PARENT_done = true; ComponentID.__f_BANK_EQUIPMENT_PARENT = InterfaceID.Bankmain.WORNITEMS_CONTAINER; }
    return ComponentID.__f_BANK_EQUIPMENT_PARENT;
  }
  static set BANK_EQUIPMENT_PARENT(v) { ComponentID.__f_BANK_EQUIPMENT_PARENT = v; ComponentID.__f_BANK_EQUIPMENT_PARENT_done = true; }
  static __f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER_done = false;
  static get BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER() {
    if (!ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER_done) { ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER_done = true; ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER = InterfaceID.Bankside.WORNOPS; }
    return ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER;
  }
  static set BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER(v) { ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER = v; ComponentID.__f_BANK_INVENTORY_EQUIPMENT_ITEM_CONTAINER_done = true; }
  static __f_BANK_INVENTORY_ITEM_CONTAINER_done = false;
  static get BANK_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER = InterfaceID.Bankside.ITEMS; }
    return ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER;
  }
  static set BANK_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_BANK_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_BANK_ITEM_CONTAINER_done = false;
  static get BANK_ITEM_CONTAINER() {
    if (!ComponentID.__f_BANK_ITEM_CONTAINER_done) { ComponentID.__f_BANK_ITEM_CONTAINER_done = true; ComponentID.__f_BANK_ITEM_CONTAINER = InterfaceID.Bankmain.ITEMS; }
    return ComponentID.__f_BANK_ITEM_CONTAINER;
  }
  static set BANK_ITEM_CONTAINER(v) { ComponentID.__f_BANK_ITEM_CONTAINER = v; ComponentID.__f_BANK_ITEM_CONTAINER_done = true; }
  static __f_BANK_PIN_CONTAINER_done = false;
  static get BANK_PIN_CONTAINER() {
    if (!ComponentID.__f_BANK_PIN_CONTAINER_done) { ComponentID.__f_BANK_PIN_CONTAINER_done = true; ComponentID.__f_BANK_PIN_CONTAINER = InterfaceID.BankpinKeypad.UNIVERSE; }
    return ComponentID.__f_BANK_PIN_CONTAINER;
  }
  static set BANK_PIN_CONTAINER(v) { ComponentID.__f_BANK_PIN_CONTAINER = v; ComponentID.__f_BANK_PIN_CONTAINER_done = true; }
  static __f_BANK_POPUP_done = false;
  static get BANK_POPUP() {
    if (!ComponentID.__f_BANK_POPUP_done) { ComponentID.__f_BANK_POPUP_done = true; ComponentID.__f_BANK_POPUP = InterfaceID.Bankmain.POPUP; }
    return ComponentID.__f_BANK_POPUP;
  }
  static set BANK_POPUP(v) { ComponentID.__f_BANK_POPUP = v; ComponentID.__f_BANK_POPUP_done = true; }
  static __f_BANK_POTIONSTORE_CONTENT_done = false;
  static get BANK_POTIONSTORE_CONTENT() {
    if (!ComponentID.__f_BANK_POTIONSTORE_CONTENT_done) { ComponentID.__f_BANK_POTIONSTORE_CONTENT_done = true; ComponentID.__f_BANK_POTIONSTORE_CONTENT = InterfaceID.Bankmain.POTIONSTORE_ITEMS; }
    return ComponentID.__f_BANK_POTIONSTORE_CONTENT;
  }
  static set BANK_POTIONSTORE_CONTENT(v) { ComponentID.__f_BANK_POTIONSTORE_CONTENT = v; ComponentID.__f_BANK_POTIONSTORE_CONTENT_done = true; }
  static __f_BANK_SCROLLBAR_done = false;
  static get BANK_SCROLLBAR() {
    if (!ComponentID.__f_BANK_SCROLLBAR_done) { ComponentID.__f_BANK_SCROLLBAR_done = true; ComponentID.__f_BANK_SCROLLBAR = InterfaceID.Bankmain.SCROLLBAR; }
    return ComponentID.__f_BANK_SCROLLBAR;
  }
  static set BANK_SCROLLBAR(v) { ComponentID.__f_BANK_SCROLLBAR = v; ComponentID.__f_BANK_SCROLLBAR_done = true; }
  static __f_BANK_TAB_CONTAINER_done = false;
  static get BANK_TAB_CONTAINER() {
    if (!ComponentID.__f_BANK_TAB_CONTAINER_done) { ComponentID.__f_BANK_TAB_CONTAINER_done = true; ComponentID.__f_BANK_TAB_CONTAINER = InterfaceID.Bankmain.TABS; }
    return ComponentID.__f_BANK_TAB_CONTAINER;
  }
  static set BANK_TAB_CONTAINER(v) { ComponentID.__f_BANK_TAB_CONTAINER = v; ComponentID.__f_BANK_TAB_CONTAINER_done = true; }
  static __f_BANK_TITLE_BAR_done = false;
  static get BANK_TITLE_BAR() {
    if (!ComponentID.__f_BANK_TITLE_BAR_done) { ComponentID.__f_BANK_TITLE_BAR_done = true; ComponentID.__f_BANK_TITLE_BAR = InterfaceID.Bankmain.TITLE; }
    return ComponentID.__f_BANK_TITLE_BAR;
  }
  static set BANK_TITLE_BAR(v) { ComponentID.__f_BANK_TITLE_BAR = v; ComponentID.__f_BANK_TITLE_BAR_done = true; }
  static __f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER_done = false;
  static get CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER() {
    if (!ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER_done) { ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER_done = true; ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER = InterfaceID.RaidsStoragePrivate.ITEMS; }
    return ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER;
  }
  static set CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER(v) { ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER = v; ComponentID.__f_CHAMBERS_OF_XERIC_STORAGE_UNIT_PRIVATE_ITEM_CONTAINER_done = true; }
  static __f_CHARACTER_SUMMARY_CONTAINER_done = false;
  static get CHARACTER_SUMMARY_CONTAINER() {
    if (!ComponentID.__f_CHARACTER_SUMMARY_CONTAINER_done) { ComponentID.__f_CHARACTER_SUMMARY_CONTAINER_done = true; ComponentID.__f_CHARACTER_SUMMARY_CONTAINER = InterfaceID.AccountSummarySidepanel.SUMMARY_CONTENTS; }
    return ComponentID.__f_CHARACTER_SUMMARY_CONTAINER;
  }
  static set CHARACTER_SUMMARY_CONTAINER(v) { ComponentID.__f_CHARACTER_SUMMARY_CONTAINER = v; ComponentID.__f_CHARACTER_SUMMARY_CONTAINER_done = true; }
  static __f_CHATBOX_BUTTONS_done = false;
  static get CHATBOX_BUTTONS() {
    if (!ComponentID.__f_CHATBOX_BUTTONS_done) { ComponentID.__f_CHATBOX_BUTTONS_done = true; ComponentID.__f_CHATBOX_BUTTONS = InterfaceID.Chatbox.CONTROLS; }
    return ComponentID.__f_CHATBOX_BUTTONS;
  }
  static set CHATBOX_BUTTONS(v) { ComponentID.__f_CHATBOX_BUTTONS = v; ComponentID.__f_CHATBOX_BUTTONS_done = true; }
  static __f_CHATBOX_CONTAINER_done = false;
  static get CHATBOX_CONTAINER() {
    if (!ComponentID.__f_CHATBOX_CONTAINER_done) { ComponentID.__f_CHATBOX_CONTAINER_done = true; ComponentID.__f_CHATBOX_CONTAINER = InterfaceID.Chatbox.MES_LAYER; }
    return ComponentID.__f_CHATBOX_CONTAINER;
  }
  static set CHATBOX_CONTAINER(v) { ComponentID.__f_CHATBOX_CONTAINER = v; ComponentID.__f_CHATBOX_CONTAINER_done = true; }
  static __f_CHATBOX_FIRST_MESSAGE_done = false;
  static get CHATBOX_FIRST_MESSAGE() {
    if (!ComponentID.__f_CHATBOX_FIRST_MESSAGE_done) { ComponentID.__f_CHATBOX_FIRST_MESSAGE_done = true; ComponentID.__f_CHATBOX_FIRST_MESSAGE = InterfaceID.Chatbox.LINE0; }
    return ComponentID.__f_CHATBOX_FIRST_MESSAGE;
  }
  static set CHATBOX_FIRST_MESSAGE(v) { ComponentID.__f_CHATBOX_FIRST_MESSAGE = v; ComponentID.__f_CHATBOX_FIRST_MESSAGE_done = true; }
  static __f_CHATBOX_FRAME_done = false;
  static get CHATBOX_FRAME() {
    if (!ComponentID.__f_CHATBOX_FRAME_done) { ComponentID.__f_CHATBOX_FRAME_done = true; ComponentID.__f_CHATBOX_FRAME = InterfaceID.Chatbox.CHATAREA; }
    return ComponentID.__f_CHATBOX_FRAME;
  }
  static set CHATBOX_FRAME(v) { ComponentID.__f_CHATBOX_FRAME = v; ComponentID.__f_CHATBOX_FRAME_done = true; }
  static __f_CHATBOX_FULL_INPUT_done = false;
  static get CHATBOX_FULL_INPUT() {
    if (!ComponentID.__f_CHATBOX_FULL_INPUT_done) { ComponentID.__f_CHATBOX_FULL_INPUT_done = true; ComponentID.__f_CHATBOX_FULL_INPUT = InterfaceID.Chatbox.MES_TEXT2; }
    return ComponentID.__f_CHATBOX_FULL_INPUT;
  }
  static set CHATBOX_FULL_INPUT(v) { ComponentID.__f_CHATBOX_FULL_INPUT = v; ComponentID.__f_CHATBOX_FULL_INPUT_done = true; }
  static __f_CHATBOX_GE_SEARCH_RESULTS_done = false;
  static get CHATBOX_GE_SEARCH_RESULTS() {
    if (!ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS_done) { ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS_done = true; ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS = InterfaceID.Chatbox.MES_LAYER_SCROLLCONTENTS; }
    return ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS;
  }
  static set CHATBOX_GE_SEARCH_RESULTS(v) { ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS = v; ComponentID.__f_CHATBOX_GE_SEARCH_RESULTS_done = true; }
  static __f_CHATBOX_INPUT_done = false;
  static get CHATBOX_INPUT() {
    if (!ComponentID.__f_CHATBOX_INPUT_done) { ComponentID.__f_CHATBOX_INPUT_done = true; ComponentID.__f_CHATBOX_INPUT = InterfaceID.Chatbox.INPUT; }
    return ComponentID.__f_CHATBOX_INPUT;
  }
  static set CHATBOX_INPUT(v) { ComponentID.__f_CHATBOX_INPUT = v; ComponentID.__f_CHATBOX_INPUT_done = true; }
  static __f_CHATBOX_MESSAGE_LINES_done = false;
  static get CHATBOX_MESSAGE_LINES() {
    if (!ComponentID.__f_CHATBOX_MESSAGE_LINES_done) { ComponentID.__f_CHATBOX_MESSAGE_LINES_done = true; ComponentID.__f_CHATBOX_MESSAGE_LINES = InterfaceID.Chatbox.SCROLLAREA; }
    return ComponentID.__f_CHATBOX_MESSAGE_LINES;
  }
  static set CHATBOX_MESSAGE_LINES(v) { ComponentID.__f_CHATBOX_MESSAGE_LINES = v; ComponentID.__f_CHATBOX_MESSAGE_LINES_done = true; }
  static __f_CHATBOX_MESSAGES_done = false;
  static get CHATBOX_MESSAGES() {
    if (!ComponentID.__f_CHATBOX_MESSAGES_done) { ComponentID.__f_CHATBOX_MESSAGES_done = true; ComponentID.__f_CHATBOX_MESSAGES = InterfaceID.Chatbox.MES_LAYER_HIDE; }
    return ComponentID.__f_CHATBOX_MESSAGES;
  }
  static set CHATBOX_MESSAGES(v) { ComponentID.__f_CHATBOX_MESSAGES = v; ComponentID.__f_CHATBOX_MESSAGES_done = true; }
  static __f_CHATBOX_PARENT_done = false;
  static get CHATBOX_PARENT() {
    if (!ComponentID.__f_CHATBOX_PARENT_done) { ComponentID.__f_CHATBOX_PARENT_done = true; ComponentID.__f_CHATBOX_PARENT = InterfaceID.Chatbox.UNIVERSE; }
    return ComponentID.__f_CHATBOX_PARENT;
  }
  static set CHATBOX_PARENT(v) { ComponentID.__f_CHATBOX_PARENT = v; ComponentID.__f_CHATBOX_PARENT_done = true; }
  static __f_CHATBOX_REPORT_TEXT_done = false;
  static get CHATBOX_REPORT_TEXT() {
    if (!ComponentID.__f_CHATBOX_REPORT_TEXT_done) { ComponentID.__f_CHATBOX_REPORT_TEXT_done = true; ComponentID.__f_CHATBOX_REPORT_TEXT = InterfaceID.Chatbox.REPORTABUSE_TEXT1; }
    return ComponentID.__f_CHATBOX_REPORT_TEXT;
  }
  static set CHATBOX_REPORT_TEXT(v) { ComponentID.__f_CHATBOX_REPORT_TEXT = v; ComponentID.__f_CHATBOX_REPORT_TEXT_done = true; }
  static __f_CHATBOX_TAB_ALL_done = false;
  static get CHATBOX_TAB_ALL() {
    if (!ComponentID.__f_CHATBOX_TAB_ALL_done) { ComponentID.__f_CHATBOX_TAB_ALL_done = true; ComponentID.__f_CHATBOX_TAB_ALL = InterfaceID.Chatbox.CHAT_ALL; }
    return ComponentID.__f_CHATBOX_TAB_ALL;
  }
  static set CHATBOX_TAB_ALL(v) { ComponentID.__f_CHATBOX_TAB_ALL = v; ComponentID.__f_CHATBOX_TAB_ALL_done = true; }
  static __f_CHATBOX_TAB_CHANNEL_done = false;
  static get CHATBOX_TAB_CHANNEL() {
    if (!ComponentID.__f_CHATBOX_TAB_CHANNEL_done) { ComponentID.__f_CHATBOX_TAB_CHANNEL_done = true; ComponentID.__f_CHATBOX_TAB_CHANNEL = InterfaceID.Chatbox.CHAT_FRIENDSCHAT; }
    return ComponentID.__f_CHATBOX_TAB_CHANNEL;
  }
  static set CHATBOX_TAB_CHANNEL(v) { ComponentID.__f_CHATBOX_TAB_CHANNEL = v; ComponentID.__f_CHATBOX_TAB_CHANNEL_done = true; }
  static __f_CHATBOX_TAB_CLAN_done = false;
  static get CHATBOX_TAB_CLAN() {
    if (!ComponentID.__f_CHATBOX_TAB_CLAN_done) { ComponentID.__f_CHATBOX_TAB_CLAN_done = true; ComponentID.__f_CHATBOX_TAB_CLAN = InterfaceID.Chatbox.CHAT_CLAN; }
    return ComponentID.__f_CHATBOX_TAB_CLAN;
  }
  static set CHATBOX_TAB_CLAN(v) { ComponentID.__f_CHATBOX_TAB_CLAN = v; ComponentID.__f_CHATBOX_TAB_CLAN_done = true; }
  static __f_CHATBOX_TAB_GAME_done = false;
  static get CHATBOX_TAB_GAME() {
    if (!ComponentID.__f_CHATBOX_TAB_GAME_done) { ComponentID.__f_CHATBOX_TAB_GAME_done = true; ComponentID.__f_CHATBOX_TAB_GAME = InterfaceID.Chatbox.CHAT_GAME; }
    return ComponentID.__f_CHATBOX_TAB_GAME;
  }
  static set CHATBOX_TAB_GAME(v) { ComponentID.__f_CHATBOX_TAB_GAME = v; ComponentID.__f_CHATBOX_TAB_GAME_done = true; }
  static __f_CHATBOX_TAB_PRIVATE_done = false;
  static get CHATBOX_TAB_PRIVATE() {
    if (!ComponentID.__f_CHATBOX_TAB_PRIVATE_done) { ComponentID.__f_CHATBOX_TAB_PRIVATE_done = true; ComponentID.__f_CHATBOX_TAB_PRIVATE = InterfaceID.Chatbox.CHAT_PRIVATE; }
    return ComponentID.__f_CHATBOX_TAB_PRIVATE;
  }
  static set CHATBOX_TAB_PRIVATE(v) { ComponentID.__f_CHATBOX_TAB_PRIVATE = v; ComponentID.__f_CHATBOX_TAB_PRIVATE_done = true; }
  static __f_CHATBOX_TAB_PUBLIC_done = false;
  static get CHATBOX_TAB_PUBLIC() {
    if (!ComponentID.__f_CHATBOX_TAB_PUBLIC_done) { ComponentID.__f_CHATBOX_TAB_PUBLIC_done = true; ComponentID.__f_CHATBOX_TAB_PUBLIC = InterfaceID.Chatbox.CHAT_PUBLIC; }
    return ComponentID.__f_CHATBOX_TAB_PUBLIC;
  }
  static set CHATBOX_TAB_PUBLIC(v) { ComponentID.__f_CHATBOX_TAB_PUBLIC = v; ComponentID.__f_CHATBOX_TAB_PUBLIC_done = true; }
  static __f_CHATBOX_TAB_TRADE_done = false;
  static get CHATBOX_TAB_TRADE() {
    if (!ComponentID.__f_CHATBOX_TAB_TRADE_done) { ComponentID.__f_CHATBOX_TAB_TRADE_done = true; ComponentID.__f_CHATBOX_TAB_TRADE = InterfaceID.Chatbox.CHAT_TRADE; }
    return ComponentID.__f_CHATBOX_TAB_TRADE;
  }
  static set CHATBOX_TAB_TRADE(v) { ComponentID.__f_CHATBOX_TAB_TRADE = v; ComponentID.__f_CHATBOX_TAB_TRADE_done = true; }
  static __f_CHATBOX_TITLE_done = false;
  static get CHATBOX_TITLE() {
    if (!ComponentID.__f_CHATBOX_TITLE_done) { ComponentID.__f_CHATBOX_TITLE_done = true; ComponentID.__f_CHATBOX_TITLE = InterfaceID.Chatbox.MES_TEXT; }
    return ComponentID.__f_CHATBOX_TITLE;
  }
  static set CHATBOX_TITLE(v) { ComponentID.__f_CHATBOX_TITLE = v; ComponentID.__f_CHATBOX_TITLE_done = true; }
  static __f_CHATBOX_TRANSPARENT_BACKGROUND_LINES_done = false;
  static get CHATBOX_TRANSPARENT_BACKGROUND_LINES() {
    if (!ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES_done) { ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES_done = true; ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES = InterfaceID.Chatbox.CHATDISPLAY; }
    return ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES;
  }
  static set CHATBOX_TRANSPARENT_BACKGROUND_LINES(v) { ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES = v; ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_LINES_done = true; }
  static __f_CHATBOX_TRANSPARENT_BACKGROUND_done = false;
  static get CHATBOX_TRANSPARENT_BACKGROUND() {
    if (!ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_done) { ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_done = true; ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND = InterfaceID.Chatbox.CHAT_BACKGROUND; }
    return ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND;
  }
  static set CHATBOX_TRANSPARENT_BACKGROUND(v) { ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND = v; ComponentID.__f_CHATBOX_TRANSPARENT_BACKGROUND_done = true; }
  static __f_CLAN_GUEST_HEADER_done = false;
  static get CLAN_GUEST_HEADER() {
    if (!ComponentID.__f_CLAN_GUEST_HEADER_done) { ComponentID.__f_CLAN_GUEST_HEADER_done = true; ComponentID.__f_CLAN_GUEST_HEADER = InterfaceID.ClansGuestSidepanel.HEADER; }
    return ComponentID.__f_CLAN_GUEST_HEADER;
  }
  static set CLAN_GUEST_HEADER(v) { ComponentID.__f_CLAN_GUEST_HEADER = v; ComponentID.__f_CLAN_GUEST_HEADER_done = true; }
  static __f_CLAN_GUEST_MEMBERS_done = false;
  static get CLAN_GUEST_MEMBERS() {
    if (!ComponentID.__f_CLAN_GUEST_MEMBERS_done) { ComponentID.__f_CLAN_GUEST_MEMBERS_done = true; ComponentID.__f_CLAN_GUEST_MEMBERS = InterfaceID.ClansGuestSidepanel.PLAYERLIST; }
    return ComponentID.__f_CLAN_GUEST_MEMBERS;
  }
  static set CLAN_GUEST_MEMBERS(v) { ComponentID.__f_CLAN_GUEST_MEMBERS = v; ComponentID.__f_CLAN_GUEST_MEMBERS_done = true; }
  static __f_CLAN_HEADER_done = false;
  static get CLAN_HEADER() {
    if (!ComponentID.__f_CLAN_HEADER_done) { ComponentID.__f_CLAN_HEADER_done = true; ComponentID.__f_CLAN_HEADER = InterfaceID.ClansSidepanel.HEADER; }
    return ComponentID.__f_CLAN_HEADER;
  }
  static set CLAN_HEADER(v) { ComponentID.__f_CLAN_HEADER = v; ComponentID.__f_CLAN_HEADER_done = true; }
  static __f_CLAN_MEMBERS_done = false;
  static get CLAN_MEMBERS() {
    if (!ComponentID.__f_CLAN_MEMBERS_done) { ComponentID.__f_CLAN_MEMBERS_done = true; ComponentID.__f_CLAN_MEMBERS = InterfaceID.ClansSidepanel.PLAYERLIST; }
    return ComponentID.__f_CLAN_MEMBERS;
  }
  static set CLAN_MEMBERS(v) { ComponentID.__f_CLAN_MEMBERS = v; ComponentID.__f_CLAN_MEMBERS_done = true; }
  static __f_CLUESCROLL_REWARD_ITEM_CONTAINER_done = false;
  static get CLUESCROLL_REWARD_ITEM_CONTAINER() {
    if (!ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER_done) { ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER_done = true; ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER = InterfaceID.TrailRewardscreen.ITEMS; }
    return ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER;
  }
  static set CLUESCROLL_REWARD_ITEM_CONTAINER(v) { ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER = v; ComponentID.__f_CLUESCROLL_REWARD_ITEM_CONTAINER_done = true; }
  static __f_CLUESCROLL_TEXT_done = false;
  static get CLUESCROLL_TEXT() {
    if (!ComponentID.__f_CLUESCROLL_TEXT_done) { ComponentID.__f_CLUESCROLL_TEXT_done = true; ComponentID.__f_CLUESCROLL_TEXT = InterfaceID.TrailCluetext.TEXT; }
    return ComponentID.__f_CLUESCROLL_TEXT;
  }
  static set CLUESCROLL_TEXT(v) { ComponentID.__f_CLUESCROLL_TEXT = v; ComponentID.__f_CLUESCROLL_TEXT_done = true; }
  static __f_COLLECTION_LOG_CONTAINER_done = false;
  static get COLLECTION_LOG_CONTAINER() {
    if (!ComponentID.__f_COLLECTION_LOG_CONTAINER_done) { ComponentID.__f_COLLECTION_LOG_CONTAINER_done = true; ComponentID.__f_COLLECTION_LOG_CONTAINER = InterfaceID.Collection.INFINITY; }
    return ComponentID.__f_COLLECTION_LOG_CONTAINER;
  }
  static set COLLECTION_LOG_CONTAINER(v) { ComponentID.__f_COLLECTION_LOG_CONTAINER = v; ComponentID.__f_COLLECTION_LOG_CONTAINER_done = true; }
  static __f_COLLECTION_LOG_ENTRY_HEADER_done = false;
  static get COLLECTION_LOG_ENTRY_HEADER() {
    if (!ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER_done) { ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER_done = true; ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER = InterfaceID.Collection.HEADER_TEXT; }
    return ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER;
  }
  static set COLLECTION_LOG_ENTRY_HEADER(v) { ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER = v; ComponentID.__f_COLLECTION_LOG_ENTRY_HEADER_done = true; }
  static __f_COLLECTION_LOG_ENTRY_ITEMS_done = false;
  static get COLLECTION_LOG_ENTRY_ITEMS() {
    if (!ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS_done) { ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS_done = true; ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS = InterfaceID.Collection.ITEMS_CONTENTS; }
    return ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS;
  }
  static set COLLECTION_LOG_ENTRY_ITEMS(v) { ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS = v; ComponentID.__f_COLLECTION_LOG_ENTRY_ITEMS_done = true; }
  static __f_COLLECTION_LOG_ENTRY_done = false;
  static get COLLECTION_LOG_ENTRY() {
    if (!ComponentID.__f_COLLECTION_LOG_ENTRY_done) { ComponentID.__f_COLLECTION_LOG_ENTRY_done = true; ComponentID.__f_COLLECTION_LOG_ENTRY = InterfaceID.Collection.MAIN; }
    return ComponentID.__f_COLLECTION_LOG_ENTRY;
  }
  static set COLLECTION_LOG_ENTRY(v) { ComponentID.__f_COLLECTION_LOG_ENTRY = v; ComponentID.__f_COLLECTION_LOG_ENTRY_done = true; }
  static __f_COLLECTION_LOG_TABS_done = false;
  static get COLLECTION_LOG_TABS() {
    if (!ComponentID.__f_COLLECTION_LOG_TABS_done) { ComponentID.__f_COLLECTION_LOG_TABS_done = true; ComponentID.__f_COLLECTION_LOG_TABS = InterfaceID.Collection.TABS; }
    return ComponentID.__f_COLLECTION_LOG_TABS;
  }
  static set COLLECTION_LOG_TABS(v) { ComponentID.__f_COLLECTION_LOG_TABS = v; ComponentID.__f_COLLECTION_LOG_TABS_done = true; }
  static __f_COMBAT_AUTO_RETALIATE_done = false;
  static get COMBAT_AUTO_RETALIATE() {
    if (!ComponentID.__f_COMBAT_AUTO_RETALIATE_done) { ComponentID.__f_COMBAT_AUTO_RETALIATE_done = true; ComponentID.__f_COMBAT_AUTO_RETALIATE = InterfaceID.CombatInterface.RETALIATE; }
    return ComponentID.__f_COMBAT_AUTO_RETALIATE;
  }
  static set COMBAT_AUTO_RETALIATE(v) { ComponentID.__f_COMBAT_AUTO_RETALIATE = v; ComponentID.__f_COMBAT_AUTO_RETALIATE_done = true; }
  static __f_COMBAT_LEVEL_done = false;
  static get COMBAT_LEVEL() {
    if (!ComponentID.__f_COMBAT_LEVEL_done) { ComponentID.__f_COMBAT_LEVEL_done = true; ComponentID.__f_COMBAT_LEVEL = InterfaceID.CombatInterface.CATEGORY; }
    return ComponentID.__f_COMBAT_LEVEL;
  }
  static set COMBAT_LEVEL(v) { ComponentID.__f_COMBAT_LEVEL = v; ComponentID.__f_COMBAT_LEVEL_done = true; }
  static __f_COMBAT_SPELL_ICON_done = false;
  static get COMBAT_SPELL_ICON() {
    if (!ComponentID.__f_COMBAT_SPELL_ICON_done) { ComponentID.__f_COMBAT_SPELL_ICON_done = true; ComponentID.__f_COMBAT_SPELL_ICON = InterfaceID.CombatInterface.NORMAL_CONTAINER_GRAPHIC0; }
    return ComponentID.__f_COMBAT_SPELL_ICON;
  }
  static set COMBAT_SPELL_ICON(v) { ComponentID.__f_COMBAT_SPELL_ICON = v; ComponentID.__f_COMBAT_SPELL_ICON_done = true; }
  static __f_COMBAT_WEAPON_NAME_done = false;
  static get COMBAT_WEAPON_NAME() {
    if (!ComponentID.__f_COMBAT_WEAPON_NAME_done) { ComponentID.__f_COMBAT_WEAPON_NAME_done = true; ComponentID.__f_COMBAT_WEAPON_NAME = InterfaceID.CombatInterface.TITLE; }
    return ComponentID.__f_COMBAT_WEAPON_NAME;
  }
  static set COMBAT_WEAPON_NAME(v) { ComponentID.__f_COMBAT_WEAPON_NAME = v; ComponentID.__f_COMBAT_WEAPON_NAME_done = true; }
  static __f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER_done = false;
  static get DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER = InterfaceID.BankDepositbox.INVENTORY; }
    return ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER;
  }
  static set DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_DEPOSIT_BOX_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_DIALOG_DOUBLE_SPRITE_TEXT_done = false;
  static get DIALOG_DOUBLE_SPRITE_TEXT() {
    if (!ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT_done) { ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT_done = true; ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT = InterfaceID.ObjectboxDouble.TEXT; }
    return ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT;
  }
  static set DIALOG_DOUBLE_SPRITE_TEXT(v) { ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT = v; ComponentID.__f_DIALOG_DOUBLE_SPRITE_TEXT_done = true; }
  static __f_DIALOG_NPC_HEAD_MODEL_done = false;
  static get DIALOG_NPC_HEAD_MODEL() {
    if (!ComponentID.__f_DIALOG_NPC_HEAD_MODEL_done) { ComponentID.__f_DIALOG_NPC_HEAD_MODEL_done = true; ComponentID.__f_DIALOG_NPC_HEAD_MODEL = InterfaceID.ChatLeft.HEAD; }
    return ComponentID.__f_DIALOG_NPC_HEAD_MODEL;
  }
  static set DIALOG_NPC_HEAD_MODEL(v) { ComponentID.__f_DIALOG_NPC_HEAD_MODEL = v; ComponentID.__f_DIALOG_NPC_HEAD_MODEL_done = true; }
  static __f_DIALOG_NPC_NAME_done = false;
  static get DIALOG_NPC_NAME() {
    if (!ComponentID.__f_DIALOG_NPC_NAME_done) { ComponentID.__f_DIALOG_NPC_NAME_done = true; ComponentID.__f_DIALOG_NPC_NAME = InterfaceID.ChatLeft.NAME; }
    return ComponentID.__f_DIALOG_NPC_NAME;
  }
  static set DIALOG_NPC_NAME(v) { ComponentID.__f_DIALOG_NPC_NAME = v; ComponentID.__f_DIALOG_NPC_NAME_done = true; }
  static __f_DIALOG_NPC_TEXT_done = false;
  static get DIALOG_NPC_TEXT() {
    if (!ComponentID.__f_DIALOG_NPC_TEXT_done) { ComponentID.__f_DIALOG_NPC_TEXT_done = true; ComponentID.__f_DIALOG_NPC_TEXT = InterfaceID.ChatLeft.TEXT; }
    return ComponentID.__f_DIALOG_NPC_TEXT;
  }
  static set DIALOG_NPC_TEXT(v) { ComponentID.__f_DIALOG_NPC_TEXT = v; ComponentID.__f_DIALOG_NPC_TEXT_done = true; }
  static __f_DIALOG_OPTION_OPTIONS_done = false;
  static get DIALOG_OPTION_OPTIONS() {
    if (!ComponentID.__f_DIALOG_OPTION_OPTIONS_done) { ComponentID.__f_DIALOG_OPTION_OPTIONS_done = true; ComponentID.__f_DIALOG_OPTION_OPTIONS = InterfaceID.Chatmenu.OPTIONS; }
    return ComponentID.__f_DIALOG_OPTION_OPTIONS;
  }
  static set DIALOG_OPTION_OPTIONS(v) { ComponentID.__f_DIALOG_OPTION_OPTIONS = v; ComponentID.__f_DIALOG_OPTION_OPTIONS_done = true; }
  static __f_DIALOG_PLAYER_TEXT_done = false;
  static get DIALOG_PLAYER_TEXT() {
    if (!ComponentID.__f_DIALOG_PLAYER_TEXT_done) { ComponentID.__f_DIALOG_PLAYER_TEXT_done = true; ComponentID.__f_DIALOG_PLAYER_TEXT = InterfaceID.ChatRight.TEXT; }
    return ComponentID.__f_DIALOG_PLAYER_TEXT;
  }
  static set DIALOG_PLAYER_TEXT(v) { ComponentID.__f_DIALOG_PLAYER_TEXT = v; ComponentID.__f_DIALOG_PLAYER_TEXT_done = true; }
  static __f_DIALOG_SPRITE_SPRITE_done = false;
  static get DIALOG_SPRITE_SPRITE() {
    if (!ComponentID.__f_DIALOG_SPRITE_SPRITE_done) { ComponentID.__f_DIALOG_SPRITE_SPRITE_done = true; ComponentID.__f_DIALOG_SPRITE_SPRITE = InterfaceID.Objectbox.ITEM; }
    return ComponentID.__f_DIALOG_SPRITE_SPRITE;
  }
  static set DIALOG_SPRITE_SPRITE(v) { ComponentID.__f_DIALOG_SPRITE_SPRITE = v; ComponentID.__f_DIALOG_SPRITE_SPRITE_done = true; }
  static __f_DIALOG_SPRITE_TEXT_done = false;
  static get DIALOG_SPRITE_TEXT() {
    if (!ComponentID.__f_DIALOG_SPRITE_TEXT_done) { ComponentID.__f_DIALOG_SPRITE_TEXT_done = true; ComponentID.__f_DIALOG_SPRITE_TEXT = InterfaceID.Objectbox.TEXT; }
    return ComponentID.__f_DIALOG_SPRITE_TEXT;
  }
  static set DIALOG_SPRITE_TEXT(v) { ComponentID.__f_DIALOG_SPRITE_TEXT = v; ComponentID.__f_DIALOG_SPRITE_TEXT_done = true; }
  static __f_DIARY_TITLE_done = false;
  static get DIARY_TITLE() {
    if (!ComponentID.__f_DIARY_TITLE_done) { ComponentID.__f_DIARY_TITLE_done = true; ComponentID.__f_DIARY_TITLE = InterfaceID.Questjournal.TITLE; }
    return ComponentID.__f_DIARY_TITLE;
  }
  static set DIARY_TITLE(v) { ComponentID.__f_DIARY_TITLE = v; ComponentID.__f_DIARY_TITLE_done = true; }
  static __f_EMOTES_EMOTE_CONTAINER_done = false;
  static get EMOTES_EMOTE_CONTAINER() {
    if (!ComponentID.__f_EMOTES_EMOTE_CONTAINER_done) { ComponentID.__f_EMOTES_EMOTE_CONTAINER_done = true; ComponentID.__f_EMOTES_EMOTE_CONTAINER = InterfaceID.Emote.CONTENTS; }
    return ComponentID.__f_EMOTES_EMOTE_CONTAINER;
  }
  static set EMOTES_EMOTE_CONTAINER(v) { ComponentID.__f_EMOTES_EMOTE_CONTAINER = v; ComponentID.__f_EMOTES_EMOTE_CONTAINER_done = true; }
  static __f_EMOTES_EMOTE_SCROLL_CONTAINER_done = false;
  static get EMOTES_EMOTE_SCROLL_CONTAINER() {
    if (!ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER_done) { ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER_done = true; ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER = InterfaceID.Emote.SCROLLABLE; }
    return ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER;
  }
  static set EMOTES_EMOTE_SCROLL_CONTAINER(v) { ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER = v; ComponentID.__f_EMOTES_EMOTE_SCROLL_CONTAINER_done = true; }
  static __f_EMOTES_EMOTE_SCROLLBAR_done = false;
  static get EMOTES_EMOTE_SCROLLBAR() {
    if (!ComponentID.__f_EMOTES_EMOTE_SCROLLBAR_done) { ComponentID.__f_EMOTES_EMOTE_SCROLLBAR_done = true; ComponentID.__f_EMOTES_EMOTE_SCROLLBAR = InterfaceID.Emote.SCROLLBAR; }
    return ComponentID.__f_EMOTES_EMOTE_SCROLLBAR;
  }
  static set EMOTES_EMOTE_SCROLLBAR(v) { ComponentID.__f_EMOTES_EMOTE_SCROLLBAR = v; ComponentID.__f_EMOTES_EMOTE_SCROLLBAR_done = true; }
  static __f_EMOTES_WINDOW_done = false;
  static get EMOTES_WINDOW() {
    if (!ComponentID.__f_EMOTES_WINDOW_done) { ComponentID.__f_EMOTES_WINDOW_done = true; ComponentID.__f_EMOTES_WINDOW = InterfaceID.Emote.UNIVERSE; }
    return ComponentID.__f_EMOTES_WINDOW;
  }
  static set EMOTES_WINDOW(v) { ComponentID.__f_EMOTES_WINDOW = v; ComponentID.__f_EMOTES_WINDOW_done = true; }
  static __f_EQUIPMENT_BONUSES_PARENT_done = false;
  static get EQUIPMENT_BONUSES_PARENT() {
    if (!ComponentID.__f_EQUIPMENT_BONUSES_PARENT_done) { ComponentID.__f_EQUIPMENT_BONUSES_PARENT_done = true; ComponentID.__f_EQUIPMENT_BONUSES_PARENT = InterfaceID.Equipment.CONTENTS; }
    return ComponentID.__f_EQUIPMENT_BONUSES_PARENT;
  }
  static set EQUIPMENT_BONUSES_PARENT(v) { ComponentID.__f_EQUIPMENT_BONUSES_PARENT = v; ComponentID.__f_EQUIPMENT_BONUSES_PARENT_done = true; }
  static __f_EQUIPMENT_INVENTORY_ITEM_CONTAINER_done = false;
  static get EQUIPMENT_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER = InterfaceID.Wornitems.UNIVERSE; }
    return ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER;
  }
  static set EQUIPMENT_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_EQUIPMENT_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_FAIRY_RING_PANEL_FAVORITES_done = false;
  static get FAIRY_RING_PANEL_FAVORITES() {
    if (!ComponentID.__f_FAIRY_RING_PANEL_FAVORITES_done) { ComponentID.__f_FAIRY_RING_PANEL_FAVORITES_done = true; ComponentID.__f_FAIRY_RING_PANEL_FAVORITES = InterfaceID.FairyringsLog.FAVES; }
    return ComponentID.__f_FAIRY_RING_PANEL_FAVORITES;
  }
  static set FAIRY_RING_PANEL_FAVORITES(v) { ComponentID.__f_FAIRY_RING_PANEL_FAVORITES = v; ComponentID.__f_FAIRY_RING_PANEL_FAVORITES_done = true; }
  static __f_FAIRY_RING_PANEL_LIST_done = false;
  static get FAIRY_RING_PANEL_LIST() {
    if (!ComponentID.__f_FAIRY_RING_PANEL_LIST_done) { ComponentID.__f_FAIRY_RING_PANEL_LIST_done = true; ComponentID.__f_FAIRY_RING_PANEL_LIST = InterfaceID.FairyringsLog.CONTENTS; }
    return ComponentID.__f_FAIRY_RING_PANEL_LIST;
  }
  static set FAIRY_RING_PANEL_LIST(v) { ComponentID.__f_FAIRY_RING_PANEL_LIST = v; ComponentID.__f_FAIRY_RING_PANEL_LIST_done = true; }
  static __f_FAIRY_RING_PANEL_SCROLLBAR_done = false;
  static get FAIRY_RING_PANEL_SCROLLBAR() {
    if (!ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR_done) { ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR_done = true; ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR = InterfaceID.FairyringsLog.SCROLLBAR; }
    return ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR;
  }
  static set FAIRY_RING_PANEL_SCROLLBAR(v) { ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR = v; ComponentID.__f_FAIRY_RING_PANEL_SCROLLBAR_done = true; }
  static __f_FIXED_VIEWPORT_EQUIPMENT_TAB_done = false;
  static get FIXED_VIEWPORT_EQUIPMENT_TAB() {
    if (!ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB_done) { ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB_done = true; ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB = InterfaceID.Toplevel.STONE4; }
    return ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB;
  }
  static set FIXED_VIEWPORT_EQUIPMENT_TAB(v) { ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB = v; ComponentID.__f_FIXED_VIEWPORT_EQUIPMENT_TAB_done = true; }
  static __f_FIXED_VIEWPORT_FIXED_VIEWPORT_done = false;
  static get FIXED_VIEWPORT_FIXED_VIEWPORT() {
    if (!ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT_done) { ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT_done = true; ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT = InterfaceID.Toplevel.OVERLAY_HUD; }
    return ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT;
  }
  static set FIXED_VIEWPORT_FIXED_VIEWPORT(v) { ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT = v; ComponentID.__f_FIXED_VIEWPORT_FIXED_VIEWPORT_done = true; }
  static __f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB_done = false;
  static get FIXED_VIEWPORT_FRIENDS_CHAT_TAB() {
    if (!ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB_done) { ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB_done = true; ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB = InterfaceID.Toplevel.STONE7; }
    return ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB;
  }
  static set FIXED_VIEWPORT_FRIENDS_CHAT_TAB(v) { ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB = v; ComponentID.__f_FIXED_VIEWPORT_FRIENDS_CHAT_TAB_done = true; }
  static __f_FIXED_VIEWPORT_INTERFACE_CONTAINER_done = false;
  static get FIXED_VIEWPORT_INTERFACE_CONTAINER() {
    if (!ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER_done) { ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER_done = true; ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER = InterfaceID.Toplevel.SIDE_PANELS; }
    return ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER;
  }
  static set FIXED_VIEWPORT_INTERFACE_CONTAINER(v) { ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER = v; ComponentID.__f_FIXED_VIEWPORT_INTERFACE_CONTAINER_done = true; }
  static __f_FIXED_VIEWPORT_INVENTORY_CONTAINER_done = false;
  static get FIXED_VIEWPORT_INVENTORY_CONTAINER() {
    if (!ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER_done) { ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER_done = true; ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER = InterfaceID.Toplevel.SIDE3; }
    return ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER;
  }
  static set FIXED_VIEWPORT_INVENTORY_CONTAINER(v) { ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER = v; ComponentID.__f_FIXED_VIEWPORT_INVENTORY_CONTAINER_done = true; }
  static __f_FIXED_VIEWPORT_INVENTORY_TAB_done = false;
  static get FIXED_VIEWPORT_INVENTORY_TAB() {
    if (!ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB_done) { ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB_done = true; ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB = InterfaceID.Toplevel.STONE3; }
    return ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB;
  }
  static set FIXED_VIEWPORT_INVENTORY_TAB(v) { ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB = v; ComponentID.__f_FIXED_VIEWPORT_INVENTORY_TAB_done = true; }
  static __f_FIXED_VIEWPORT_MAGIC_ICON_done = false;
  static get FIXED_VIEWPORT_MAGIC_ICON() {
    if (!ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON_done) { ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON_done = true; ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON = InterfaceID.Toplevel.ICON6; }
    return ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON;
  }
  static set FIXED_VIEWPORT_MAGIC_ICON(v) { ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON = v; ComponentID.__f_FIXED_VIEWPORT_MAGIC_ICON_done = true; }
  static __f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA_done = false;
  static get FIXED_VIEWPORT_MINIMAP_DRAW_AREA() {
    if (!ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA_done) { ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA_done = true; ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA = InterfaceID.Toplevel.MINIMAP; }
    return ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA;
  }
  static set FIXED_VIEWPORT_MINIMAP_DRAW_AREA(v) { ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA = v; ComponentID.__f_FIXED_VIEWPORT_MINIMAP_DRAW_AREA_done = true; }
  static __f_FIXED_VIEWPORT_MINIMAP_done = false;
  static get FIXED_VIEWPORT_MINIMAP() {
    if (!ComponentID.__f_FIXED_VIEWPORT_MINIMAP_done) { ComponentID.__f_FIXED_VIEWPORT_MINIMAP_done = true; ComponentID.__f_FIXED_VIEWPORT_MINIMAP = InterfaceID.Toplevel.MAPCONTAINER; }
    return ComponentID.__f_FIXED_VIEWPORT_MINIMAP;
  }
  static set FIXED_VIEWPORT_MINIMAP(v) { ComponentID.__f_FIXED_VIEWPORT_MINIMAP = v; ComponentID.__f_FIXED_VIEWPORT_MINIMAP_done = true; }
  static __f_FIXED_VIEWPORT_PRAYER_ICON_done = false;
  static get FIXED_VIEWPORT_PRAYER_ICON() {
    if (!ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON_done) { ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON_done = true; ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON = InterfaceID.Toplevel.ICON5; }
    return ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON;
  }
  static set FIXED_VIEWPORT_PRAYER_ICON(v) { ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON = v; ComponentID.__f_FIXED_VIEWPORT_PRAYER_ICON_done = true; }
  static __f_FIXED_VIEWPORT_PRAYER_TAB_done = false;
  static get FIXED_VIEWPORT_PRAYER_TAB() {
    if (!ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB_done) { ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB_done = true; ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB = InterfaceID.Toplevel.STONE5; }
    return ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB;
  }
  static set FIXED_VIEWPORT_PRAYER_TAB(v) { ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB = v; ComponentID.__f_FIXED_VIEWPORT_PRAYER_TAB_done = true; }
  static __f_FRIEND_LIST_NAMES_CONTAINER_done = false;
  static get FRIEND_LIST_NAMES_CONTAINER() {
    if (!ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER_done) { ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER_done = true; ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER = InterfaceID.Friends.LIST; }
    return ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER;
  }
  static set FRIEND_LIST_NAMES_CONTAINER(v) { ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER = v; ComponentID.__f_FRIEND_LIST_NAMES_CONTAINER_done = true; }
  static __f_FRIEND_LIST_TITLE_done = false;
  static get FRIEND_LIST_TITLE() {
    if (!ComponentID.__f_FRIEND_LIST_TITLE_done) { ComponentID.__f_FRIEND_LIST_TITLE_done = true; ComponentID.__f_FRIEND_LIST_TITLE = InterfaceID.Friends.HEADER; }
    return ComponentID.__f_FRIEND_LIST_TITLE;
  }
  static set FRIEND_LIST_TITLE(v) { ComponentID.__f_FRIEND_LIST_TITLE = v; ComponentID.__f_FRIEND_LIST_TITLE_done = true; }
  static __f_FRIENDS_CHAT_LIST_done = false;
  static get FRIENDS_CHAT_LIST() {
    if (!ComponentID.__f_FRIENDS_CHAT_LIST_done) { ComponentID.__f_FRIENDS_CHAT_LIST_done = true; ComponentID.__f_FRIENDS_CHAT_LIST = InterfaceID.ChatchannelCurrent.LIST; }
    return ComponentID.__f_FRIENDS_CHAT_LIST;
  }
  static set FRIENDS_CHAT_LIST(v) { ComponentID.__f_FRIENDS_CHAT_LIST = v; ComponentID.__f_FRIENDS_CHAT_LIST_done = true; }
  static __f_FRIENDS_CHAT_OWNER_done = false;
  static get FRIENDS_CHAT_OWNER() {
    if (!ComponentID.__f_FRIENDS_CHAT_OWNER_done) { ComponentID.__f_FRIENDS_CHAT_OWNER_done = true; ComponentID.__f_FRIENDS_CHAT_OWNER = InterfaceID.ChatchannelCurrent.CHANNELOWNER; }
    return ComponentID.__f_FRIENDS_CHAT_OWNER;
  }
  static set FRIENDS_CHAT_OWNER(v) { ComponentID.__f_FRIENDS_CHAT_OWNER = v; ComponentID.__f_FRIENDS_CHAT_OWNER_done = true; }
  static __f_FRIENDS_CHAT_TITLE_done = false;
  static get FRIENDS_CHAT_TITLE() {
    if (!ComponentID.__f_FRIENDS_CHAT_TITLE_done) { ComponentID.__f_FRIENDS_CHAT_TITLE_done = true; ComponentID.__f_FRIENDS_CHAT_TITLE = InterfaceID.ChatchannelCurrent.CHANNELNAME; }
    return ComponentID.__f_FRIENDS_CHAT_TITLE;
  }
  static set FRIENDS_CHAT_TITLE(v) { ComponentID.__f_FRIENDS_CHAT_TITLE = v; ComponentID.__f_FRIENDS_CHAT_TITLE_done = true; }
  static __f_GENERIC_SCROLL_TEXT_done = false;
  static get GENERIC_SCROLL_TEXT() {
    if (!ComponentID.__f_GENERIC_SCROLL_TEXT_done) { ComponentID.__f_GENERIC_SCROLL_TEXT_done = true; ComponentID.__f_GENERIC_SCROLL_TEXT = InterfaceID.Longscroll.SCROLL_TEXT; }
    return ComponentID.__f_GENERIC_SCROLL_TEXT;
  }
  static set GENERIC_SCROLL_TEXT(v) { ComponentID.__f_GENERIC_SCROLL_TEXT = v; ComponentID.__f_GENERIC_SCROLL_TEXT_done = true; }
  static __f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER_done = false;
  static get GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER = InterfaceID.GeOffersSide.ITEMS; }
    return ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER;
  }
  static set GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_GRAND_EXCHANGE_INVENTORY_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_GRAND_EXCHANGE_OFFER_CONTAINER_done = false;
  static get GRAND_EXCHANGE_OFFER_CONTAINER() {
    if (!ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER_done) { ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER_done = true; ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER = InterfaceID.GeOffers.SETUP; }
    return ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER;
  }
  static set GRAND_EXCHANGE_OFFER_CONTAINER(v) { ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER = v; ComponentID.__f_GRAND_EXCHANGE_OFFER_CONTAINER_done = true; }
  static __f_GRAND_EXCHANGE_WINDOW_CONTAINER_done = false;
  static get GRAND_EXCHANGE_WINDOW_CONTAINER() {
    if (!ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER_done) { ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER_done = true; ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER = InterfaceID.GeOffers.UNIVERSE; }
    return ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER;
  }
  static set GRAND_EXCHANGE_WINDOW_CONTAINER(v) { ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER = v; ComponentID.__f_GRAND_EXCHANGE_WINDOW_CONTAINER_done = true; }
  static __f_GROUP_STORAGE_ITEM_CONTAINER_done = false;
  static get GROUP_STORAGE_ITEM_CONTAINER() {
    if (!ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER_done) { ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER_done = true; ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER = InterfaceID.SharedBank.ITEMS; }
    return ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER;
  }
  static set GROUP_STORAGE_ITEM_CONTAINER(v) { ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER = v; ComponentID.__f_GROUP_STORAGE_ITEM_CONTAINER_done = true; }
  static __f_GROUP_STORAGE_UI_done = false;
  static get GROUP_STORAGE_UI() {
    if (!ComponentID.__f_GROUP_STORAGE_UI_done) { ComponentID.__f_GROUP_STORAGE_UI_done = true; ComponentID.__f_GROUP_STORAGE_UI = InterfaceID.SharedBank.FRAME; }
    return ComponentID.__f_GROUP_STORAGE_UI;
  }
  static set GROUP_STORAGE_UI(v) { ComponentID.__f_GROUP_STORAGE_UI = v; ComponentID.__f_GROUP_STORAGE_UI_done = true; }
  static __f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER_done = false;
  static get GUIDE_PRICES_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER = InterfaceID.GePricechecker.UNIVERSE; }
    return ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER;
  }
  static set GUIDE_PRICES_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_GUIDE_PRICES_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_GUIDE_PRICES_ITEM_CONTAINER_done = false;
  static get GUIDE_PRICES_ITEM_CONTAINER() {
    if (!ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER_done) { ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER_done = true; ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER = InterfaceID.GePricechecker.ITEMS; }
    return ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER;
  }
  static set GUIDE_PRICES_ITEM_CONTAINER(v) { ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER = v; ComponentID.__f_GUIDE_PRICES_ITEM_CONTAINER_done = true; }
  static __f_GWD_KC_LAYER_done = false;
  static get GWD_KC_LAYER() {
    if (!ComponentID.__f_GWD_KC_LAYER_done) { ComponentID.__f_GWD_KC_LAYER_done = true; ComponentID.__f_GWD_KC_LAYER = InterfaceID.GodwarsOverlay.KILLS_LAYER; }
    return ComponentID.__f_GWD_KC_LAYER;
  }
  static set GWD_KC_LAYER(v) { ComponentID.__f_GWD_KC_LAYER = v; ComponentID.__f_GWD_KC_LAYER_done = true; }
  static __f_IGNORE_LIST_TITLE_done = false;
  static get IGNORE_LIST_TITLE() {
    if (!ComponentID.__f_IGNORE_LIST_TITLE_done) { ComponentID.__f_IGNORE_LIST_TITLE_done = true; ComponentID.__f_IGNORE_LIST_TITLE = InterfaceID.Ignore.HEADER; }
    return ComponentID.__f_IGNORE_LIST_TITLE;
  }
  static set IGNORE_LIST_TITLE(v) { ComponentID.__f_IGNORE_LIST_TITLE = v; ComponentID.__f_IGNORE_LIST_TITLE_done = true; }
  static __f_INVENTORY_CONTAINER_done = false;
  static get INVENTORY_CONTAINER() {
    if (!ComponentID.__f_INVENTORY_CONTAINER_done) { ComponentID.__f_INVENTORY_CONTAINER_done = true; ComponentID.__f_INVENTORY_CONTAINER = InterfaceID.Inventory.ITEMS; }
    return ComponentID.__f_INVENTORY_CONTAINER;
  }
  static set INVENTORY_CONTAINER(v) { ComponentID.__f_INVENTORY_CONTAINER = v; ComponentID.__f_INVENTORY_CONTAINER_done = true; }
  static __f_KILL_LOG_KILLS_done = false;
  static get KILL_LOG_KILLS() {
    if (!ComponentID.__f_KILL_LOG_KILLS_done) { ComponentID.__f_KILL_LOG_KILLS_done = true; ComponentID.__f_KILL_LOG_KILLS = InterfaceID.KillLog.KILL; }
    return ComponentID.__f_KILL_LOG_KILLS;
  }
  static set KILL_LOG_KILLS(v) { ComponentID.__f_KILL_LOG_KILLS = v; ComponentID.__f_KILL_LOG_KILLS_done = true; }
  static __f_KILL_LOG_MONSTER_done = false;
  static get KILL_LOG_MONSTER() {
    if (!ComponentID.__f_KILL_LOG_MONSTER_done) { ComponentID.__f_KILL_LOG_MONSTER_done = true; ComponentID.__f_KILL_LOG_MONSTER = InterfaceID.KillLog.NAME; }
    return ComponentID.__f_KILL_LOG_MONSTER;
  }
  static set KILL_LOG_MONSTER(v) { ComponentID.__f_KILL_LOG_MONSTER = v; ComponentID.__f_KILL_LOG_MONSTER_done = true; }
  static __f_KILL_LOG_TITLE_done = false;
  static get KILL_LOG_TITLE() {
    if (!ComponentID.__f_KILL_LOG_TITLE_done) { ComponentID.__f_KILL_LOG_TITLE_done = true; ComponentID.__f_KILL_LOG_TITLE = InterfaceID.KillLog.INTERFACE_TITLE; }
    return ComponentID.__f_KILL_LOG_TITLE;
  }
  static set KILL_LOG_TITLE(v) { ComponentID.__f_KILL_LOG_TITLE = v; ComponentID.__f_KILL_LOG_TITLE_done = true; }
  static __f_LEVEL_UP_LEVEL_done = false;
  static get LEVEL_UP_LEVEL() {
    if (!ComponentID.__f_LEVEL_UP_LEVEL_done) { ComponentID.__f_LEVEL_UP_LEVEL_done = true; ComponentID.__f_LEVEL_UP_LEVEL = InterfaceID.LevelupDisplay.TEXT2; }
    return ComponentID.__f_LEVEL_UP_LEVEL;
  }
  static set LEVEL_UP_LEVEL(v) { ComponentID.__f_LEVEL_UP_LEVEL = v; ComponentID.__f_LEVEL_UP_LEVEL_done = true; }
  static __f_LEVEL_UP_SKILL_done = false;
  static get LEVEL_UP_SKILL() {
    if (!ComponentID.__f_LEVEL_UP_SKILL_done) { ComponentID.__f_LEVEL_UP_SKILL_done = true; ComponentID.__f_LEVEL_UP_SKILL = InterfaceID.LevelupDisplay.TEXT1; }
    return ComponentID.__f_LEVEL_UP_SKILL;
  }
  static set LEVEL_UP_SKILL(v) { ComponentID.__f_LEVEL_UP_SKILL = v; ComponentID.__f_LEVEL_UP_SKILL_done = true; }
  static __f_LMS_INGAME_INFO_done = false;
  static get LMS_INGAME_INFO() {
    if (!ComponentID.__f_LMS_INGAME_INFO_done) { ComponentID.__f_LMS_INGAME_INFO_done = true; ComponentID.__f_LMS_INGAME_INFO = InterfaceID.BrOverlay.CONTENT; }
    return ComponentID.__f_LMS_INGAME_INFO;
  }
  static set LMS_INGAME_INFO(v) { ComponentID.__f_LMS_INGAME_INFO = v; ComponentID.__f_LMS_INGAME_INFO_done = true; }
  static __f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY_done = false;
  static get LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY() {
    if (!ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY_done) { ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY_done = true; ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY = InterfaceID.WelcomeScreen.MOTW; }
    return ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY;
  }
  static set LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY(v) { ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY = v; ComponentID.__f_LOGIN_CLICK_TO_PLAY_SCREEN_MESSAGE_OF_THE_DAY_done = true; }
  static __f_LOOTING_BAG_LOOTING_BAG_INVENTORY_done = false;
  static get LOOTING_BAG_LOOTING_BAG_INVENTORY() {
    if (!ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY_done) { ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY_done = true; ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY = InterfaceID.WildernessLootingbag.ITEMS; }
    return ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY;
  }
  static set LOOTING_BAG_LOOTING_BAG_INVENTORY(v) { ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY = v; ComponentID.__f_LOOTING_BAG_LOOTING_BAG_INVENTORY_done = true; }
  static __f_MINIMAP_CONTAINER_done = false;
  static get MINIMAP_CONTAINER() {
    if (!ComponentID.__f_MINIMAP_CONTAINER_done) { ComponentID.__f_MINIMAP_CONTAINER_done = true; ComponentID.__f_MINIMAP_CONTAINER = InterfaceID.Orbs.UNIVERSE; }
    return ComponentID.__f_MINIMAP_CONTAINER;
  }
  static set MINIMAP_CONTAINER(v) { ComponentID.__f_MINIMAP_CONTAINER = v; ComponentID.__f_MINIMAP_CONTAINER_done = true; }
  static __f_MINIMAP_HEALTH_ORB_done = false;
  static get MINIMAP_HEALTH_ORB() {
    if (!ComponentID.__f_MINIMAP_HEALTH_ORB_done) { ComponentID.__f_MINIMAP_HEALTH_ORB_done = true; ComponentID.__f_MINIMAP_HEALTH_ORB = InterfaceID.Orbs.ORB_HEALTH; }
    return ComponentID.__f_MINIMAP_HEALTH_ORB;
  }
  static set MINIMAP_HEALTH_ORB(v) { ComponentID.__f_MINIMAP_HEALTH_ORB = v; ComponentID.__f_MINIMAP_HEALTH_ORB_done = true; }
  static __f_MINIMAP_PRAYER_ORB_done = false;
  static get MINIMAP_PRAYER_ORB() {
    if (!ComponentID.__f_MINIMAP_PRAYER_ORB_done) { ComponentID.__f_MINIMAP_PRAYER_ORB_done = true; ComponentID.__f_MINIMAP_PRAYER_ORB = InterfaceID.Orbs.ORB_PRAYER; }
    return ComponentID.__f_MINIMAP_PRAYER_ORB;
  }
  static set MINIMAP_PRAYER_ORB(v) { ComponentID.__f_MINIMAP_PRAYER_ORB = v; ComponentID.__f_MINIMAP_PRAYER_ORB_done = true; }
  static __f_MINIMAP_QUICK_PRAYER_ORB_done = false;
  static get MINIMAP_QUICK_PRAYER_ORB() {
    if (!ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB_done) { ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB_done = true; ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB = InterfaceID.Orbs.PRAYERBUTTON; }
    return ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB;
  }
  static set MINIMAP_QUICK_PRAYER_ORB(v) { ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB = v; ComponentID.__f_MINIMAP_QUICK_PRAYER_ORB_done = true; }
  static __f_MINIMAP_RUN_ORB_done = false;
  static get MINIMAP_RUN_ORB() {
    if (!ComponentID.__f_MINIMAP_RUN_ORB_done) { ComponentID.__f_MINIMAP_RUN_ORB_done = true; ComponentID.__f_MINIMAP_RUN_ORB = InterfaceID.Orbs.ORB_RUNENERGY; }
    return ComponentID.__f_MINIMAP_RUN_ORB;
  }
  static set MINIMAP_RUN_ORB(v) { ComponentID.__f_MINIMAP_RUN_ORB = v; ComponentID.__f_MINIMAP_RUN_ORB_done = true; }
  static __f_MINIMAP_SPEC_ORB_done = false;
  static get MINIMAP_SPEC_ORB() {
    if (!ComponentID.__f_MINIMAP_SPEC_ORB_done) { ComponentID.__f_MINIMAP_SPEC_ORB_done = true; ComponentID.__f_MINIMAP_SPEC_ORB = InterfaceID.Orbs.ORB_SPECENERGY; }
    return ComponentID.__f_MINIMAP_SPEC_ORB;
  }
  static set MINIMAP_SPEC_ORB(v) { ComponentID.__f_MINIMAP_SPEC_ORB = v; ComponentID.__f_MINIMAP_SPEC_ORB_done = true; }
  static __f_MINIMAP_TOGGLE_RUN_ORB_done = false;
  static get MINIMAP_TOGGLE_RUN_ORB() {
    if (!ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB_done) { ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB_done = true; ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB = InterfaceID.Orbs.RUNBUTTON; }
    return ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB;
  }
  static set MINIMAP_TOGGLE_RUN_ORB(v) { ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB = v; ComponentID.__f_MINIMAP_TOGGLE_RUN_ORB_done = true; }
  static __f_MINIMAP_WIKI_BANNER_PARENT_done = false;
  static get MINIMAP_WIKI_BANNER_PARENT() {
    if (!ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT_done) { ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT_done = true; ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT = InterfaceID.Orbs.WIKI; }
    return ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT;
  }
  static set MINIMAP_WIKI_BANNER_PARENT(v) { ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT = v; ComponentID.__f_MINIMAP_WIKI_BANNER_PARENT_done = true; }
  static __f_MINIMAP_WORLDMAP_OPTIONS_done = false;
  static get MINIMAP_WORLDMAP_OPTIONS() {
    if (!ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS_done) { ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS_done = true; ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS = InterfaceID.Orbs.WORLDMAP; }
    return ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS;
  }
  static set MINIMAP_WORLDMAP_OPTIONS(v) { ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS = v; ComponentID.__f_MINIMAP_WORLDMAP_OPTIONS_done = true; }
  static __f_MINIMAP_WORLDMAP_ORB_done = false;
  static get MINIMAP_WORLDMAP_ORB() {
    if (!ComponentID.__f_MINIMAP_WORLDMAP_ORB_done) { ComponentID.__f_MINIMAP_WORLDMAP_ORB_done = true; ComponentID.__f_MINIMAP_WORLDMAP_ORB = InterfaceID.Orbs.ORB_WORLDMAP; }
    return ComponentID.__f_MINIMAP_WORLDMAP_ORB;
  }
  static set MINIMAP_WORLDMAP_ORB(v) { ComponentID.__f_MINIMAP_WORLDMAP_ORB = v; ComponentID.__f_MINIMAP_WORLDMAP_ORB_done = true; }
  static __f_MINIMAP_XP_ORB_done = false;
  static get MINIMAP_XP_ORB() {
    if (!ComponentID.__f_MINIMAP_XP_ORB_done) { ComponentID.__f_MINIMAP_XP_ORB_done = true; ComponentID.__f_MINIMAP_XP_ORB = InterfaceID.Orbs.XP_DROPS; }
    return ComponentID.__f_MINIMAP_XP_ORB;
  }
  static set MINIMAP_XP_ORB(v) { ComponentID.__f_MINIMAP_XP_ORB = v; ComponentID.__f_MINIMAP_XP_ORB_done = true; }
  static __f_PEST_CONTROL_BLUE_SHIELD_done = false;
  static get PEST_CONTROL_BLUE_SHIELD() {
    if (!ComponentID.__f_PEST_CONTROL_BLUE_SHIELD_done) { ComponentID.__f_PEST_CONTROL_BLUE_SHIELD_done = true; ComponentID.__f_PEST_CONTROL_BLUE_SHIELD = InterfaceID.PestStatusOverlay.PEST_STATUS_PORT2; }
    return ComponentID.__f_PEST_CONTROL_BLUE_SHIELD;
  }
  static set PEST_CONTROL_BLUE_SHIELD(v) { ComponentID.__f_PEST_CONTROL_BLUE_SHIELD = v; ComponentID.__f_PEST_CONTROL_BLUE_SHIELD_done = true; }
  static __f_PVP_WILDERNESS_LEVEL_done = false;
  static get PVP_WILDERNESS_LEVEL() {
    if (!ComponentID.__f_PVP_WILDERNESS_LEVEL_done) { ComponentID.__f_PVP_WILDERNESS_LEVEL_done = true; ComponentID.__f_PVP_WILDERNESS_LEVEL = InterfaceID.PvpIcons.WILDERNESSLEVEL; }
    return ComponentID.__f_PVP_WILDERNESS_LEVEL;
  }
  static set PVP_WILDERNESS_LEVEL(v) { ComponentID.__f_PVP_WILDERNESS_LEVEL = v; ComponentID.__f_PVP_WILDERNESS_LEVEL_done = true; }
  static __f_RAIDS_POINTS_INFOBOX_done = false;
  static get RAIDS_POINTS_INFOBOX() {
    if (!ComponentID.__f_RAIDS_POINTS_INFOBOX_done) { ComponentID.__f_RAIDS_POINTS_INFOBOX_done = true; ComponentID.__f_RAIDS_POINTS_INFOBOX = InterfaceID.RaidsOverlay.DATA; }
    return ComponentID.__f_RAIDS_POINTS_INFOBOX;
  }
  static set RAIDS_POINTS_INFOBOX(v) { ComponentID.__f_RAIDS_POINTS_INFOBOX = v; ComponentID.__f_RAIDS_POINTS_INFOBOX_done = true; }
  static __f_REPORT_ABUSE_PARENT_done = false;
  static get REPORT_ABUSE_PARENT() {
    if (!ComponentID.__f_REPORT_ABUSE_PARENT_done) { ComponentID.__f_REPORT_ABUSE_PARENT_done = true; ComponentID.__f_REPORT_ABUSE_PARENT = InterfaceID.Reportabuse.UNIVERSE; }
    return ComponentID.__f_REPORT_ABUSE_PARENT;
  }
  static set REPORT_ABUSE_PARENT(v) { ComponentID.__f_REPORT_ABUSE_PARENT = v; ComponentID.__f_REPORT_ABUSE_PARENT_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT = InterfaceID.ToplevelPreEoc.CHAT_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_CHATBOX_PARENT_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER = InterfaceID.ToplevelPreEoc.SIDE_BACKGROUND; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INTERFACE_CONTAINER_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER = InterfaceID.ToplevelPreEoc.SIDE3; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_CONTAINER_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT = InterfaceID.ToplevelPreEoc.SIDE_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_PARENT_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB = InterfaceID.ToplevelPreEoc.STONE3; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_INVENTORY_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON = InterfaceID.ToplevelPreEoc.ICON6; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MAGIC_ICON_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA = InterfaceID.ToplevelPreEoc.MINIMAP; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_DRAW_AREA_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON = InterfaceID.ToplevelPreEoc.ICON10; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_LOGOUT_BUTTON_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER = InterfaceID.ToplevelPreEoc.ORBS; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_ORB_HOLDER_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP = InterfaceID.ToplevelPreEoc.MAP_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_MINIMAP_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON = InterfaceID.ToplevelPreEoc.ICON5; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_ICON_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB = InterfaceID.ToplevelPreEoc.STONE5; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_PRAYER_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = false;
  static get RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE_done) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE = InterfaceID.ToplevelPreEoc.HUD_CONTAINER_FRONT; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE;
  }
  static set RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE(v) { ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE = v; ComponentID.__f_RESIZABLE_VIEWPORT_BOTTOM_LINE_RESIZABLE_VIEWPORT_BOTTOM_LINE_done = true; }
  static __f_RESIZABLE_VIEWPORT_CHATBOX_PARENT_done = false;
  static get RESIZABLE_VIEWPORT_CHATBOX_PARENT() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT_done) { ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT = InterfaceID.ToplevelOsrsStretch.CHAT_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT;
  }
  static set RESIZABLE_VIEWPORT_CHATBOX_PARENT(v) { ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT = v; ComponentID.__f_RESIZABLE_VIEWPORT_CHATBOX_PARENT_done = true; }
  static __f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB_done = false;
  static get RESIZABLE_VIEWPORT_EQUIPMENT_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB = InterfaceID.ToplevelOsrsStretch.STONE4; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB;
  }
  static set RESIZABLE_VIEWPORT_EQUIPMENT_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_EQUIPMENT_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB_done = false;
  static get RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB = InterfaceID.ToplevelOsrsStretch.STONE7; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB;
  }
  static set RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_FRIENDS_CHAT_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER_done = false;
  static get RESIZABLE_VIEWPORT_INTERFACE_CONTAINER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER = InterfaceID.ToplevelOsrsStretch.SIDE_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER;
  }
  static set RESIZABLE_VIEWPORT_INTERFACE_CONTAINER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER = v; ComponentID.__f_RESIZABLE_VIEWPORT_INTERFACE_CONTAINER_done = true; }
  static __f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER_done = false;
  static get RESIZABLE_VIEWPORT_INVENTORY_CONTAINER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER = InterfaceID.ToplevelOsrsStretch.SIDE3; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER;
  }
  static set RESIZABLE_VIEWPORT_INVENTORY_CONTAINER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER = v; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_CONTAINER_done = true; }
  static __f_RESIZABLE_VIEWPORT_INVENTORY_PARENT_done = false;
  static get RESIZABLE_VIEWPORT_INVENTORY_PARENT() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT_done) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT = InterfaceID.ToplevelOsrsStretch.SIDE_MENU; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT;
  }
  static set RESIZABLE_VIEWPORT_INVENTORY_PARENT(v) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT = v; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_PARENT_done = true; }
  static __f_RESIZABLE_VIEWPORT_INVENTORY_TAB_done = false;
  static get RESIZABLE_VIEWPORT_INVENTORY_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB = InterfaceID.ToplevelOsrsStretch.STONE3; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB;
  }
  static set RESIZABLE_VIEWPORT_INVENTORY_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_INVENTORY_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_MAGIC_ICON_done = false;
  static get RESIZABLE_VIEWPORT_MAGIC_ICON() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON_done) { ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON = InterfaceID.ToplevelOsrsStretch.ICON6; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON;
  }
  static set RESIZABLE_VIEWPORT_MAGIC_ICON(v) { ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON = v; ComponentID.__f_RESIZABLE_VIEWPORT_MAGIC_ICON_done = true; }
  static __f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA_done = false;
  static get RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA_done) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA = InterfaceID.ToplevelOsrsStretch.MINIMAP; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA;
  }
  static set RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA(v) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA = v; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_DRAW_AREA_done = true; }
  static __f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER_done = false;
  static get RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER_done) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER = InterfaceID.ToplevelOsrsStretch.ORBS; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER;
  }
  static set RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER(v) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER = v; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_ORB_HOLDER_done = true; }
  static __f_RESIZABLE_VIEWPORT_MINIMAP_done = false;
  static get RESIZABLE_VIEWPORT_MINIMAP() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_done) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP = InterfaceID.ToplevelOsrsStretch.MAP_CONTAINER; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP;
  }
  static set RESIZABLE_VIEWPORT_MINIMAP(v) { ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP = v; ComponentID.__f_RESIZABLE_VIEWPORT_MINIMAP_done = true; }
  static __f_RESIZABLE_VIEWPORT_PRAYER_ICON_done = false;
  static get RESIZABLE_VIEWPORT_PRAYER_ICON() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON_done) { ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON = InterfaceID.ToplevelOsrsStretch.ICON5; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON;
  }
  static set RESIZABLE_VIEWPORT_PRAYER_ICON(v) { ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON = v; ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_ICON_done = true; }
  static __f_RESIZABLE_VIEWPORT_PRAYER_TAB_done = false;
  static get RESIZABLE_VIEWPORT_PRAYER_TAB() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB_done) { ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB = InterfaceID.ToplevelOsrsStretch.STONE5; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB;
  }
  static set RESIZABLE_VIEWPORT_PRAYER_TAB(v) { ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB = v; ComponentID.__f_RESIZABLE_VIEWPORT_PRAYER_TAB_done = true; }
  static __f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX_done = false;
  static get RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX() {
    if (!ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX_done) { ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX_done = true; ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX = InterfaceID.ToplevelOsrsStretch.HUD_CONTAINER_FRONT; }
    return ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX;
  }
  static set RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX(v) { ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX = v; ComponentID.__f_RESIZABLE_VIEWPORT_RESIZABLE_VIEWPORT_OLD_SCHOOL_BOX_done = true; }
  static __f_SEED_VAULT_INVENTORY_ITEM_CONTAINER_done = false;
  static get SEED_VAULT_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER = InterfaceID.SeedVaultDeposit.INV; }
    return ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER;
  }
  static set SEED_VAULT_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_SEED_VAULT_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_SEED_VAULT_ITEM_CONTAINER_done = false;
  static get SEED_VAULT_ITEM_CONTAINER() {
    if (!ComponentID.__f_SEED_VAULT_ITEM_CONTAINER_done) { ComponentID.__f_SEED_VAULT_ITEM_CONTAINER_done = true; ComponentID.__f_SEED_VAULT_ITEM_CONTAINER = InterfaceID.SeedVault.CATEGORY_LINES; }
    return ComponentID.__f_SEED_VAULT_ITEM_CONTAINER;
  }
  static set SEED_VAULT_ITEM_CONTAINER(v) { ComponentID.__f_SEED_VAULT_ITEM_CONTAINER = v; ComponentID.__f_SEED_VAULT_ITEM_CONTAINER_done = true; }
  static __f_SHOP_INVENTORY_ITEM_CONTAINER_done = false;
  static get SHOP_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER = InterfaceID.Shopmain.UNIVERSE; }
    return ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER;
  }
  static set SHOP_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_SHOP_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_SKILLS_CONTAINER_done = false;
  static get SKILLS_CONTAINER() {
    if (!ComponentID.__f_SKILLS_CONTAINER_done) { ComponentID.__f_SKILLS_CONTAINER_done = true; ComponentID.__f_SKILLS_CONTAINER = InterfaceID.Stats.UNIVERSE; }
    return ComponentID.__f_SKILLS_CONTAINER;
  }
  static set SKILLS_CONTAINER(v) { ComponentID.__f_SKILLS_CONTAINER = v; ComponentID.__f_SKILLS_CONTAINER_done = true; }
  static __f_SMITHING_INVENTORY_ITEM_CONTAINER_done = false;
  static get SMITHING_INVENTORY_ITEM_CONTAINER() {
    if (!ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER_done) { ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER_done = true; ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER = InterfaceID.Smithing.UNIVERSE; }
    return ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER;
  }
  static set SMITHING_INVENTORY_ITEM_CONTAINER(v) { ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER = v; ComponentID.__f_SMITHING_INVENTORY_ITEM_CONTAINER_done = true; }
  static __f_SPELLBOOK_FERTILE_SOIL_done = false;
  static get SPELLBOOK_FERTILE_SOIL() {
    if (!ComponentID.__f_SPELLBOOK_FERTILE_SOIL_done) { ComponentID.__f_SPELLBOOK_FERTILE_SOIL_done = true; ComponentID.__f_SPELLBOOK_FERTILE_SOIL = InterfaceID.MagicSpellbook.FERTILE_SOIL; }
    return ComponentID.__f_SPELLBOOK_FERTILE_SOIL;
  }
  static set SPELLBOOK_FERTILE_SOIL(v) { ComponentID.__f_SPELLBOOK_FERTILE_SOIL = v; ComponentID.__f_SPELLBOOK_FERTILE_SOIL_done = true; }
  static __f_TOA_RAID_LAYER_done = false;
  static get TOA_RAID_LAYER() {
    if (!ComponentID.__f_TOA_RAID_LAYER_done) { ComponentID.__f_TOA_RAID_LAYER_done = true; ComponentID.__f_TOA_RAID_LAYER = InterfaceID.ToaHud.CONTENT; }
    return ComponentID.__f_TOA_RAID_LAYER;
  }
  static set TOA_RAID_LAYER(v) { ComponentID.__f_TOA_RAID_LAYER = v; ComponentID.__f_TOA_RAID_LAYER_done = true; }
  static __f_VOLCANIC_MINE_VENT_A_PERCENTAGE_done = false;
  static get VOLCANIC_MINE_VENT_A_PERCENTAGE() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE_done) { ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE = InterfaceID.FossilVolcanicMine.VENTS; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE;
  }
  static set VOLCANIC_MINE_VENT_A_PERCENTAGE(v) { ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE = v; ComponentID.__f_VOLCANIC_MINE_VENT_A_PERCENTAGE_done = true; }
  static __f_VOLCANIC_MINE_VENT_A_STATUS_done = false;
  static get VOLCANIC_MINE_VENT_A_STATUS() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS_done) { ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS = InterfaceID.FossilVolcanicMine.CHAMBERS; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS;
  }
  static set VOLCANIC_MINE_VENT_A_STATUS(v) { ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS = v; ComponentID.__f_VOLCANIC_MINE_VENT_A_STATUS_done = true; }
  static __f_VOLCANIC_MINE_VENT_B_PERCENTAGE_done = false;
  static get VOLCANIC_MINE_VENT_B_PERCENTAGE() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE_done) { ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE = InterfaceID.FossilVolcanicMine.VENT_A; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE;
  }
  static set VOLCANIC_MINE_VENT_B_PERCENTAGE(v) { ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE = v; ComponentID.__f_VOLCANIC_MINE_VENT_B_PERCENTAGE_done = true; }
  static __f_VOLCANIC_MINE_VENT_B_STATUS_done = false;
  static get VOLCANIC_MINE_VENT_B_STATUS() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS_done) { ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS = InterfaceID.FossilVolcanicMine.CHAMBER_A; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS;
  }
  static set VOLCANIC_MINE_VENT_B_STATUS(v) { ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS = v; ComponentID.__f_VOLCANIC_MINE_VENT_B_STATUS_done = true; }
  static __f_VOLCANIC_MINE_VENT_C_PERCENTAGE_done = false;
  static get VOLCANIC_MINE_VENT_C_PERCENTAGE() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE_done) { ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE = InterfaceID.FossilVolcanicMine.VENT_B; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE;
  }
  static set VOLCANIC_MINE_VENT_C_PERCENTAGE(v) { ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE = v; ComponentID.__f_VOLCANIC_MINE_VENT_C_PERCENTAGE_done = true; }
  static __f_VOLCANIC_MINE_VENT_C_STATUS_done = false;
  static get VOLCANIC_MINE_VENT_C_STATUS() {
    if (!ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS_done) { ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS_done = true; ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS = InterfaceID.FossilVolcanicMine.CHAMBER_B; }
    return ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS;
  }
  static set VOLCANIC_MINE_VENT_C_STATUS(v) { ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS = v; ComponentID.__f_VOLCANIC_MINE_VENT_C_STATUS_done = true; }
  static __f_WORLD_MAP_MAPVIEW_done = false;
  static get WORLD_MAP_MAPVIEW() {
    if (!ComponentID.__f_WORLD_MAP_MAPVIEW_done) { ComponentID.__f_WORLD_MAP_MAPVIEW_done = true; ComponentID.__f_WORLD_MAP_MAPVIEW = InterfaceID.Worldmap.MAP_CONTAINER; }
    return ComponentID.__f_WORLD_MAP_MAPVIEW;
  }
  static set WORLD_MAP_MAPVIEW(v) { ComponentID.__f_WORLD_MAP_MAPVIEW = v; ComponentID.__f_WORLD_MAP_MAPVIEW_done = true; }
  static __f_WORLD_MAP_OVERVIEW_MAP_done = false;
  static get WORLD_MAP_OVERVIEW_MAP() {
    if (!ComponentID.__f_WORLD_MAP_OVERVIEW_MAP_done) { ComponentID.__f_WORLD_MAP_OVERVIEW_MAP_done = true; ComponentID.__f_WORLD_MAP_OVERVIEW_MAP = InterfaceID.Worldmap.OVERVIEW_CONTAINER; }
    return ComponentID.__f_WORLD_MAP_OVERVIEW_MAP;
  }
  static set WORLD_MAP_OVERVIEW_MAP(v) { ComponentID.__f_WORLD_MAP_OVERVIEW_MAP = v; ComponentID.__f_WORLD_MAP_OVERVIEW_MAP_done = true; }
  static __f_WORLD_MAP_SEARCH_done = false;
  static get WORLD_MAP_SEARCH() {
    if (!ComponentID.__f_WORLD_MAP_SEARCH_done) { ComponentID.__f_WORLD_MAP_SEARCH_done = true; ComponentID.__f_WORLD_MAP_SEARCH = InterfaceID.Worldmap.MAPLIST_DISPLAY; }
    return ComponentID.__f_WORLD_MAP_SEARCH;
  }
  static set WORLD_MAP_SEARCH(v) { ComponentID.__f_WORLD_MAP_SEARCH = v; ComponentID.__f_WORLD_MAP_SEARCH_done = true; }
  static __f_WORLD_MAP_SURFACE_SELECTOR_done = false;
  static get WORLD_MAP_SURFACE_SELECTOR() {
    if (!ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR_done) { ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR_done = true; ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR = InterfaceID.Worldmap.MAPLIST_BOX_GRAPHIC0; }
    return ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR;
  }
  static set WORLD_MAP_SURFACE_SELECTOR(v) { ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR = v; ComponentID.__f_WORLD_MAP_SURFACE_SELECTOR_done = true; }
  static __f_WORLD_SWITCHER_WORLD_LIST_done = false;
  static get WORLD_SWITCHER_WORLD_LIST() {
    if (!ComponentID.__f_WORLD_SWITCHER_WORLD_LIST_done) { ComponentID.__f_WORLD_SWITCHER_WORLD_LIST_done = true; ComponentID.__f_WORLD_SWITCHER_WORLD_LIST = InterfaceID.Worldswitcher.BUTTONS; }
    return ComponentID.__f_WORLD_SWITCHER_WORLD_LIST;
  }
  static set WORLD_SWITCHER_WORLD_LIST(v) { ComponentID.__f_WORLD_SWITCHER_WORLD_LIST = v; ComponentID.__f_WORLD_SWITCHER_WORLD_LIST_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (ComponentID.__clinitDone) return;
    ComponentID.__clinitDone = true;
  }

}

