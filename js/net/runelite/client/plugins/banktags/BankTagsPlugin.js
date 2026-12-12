import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BankTagsConfig } from './BankTagsConfig.js';
import { BankTagsService } from './BankTagsService.js';
import { TagManager } from './TagManager.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { GrandExchangeSearched } from '../../../api/events/GrandExchangeSearched.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { SpriteManager } from '../../game/SpriteManager.js';
import { ChatboxPanelManager } from '../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../Plugin.js';
import { BankSearch } from '../bank/BankSearch.js';
import { Layout } from './tabs/Layout.js';
import { LayoutManager } from './tabs/LayoutManager.js';
import { TabInterface } from './tabs/TabInterface.js';
import { FILTERED_CHARS } from './tabs/TabInterface.js';
import { TabSprites } from './tabs/TabSprites.js';
import { Text } from '../../util/Text.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BankTag } from './BankTag.js';

export class BankTagsPlugin extends Plugin {
  static __f_CONFIG_GROUP_done = false;
  static get CONFIG_GROUP() {
    if (!BankTagsPlugin.__f_CONFIG_GROUP_done) { BankTagsPlugin.__f_CONFIG_GROUP_done = true; BankTagsPlugin.__f_CONFIG_GROUP = "banktags"; }
    return BankTagsPlugin.__f_CONFIG_GROUP;
  }
  static set CONFIG_GROUP(v) { BankTagsPlugin.__f_CONFIG_GROUP = v; BankTagsPlugin.__f_CONFIG_GROUP_done = true; }
  static __f_TAG_ICON_PREFIX_done = false;
  static get TAG_ICON_PREFIX() {
    if (!BankTagsPlugin.__f_TAG_ICON_PREFIX_done) { BankTagsPlugin.__f_TAG_ICON_PREFIX_done = true; BankTagsPlugin.__f_TAG_ICON_PREFIX = "icon_"; }
    return BankTagsPlugin.__f_TAG_ICON_PREFIX;
  }
  static set TAG_ICON_PREFIX(v) { BankTagsPlugin.__f_TAG_ICON_PREFIX = v; BankTagsPlugin.__f_TAG_ICON_PREFIX_done = true; }
  static __f_TAG_TABS_CONFIG_done = false;
  static get TAG_TABS_CONFIG() {
    if (!BankTagsPlugin.__f_TAG_TABS_CONFIG_done) { BankTagsPlugin.__f_TAG_TABS_CONFIG_done = true; BankTagsPlugin.__f_TAG_TABS_CONFIG = "tagtabs"; }
    return BankTagsPlugin.__f_TAG_TABS_CONFIG;
  }
  static set TAG_TABS_CONFIG(v) { BankTagsPlugin.__f_TAG_TABS_CONFIG = v; BankTagsPlugin.__f_TAG_TABS_CONFIG_done = true; }
  static __f_TAG_LAYOUT_PREFIX_done = false;
  static get TAG_LAYOUT_PREFIX() {
    if (!BankTagsPlugin.__f_TAG_LAYOUT_PREFIX_done) { BankTagsPlugin.__f_TAG_LAYOUT_PREFIX_done = true; BankTagsPlugin.__f_TAG_LAYOUT_PREFIX = "layout_"; }
    return BankTagsPlugin.__f_TAG_LAYOUT_PREFIX;
  }
  static set TAG_LAYOUT_PREFIX(v) { BankTagsPlugin.__f_TAG_LAYOUT_PREFIX = v; BankTagsPlugin.__f_TAG_LAYOUT_PREFIX_done = true; }
  static __f_ITEM_KEY_PREFIX_done = false;
  static get ITEM_KEY_PREFIX() {
    if (!BankTagsPlugin.__f_ITEM_KEY_PREFIX_done) { BankTagsPlugin.__f_ITEM_KEY_PREFIX_done = true; BankTagsPlugin.__f_ITEM_KEY_PREFIX = "item_"; }
    return BankTagsPlugin.__f_ITEM_KEY_PREFIX;
  }
  static set ITEM_KEY_PREFIX(v) { BankTagsPlugin.__f_ITEM_KEY_PREFIX = v; BankTagsPlugin.__f_ITEM_KEY_PREFIX_done = true; }
  static __f_TAG_HIDDEN_PREFIX_done = false;
  static get TAG_HIDDEN_PREFIX() {
    if (!BankTagsPlugin.__f_TAG_HIDDEN_PREFIX_done) { BankTagsPlugin.__f_TAG_HIDDEN_PREFIX_done = true; BankTagsPlugin.__f_TAG_HIDDEN_PREFIX = "hidden_"; }
    return BankTagsPlugin.__f_TAG_HIDDEN_PREFIX;
  }
  static set TAG_HIDDEN_PREFIX(v) { BankTagsPlugin.__f_TAG_HIDDEN_PREFIX = v; BankTagsPlugin.__f_TAG_HIDDEN_PREFIX_done = true; }
  static __f_TAG_SEARCH_done = false;
  static get TAG_SEARCH() {
    if (!BankTagsPlugin.__f_TAG_SEARCH_done) { BankTagsPlugin.__f_TAG_SEARCH_done = true; BankTagsPlugin.__f_TAG_SEARCH = "tag:"; }
    return BankTagsPlugin.__f_TAG_SEARCH;
  }
  static set TAG_SEARCH(v) { BankTagsPlugin.__f_TAG_SEARCH = v; BankTagsPlugin.__f_TAG_SEARCH_done = true; }
  static __f_EDIT_TAGS_MENU_OPTION_done = false;
  static get EDIT_TAGS_MENU_OPTION() {
    if (!BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION_done) { BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION_done = true; BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION = "Edit-tags"; }
    return BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION;
  }
  static set EDIT_TAGS_MENU_OPTION(v) { BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION = v; BankTagsPlugin.__f_EDIT_TAGS_MENU_OPTION_done = true; }
  static __f_VAR_TAG_SUFFIX_done = false;
  static get VAR_TAG_SUFFIX() {
    if (!BankTagsPlugin.__f_VAR_TAG_SUFFIX_done) { BankTagsPlugin.__f_VAR_TAG_SUFFIX_done = true; BankTagsPlugin.__f_VAR_TAG_SUFFIX = "*"; }
    return BankTagsPlugin.__f_VAR_TAG_SUFFIX;
  }
  static set VAR_TAG_SUFFIX(v) { BankTagsPlugin.__f_VAR_TAG_SUFFIX = v; BankTagsPlugin.__f_VAR_TAG_SUFFIX_done = true; }
  static __f_MAX_RESULT_COUNT_done = false;
  static get MAX_RESULT_COUNT() {
    if (!BankTagsPlugin.__f_MAX_RESULT_COUNT_done) { BankTagsPlugin.__f_MAX_RESULT_COUNT_done = true; BankTagsPlugin.__f_MAX_RESULT_COUNT = 250; }
    return BankTagsPlugin.__f_MAX_RESULT_COUNT;
  }
  static set MAX_RESULT_COUNT(v) { BankTagsPlugin.__f_MAX_RESULT_COUNT = v; BankTagsPlugin.__f_MAX_RESULT_COUNT_done = true; }
  static __f_SEARCH_BANK_INPUT_TEXT_done = false;
  static get SEARCH_BANK_INPUT_TEXT() {
    if (!BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_done) { BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_done = true; BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT = "Show items whose names or tags contain the following text:<br>(To show only tagged items, start your search with 'tag:')"; }
    return BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT;
  }
  static set SEARCH_BANK_INPUT_TEXT(v) { BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT = v; BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_done = true; }
  static __f_SEARCH_BANK_INPUT_TEXT_FOUND_done = false;
  static get SEARCH_BANK_INPUT_TEXT_FOUND() {
    if (!BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND_done) { BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND_done = true; BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND = "Show items whose names or tags contain the following text: (%d found)<br>(To show only tagged items, start your search with 'tag:')"; }
    return BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND;
  }
  static set SEARCH_BANK_INPUT_TEXT_FOUND(v) { BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND = v; BankTagsPlugin.__f_SEARCH_BANK_INPUT_TEXT_FOUND_done = true; }
  static __f_BANK_ITEM_WIDTH_done = false;
  static get BANK_ITEM_WIDTH() {
    if (!BankTagsPlugin.__f_BANK_ITEM_WIDTH_done) { BankTagsPlugin.__f_BANK_ITEM_WIDTH_done = true; BankTagsPlugin.__f_BANK_ITEM_WIDTH = 36; }
    return BankTagsPlugin.__f_BANK_ITEM_WIDTH;
  }
  static set BANK_ITEM_WIDTH(v) { BankTagsPlugin.__f_BANK_ITEM_WIDTH = v; BankTagsPlugin.__f_BANK_ITEM_WIDTH_done = true; }
  static __f_BANK_ITEM_HEIGHT_done = false;
  static get BANK_ITEM_HEIGHT() {
    if (!BankTagsPlugin.__f_BANK_ITEM_HEIGHT_done) { BankTagsPlugin.__f_BANK_ITEM_HEIGHT_done = true; BankTagsPlugin.__f_BANK_ITEM_HEIGHT = 32; }
    return BankTagsPlugin.__f_BANK_ITEM_HEIGHT;
  }
  static set BANK_ITEM_HEIGHT(v) { BankTagsPlugin.__f_BANK_ITEM_HEIGHT = v; BankTagsPlugin.__f_BANK_ITEM_HEIGHT_done = true; }
  static __f_BANK_ITEM_X_PADDING_done = false;
  static get BANK_ITEM_X_PADDING() {
    if (!BankTagsPlugin.__f_BANK_ITEM_X_PADDING_done) { BankTagsPlugin.__f_BANK_ITEM_X_PADDING_done = true; BankTagsPlugin.__f_BANK_ITEM_X_PADDING = 12; }
    return BankTagsPlugin.__f_BANK_ITEM_X_PADDING;
  }
  static set BANK_ITEM_X_PADDING(v) { BankTagsPlugin.__f_BANK_ITEM_X_PADDING = v; BankTagsPlugin.__f_BANK_ITEM_X_PADDING_done = true; }
  static __f_BANK_ITEM_Y_PADDING_done = false;
  static get BANK_ITEM_Y_PADDING() {
    if (!BankTagsPlugin.__f_BANK_ITEM_Y_PADDING_done) { BankTagsPlugin.__f_BANK_ITEM_Y_PADDING_done = true; BankTagsPlugin.__f_BANK_ITEM_Y_PADDING = 4; }
    return BankTagsPlugin.__f_BANK_ITEM_Y_PADDING;
  }
  static set BANK_ITEM_Y_PADDING(v) { BankTagsPlugin.__f_BANK_ITEM_Y_PADDING = v; BankTagsPlugin.__f_BANK_ITEM_Y_PADDING_done = true; }
  static __f_BANK_ITEMS_PER_ROW_done = false;
  static get BANK_ITEMS_PER_ROW() {
    if (!BankTagsPlugin.__f_BANK_ITEMS_PER_ROW_done) { BankTagsPlugin.__f_BANK_ITEMS_PER_ROW_done = true; BankTagsPlugin.__f_BANK_ITEMS_PER_ROW = 8; }
    return BankTagsPlugin.__f_BANK_ITEMS_PER_ROW;
  }
  static set BANK_ITEMS_PER_ROW(v) { BankTagsPlugin.__f_BANK_ITEMS_PER_ROW = v; BankTagsPlugin.__f_BANK_ITEMS_PER_ROW_done = true; }
  static __f_BANK_ITEM_START_X_done = false;
  static get BANK_ITEM_START_X() {
    if (!BankTagsPlugin.__f_BANK_ITEM_START_X_done) { BankTagsPlugin.__f_BANK_ITEM_START_X_done = true; BankTagsPlugin.__f_BANK_ITEM_START_X = 51; }
    return BankTagsPlugin.__f_BANK_ITEM_START_X;
  }
  static set BANK_ITEM_START_X(v) { BankTagsPlugin.__f_BANK_ITEM_START_X = v; BankTagsPlugin.__f_BANK_ITEM_START_X_done = true; }
  static __f_BANK_ITEM_START_Y_done = false;
  static get BANK_ITEM_START_Y() {
    if (!BankTagsPlugin.__f_BANK_ITEM_START_Y_done) { BankTagsPlugin.__f_BANK_ITEM_START_Y_done = true; BankTagsPlugin.__f_BANK_ITEM_START_Y = 0; }
    return BankTagsPlugin.__f_BANK_ITEM_START_Y;
  }
  static set BANK_ITEM_START_Y(v) { BankTagsPlugin.__f_BANK_ITEM_START_Y = v; BankTagsPlugin.__f_BANK_ITEM_START_Y_done = true; }
  itemManager;
  client;
  clientThread;
  chatboxPanelManager;
  tagManager;
  tabInterface;
  layoutManager;
  spriteManager;
  configManager;
  eventBus;
  bankSearch;
  config;
  developerMode;
  activeTag;
  activeBankTag;
  activeLayout;
  options = 0;

  static __fieldAnns = {
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    chatboxPanelManager: { type: "ChatboxPanelManager", anns: ["Inject"], ctor: () => ChatboxPanelManager },
    tagManager: { type: "TagManager", anns: ["Inject"], ctor: () => TagManager },
    tabInterface: { type: "TabInterface", anns: ["Inject"], ctor: () => TabInterface },
    layoutManager: { type: "LayoutManager", anns: ["Inject"], ctor: () => LayoutManager },
    spriteManager: { type: "SpriteManager", anns: ["Inject"], ctor: () => SpriteManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    bankSearch: { type: "BankSearch", anns: ["Inject"], ctor: () => BankSearch },
    config: { type: "BankTagsConfig", anns: ["Inject"] },
    developerMode: { type: "boolean", anns: ["Inject","Named(developerMode)"] },
    activeTag: { type: "String", anns: ["Getter"], ctor: () => String },
    activeBankTag: { type: "BankTag", anns: ["Getter"], ctor: () => BankTag },
    activeLayout: { type: "Layout", anns: ["Getter"], ctor: () => Layout },
    options: { type: "int", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BankTagsPlugin.__clinitDone) return;
    BankTagsPlugin.__clinitDone = true;
  }

  configure(binder) {
    binder.bind((TagManager).class);
  }

  getPublicModule() {
    return (b) => {
      b.bind((BankTagsService).class).toProvider(Providers.of_(this));
      b.bind((LayoutManager).class).toProvider(Providers.of_(this.layoutManager));
      b.bind((TagManager).class).toProvider(Providers.of_(this.tagManager));
};
  }

  getConfig(configManager) {
    return configManager.getConfig((BankTagsConfig).class);
  }

  resetConfiguration() {
    let extraKeys = Lists.newArrayList(((BankTagsPlugin.CONFIG_GROUP + ".") + BankTagsPlugin.ITEM_KEY_PREFIX), ((BankTagsPlugin.CONFIG_GROUP + ".") + BankTagsPlugin.TAG_ICON_PREFIX), ((BankTagsPlugin.CONFIG_GROUP + ".") + BankTagsPlugin.TAG_TABS_CONFIG), ((BankTagsPlugin.CONFIG_GROUP + ".") + BankTagsPlugin.TAG_LAYOUT_PREFIX));
    for (const prefix of extraKeys)
    {
      let keys = this.configManager.getConfigurationKeys(prefix);
      for (const key of keys)
      {
        let str = key.split("\\.", 2);
        if ((str.length == 2))
        {
          this.configManager.unsetConfiguration(str[0], str[1]);
        }
      }
    }
    this.clientThread.invokeLater(__mref(this, "reinitBank"));
  }

  startUp() {
    this.cleanConfig();
    this.spriteManager.addSpriteOverrides(TabSprites.values());
    this.eventBus.register(this.tabInterface);
    this.layoutManager.register();
    this.clientThread.invokeLater(__mref(this, "reinitBank"));
  }

  shutDown() {
    this.eventBus.unregister(this.tabInterface);
    this.layoutManager.unregister();
    this.clientThread.invokeLater(() => {
      this.tabInterface.deinit();
      this.reinitBank();
});
    this.spriteManager.removeSpriteOverrides(TabSprites.values());
  }

  reinitBank() {
    let w = this.client.getWidget(InterfaceID.Bankmain.UNIVERSE);
    if ((w != null))
    {
      this.client.createScriptEventBuilder(w.getOnLoadListener()).setSource(w).build().run();
    }
  }

  cleanConfig() {
    this.removeInvalidTags("tagtabs");
    let tags = this.configManager.getConfigurationKeys((BankTagsPlugin.CONFIG_GROUP + ".item_"));
    tags.forEach((s) => {
      let split = s.split("\\.", 2);
      this.removeInvalidTags(split[1]);
});
    let icons = this.configManager.getConfigurationKeys((BankTagsPlugin.CONFIG_GROUP + ".icon_"));
    icons.forEach((s) => {
      let split = s.split("\\.", 2);
      let replaced = split[1].replaceAll("[<>/]", "");
      if ((!__eq(split[1], replaced)))
      {
        let value_ = this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, split[1]);
        this.configManager.unsetConfiguration(BankTagsPlugin.CONFIG_GROUP, split[1]);
        if ((replaced.length > "icon_".length))
        {
          this.configManager.setConfiguration(BankTagsPlugin.CONFIG_GROUP, replaced, value_);
        }
      }
});
  }

  removeInvalidTags(key) {
    let value_ = this.configManager.getConfiguration(BankTagsPlugin.CONFIG_GROUP, key);
    if ((value_ == null))
    {
      return;
    }
    let replaced = value_.replaceAll("[<>:/]", "");
    if ((!__eq(value_, replaced)))
    {
      (replaced = Text.toCSV(Text.fromCSV(replaced)));
      if (__isEmpty(replaced))
      {
        this.configManager.unsetConfiguration(BankTagsPlugin.CONFIG_GROUP, key);
      }
      else
      {
        this.configManager.setConfiguration(BankTagsPlugin.CONFIG_GROUP, key, replaced);
      }
    }
  }

  onGrandExchangeSearched(event) {
    let input = this.client.getVarcStrValue(VarClientID.MESLAYERINPUT);
    if ((!input.startsWith(BankTagsPlugin.TAG_SEARCH)))
    {
      return;
    }
    event.consume();
    let tag = input.substring(BankTagsPlugin.TAG_SEARCH.length).trim();
    let ids = this.tagManager.getItemsForTag(tag).stream().mapToInt(__mref(Math, "abs")).mapToObj(__mref(ItemVariationMapping, "getVariations")).flatMap(__mref(Collection, "stream")).distinct().filter((i) => this.itemManager.getItemComposition(i).isGeTradeable()).limit(BankTagsPlugin.MAX_RESULT_COUNT).collect(Collectors.toCollection(__mref(TreeSet, "new")));
    this.client.setGeSearchResultIndex(0);
    this.client.setGeSearchResultCount(ids.size());
    this.client.setGeSearchResultIds(Shorts.toArray(ids));
  }

  onScriptCallbackEvent(event) {
    let eventName = event.getEventName();
    let intStack = this.client.getIntStack();
    let objectStack = this.client.getObjectStack();
    let intStackSize = this.client.getIntStackSize();
    let objectStackSize = this.client.getObjectStackSize();
    switch (eventName) {
      case "setSearchBankInputText":
      case "setSearchBankInputTextFound":
      case "bankSearchFilter":
      case "getSearchingTagTab":
      case "bankBuildTab":
    }
  }

  onMenuEntryAdded(event) {
    if ((((event.getActionParam1() == InterfaceID.Bankmain.ITEMS) && (__eq(event.getOption(), "Examine") || (__eq(event.getOption(), "Withdraw-All-but-1") && (!this.client.getItemContainer(InventoryID.BANK).contains(event.getItemId()))))) || ((event.getActionParam1() == InterfaceID.SharedBank.ITEMS) && __eq(event.getOption(), "Examine"))))
    {
      let container = this.client.getWidget(event.getActionParam1());
      let item = container.getChild(event.getActionParam0());
      let itemId = item.getItemId();
      let tags = this.tagManager.getTags(itemId, false);
      tags.addAll(this.tagManager.getTags(itemId, true));
      let tagCount = ((tags.stream().filter((tag) => (this.developerMode || (!this.tagManager.isHidden(tag)))).count()) | 0);
      let text = BankTagsPlugin.EDIT_TAGS_MENU_OPTION;
      if ((tagCount > 0))
      {
        (text += ((" (" + tagCount) + ")"));
      }
      let index = (__eq(event.getOption(), "Examine") ? (-1) : (-2));
      this.client.createMenuEntry(index).setParam0(event.getActionParam0()).setParam1(event.getActionParam1()).setTarget(event.getTarget()).setOption(text).setType(MenuAction.RUNELITE).setIdentifier(event.getIdentifier()).setItemId(event.getItemId()).onClick(__mref(this, "editTags"));
    }
  }

  editTags(entry) {
    let itemId = entry.getItemId();
    let itemComposition = this.itemManager.getItemComposition(itemId);
    let name = itemComposition.getName();
    let tags = this.tagManager.getTags(itemId, false).stream().filter((tag) => (this.developerMode || (!this.tagManager.isHidden(tag)))).collect(Collectors.toList());
    this.tagManager.getTags(itemId, true).stream().filter((tag) => (this.developerMode || (!this.tagManager.isHidden(tag)))).map((tag) => (tag + "*")).forEach(__mref(tags, "add"));
    let initialValue = Text.toCSV(tags);
    this.chatboxPanelManager.openTextInput((((name + " tags:<br>(append ") + BankTagsPlugin.VAR_TAG_SUFFIX) + " for variation tag)")).addCharValidator(FILTERED_CHARS).value_(initialValue).onDone((newValue) => this.clientThread.invoke(() => {
      let newTags = new ArrayList(Text.fromCSV(newValue.toLowerCase()));
      let newVarTags = new ArrayList(newTags).stream().filter((s) => s.endsWith(BankTagsPlugin.VAR_TAG_SUFFIX)).map((s) => {
        newTags.remove(s);
        return s.substring(0, (s.length - BankTagsPlugin.VAR_TAG_SUFFIX.length));
  }).collect(Collectors.toList());
      this.tagManager.setTagString(itemId, Text.toCSV(newTags), false);
      this.tagManager.setTagString(itemId, Text.toCSV(newVarTags), true);
      this.tabInterface.reloadActiveTab();
})).build();
  }

  onConfigChanged(configChanged) {
    if ((__eq(configChanged.getGroup(), BankTagsPlugin.CONFIG_GROUP) && __eq(configChanged.getKey(), "useTabs")))
    {
      this.clientThread.invokeLater(__mref(this, "reinitBank"));
    }
  }

  openTag(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && __args[1] instanceof Layout) return this.openTag$2(...__args);
    }
    if (__args.length === 3) {
      if (typeof __args[0] === 'string' && __args[1] instanceof Layout && typeof __args[2] === 'number') return this.openTag$3(...__args);
    }
  }

  openTag$2(tag, layout) {
    this.openTag(tag, layout, OPTION_ALLOW_MODIFICATIONS);
  }

  openTag$3(tag, layout, options) {
    if ((tag == null))
    {
      (this.activeTag = null);
      (this.activeBankTag = null);
      (this.activeLayout = null);
      (this.options = 0);
      return;
    }
    (this.activeTag = tag);
    (this.activeBankTag = this.buildSearchFilterBankTag(tag));
    (this.activeLayout = layout);
    (this.options = options);
    this.tabInterface.openTag(tag, layout, options, true);
  }

  buildSearchFilterBankTag(tag) {
    let custom = this.tagManager.findTag(tag);
    return (itemId) => (this.tagManager.findTag(itemId, tag) || ((custom != null) && custom.contains(itemId)));
  }

  openBankTag(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.openBankTag$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'string' && typeof __args[1] === 'number') return this.openBankTag$2(...__args);
    }
  }

  openBankTag$1(name) {
    this.openBankTag(name, OPTION_ALLOW_MODIFICATIONS);
  }

  openBankTag$2(name, options) {
    let layout = (((options & OPTION_NO_LAYOUT) != 0) ? null : this.layoutManager.loadLayout(name));
    this.openTag(name, layout, options);
  }

  closeBankTag() {
    this.tabInterface.closeTag(false);
    (this.activeTag = null);
    (this.activeBankTag = null);
    (this.activeLayout = null);
    (this.options = 0);
    this.bankSearch.layoutBank();
  }

}

export const CONFIG_GROUP = BankTagsPlugin.CONFIG_GROUP;
export const ITEM_KEY_PREFIX = BankTagsPlugin.ITEM_KEY_PREFIX;
export const TAG_HIDDEN_PREFIX = BankTagsPlugin.TAG_HIDDEN_PREFIX;
export const BANK_ITEMS_PER_ROW = BankTagsPlugin.BANK_ITEMS_PER_ROW;
export const BANK_ITEM_HEIGHT = BankTagsPlugin.BANK_ITEM_HEIGHT;
export const BANK_ITEM_START_X = BankTagsPlugin.BANK_ITEM_START_X;
export const BANK_ITEM_WIDTH = BankTagsPlugin.BANK_ITEM_WIDTH;
export const BANK_ITEM_X_PADDING = BankTagsPlugin.BANK_ITEM_X_PADDING;
export const BANK_ITEM_Y_PADDING = BankTagsPlugin.BANK_ITEM_Y_PADDING;
export const TAG_LAYOUT_PREFIX = BankTagsPlugin.TAG_LAYOUT_PREFIX;
export const TAG_SEARCH = BankTagsPlugin.TAG_SEARCH;
export const VAR_TAG_SUFFIX = BankTagsPlugin.VAR_TAG_SUFFIX;
export const TAG_ICON_PREFIX = BankTagsPlugin.TAG_ICON_PREFIX;
export const TAG_TABS_CONFIG = BankTagsPlugin.TAG_TABS_CONFIG;

