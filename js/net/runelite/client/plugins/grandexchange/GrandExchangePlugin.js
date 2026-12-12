import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeConfig } from './GrandExchangeConfig.js';
import { GrandExchangePanel } from './GrandExchangePanel.js';
import { GrandExchangeSearchMode } from './GrandExchangeSearchMode.js';
import { SavedOffer } from './SavedOffer.js';
import { Trade } from './Trade.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { GrandExchangeOffer } from '../../../api/GrandExchangeOffer.js';
import { GrandExchangeOfferState } from '../../../api/GrandExchangeOfferState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GrandExchangeOfferChanged } from '../../../api/events/GrandExchangeOfferChanged.js';
import { GrandExchangeSearched } from '../../../api/events/GrandExchangeSearched.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { RuneLiteConfig } from '../../config/RuneLiteConfig.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { Plugin } from '../Plugin.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { LinkBrowser } from '../../util/LinkBrowser.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Text } from '../../util/Text.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { FuzzySearchScorer } from './FuzzySearchScorer.js';
import { GrandExchangeInputListener } from './GrandExchangeInputListener.js';

export class GrandExchangePlugin extends Plugin {
  static __f_GE_SLOTS_done = false;
  static get GE_SLOTS() {
    if (!GrandExchangePlugin.__f_GE_SLOTS_done) { GrandExchangePlugin.__f_GE_SLOTS_done = true; GrandExchangePlugin.__f_GE_SLOTS = 8; }
    return GrandExchangePlugin.__f_GE_SLOTS;
  }
  static set GE_SLOTS(v) { GrandExchangePlugin.__f_GE_SLOTS = v; GrandExchangePlugin.__f_GE_SLOTS_done = true; }
  static __f_GE_MAX_EXAMINE_LEN_done = false;
  static get GE_MAX_EXAMINE_LEN() {
    if (!GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN_done) { GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN_done = true; GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN = 100; }
    return GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN;
  }
  static set GE_MAX_EXAMINE_LEN(v) { GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN = v; GrandExchangePlugin.__f_GE_MAX_EXAMINE_LEN_done = true; }
  static __f_BUY_LIMIT_GE_TEXT_done = false;
  static get BUY_LIMIT_GE_TEXT() {
    if (!GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT_done) { GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT_done = true; GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT = "Buy limit: "; }
    return GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT;
  }
  static set BUY_LIMIT_GE_TEXT(v) { GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT = v; GrandExchangePlugin.__f_BUY_LIMIT_GE_TEXT_done = true; }
  static __f_BUY_LIMIT_KEY_done = false;
  static get BUY_LIMIT_KEY() {
    if (!GrandExchangePlugin.__f_BUY_LIMIT_KEY_done) { GrandExchangePlugin.__f_BUY_LIMIT_KEY_done = true; GrandExchangePlugin.__f_BUY_LIMIT_KEY = "buylimit"; }
    return GrandExchangePlugin.__f_BUY_LIMIT_KEY;
  }
  static set BUY_LIMIT_KEY(v) { GrandExchangePlugin.__f_BUY_LIMIT_KEY = v; GrandExchangePlugin.__f_BUY_LIMIT_KEY_done = true; }
  static __f_BUY_LIMIT_RESET_done = false;
  static get BUY_LIMIT_RESET() {
    if (!GrandExchangePlugin.__f_BUY_LIMIT_RESET_done) { GrandExchangePlugin.__f_BUY_LIMIT_RESET_done = true; GrandExchangePlugin.__f_BUY_LIMIT_RESET = Duration.ofHours(4); }
    return GrandExchangePlugin.__f_BUY_LIMIT_RESET;
  }
  static set BUY_LIMIT_RESET(v) { GrandExchangePlugin.__f_BUY_LIMIT_RESET = v; GrandExchangePlugin.__f_BUY_LIMIT_RESET_done = true; }
  static __f_SEARCH_GRAND_EXCHANGE_done = false;
  static get SEARCH_GRAND_EXCHANGE() {
    if (!GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE_done) { GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE_done = true; GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE = "Search Grand Exchange"; }
    return GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE;
  }
  static set SEARCH_GRAND_EXCHANGE(v) { GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE = v; GrandExchangePlugin.__f_SEARCH_GRAND_EXCHANGE_done = true; }
  static __f_MAX_RESULT_COUNT_done = false;
  static get MAX_RESULT_COUNT() {
    if (!GrandExchangePlugin.__f_MAX_RESULT_COUNT_done) { GrandExchangePlugin.__f_MAX_RESULT_COUNT_done = true; GrandExchangePlugin.__f_MAX_RESULT_COUNT = 250; }
    return GrandExchangePlugin.__f_MAX_RESULT_COUNT;
  }
  static set MAX_RESULT_COUNT(v) { GrandExchangePlugin.__f_MAX_RESULT_COUNT = v; GrandExchangePlugin.__f_MAX_RESULT_COUNT_done = true; }
  static __f_FUZZY_HIGHLIGHT_COLOR_done = false;
  static get FUZZY_HIGHLIGHT_COLOR() {
    if (!GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR_done) { GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR_done = true; GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR = new Color(8388608); }
    return GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR;
  }
  static set FUZZY_HIGHLIGHT_COLOR(v) { GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR = v; GrandExchangePlugin.__f_FUZZY_HIGHLIGHT_COLOR_done = true; }
  static __f_MAX_TRADE_HISTORY_done = false;
  static get MAX_TRADE_HISTORY() {
    if (!GrandExchangePlugin.__f_MAX_TRADE_HISTORY_done) { GrandExchangePlugin.__f_MAX_TRADE_HISTORY_done = true; GrandExchangePlugin.__f_MAX_TRADE_HISTORY = 1024; }
    return GrandExchangePlugin.__f_MAX_TRADE_HISTORY;
  }
  static set MAX_TRADE_HISTORY(v) { GrandExchangePlugin.__f_MAX_TRADE_HISTORY = v; GrandExchangePlugin.__f_MAX_TRADE_HISTORY_done = true; }
  static __f_MAX_TRADE_DAYS_done = false;
  static get MAX_TRADE_DAYS() {
    if (!GrandExchangePlugin.__f_MAX_TRADE_DAYS_done) { GrandExchangePlugin.__f_MAX_TRADE_DAYS_done = true; GrandExchangePlugin.__f_MAX_TRADE_DAYS = 365; }
    return GrandExchangePlugin.__f_MAX_TRADE_DAYS;
  }
  static set MAX_TRADE_DAYS(v) { GrandExchangePlugin.__f_MAX_TRADE_DAYS = v; GrandExchangePlugin.__f_MAX_TRADE_DAYS_done = true; }
  button;
  panel;
  hotKeyPressed;
  inputListener;
  itemManager;
  mouseManager;
  keyManager;
  client;
  clientToolbar;
  config;
  notifier;
  configManager;
  gson;
  runeLiteConfig;
  clientThread;
  scheduledExecutorService;
  fuzzySearchScorer;
  lastLoginTick = 0;
  wasFuzzySearch;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    panel: { type: "GrandExchangePanel", anns: ["Setter(AccessLevel.PACKAGE)"], ctor: () => GrandExchangePanel },
    hotKeyPressed: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    inputListener: { type: "GrandExchangeInputListener", anns: ["Inject"], ctor: () => GrandExchangeInputListener },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    client: { type: "Client", anns: ["Inject"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    config: { type: "GrandExchangeConfig", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    gson: { type: "Gson", anns: ["Inject"] },
    runeLiteConfig: { type: "RuneLiteConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    scheduledExecutorService: { type: "ScheduledExecutorService", anns: ["Inject"] },
    fuzzySearchScorer: { type: "FuzzySearchScorer", anns: ["Inject"], ctor: () => FuzzySearchScorer },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangePlugin.__clinitDone) return;
    GrandExchangePlugin.__clinitDone = true;
  }

  getOffer(slot) {
    let offer = this.configManager.getRSProfileConfiguration("geoffer", Integer.toString(slot));
    if ((offer == null))
    {
      return null;
    }
    return this.gson.fromJson(offer, (SavedOffer).class);
  }

  setOffer(slot, offer) {
    this.configManager.setRSProfileConfiguration("geoffer", Integer.toString(slot), this.gson.toJson(offer));
  }

  deleteOffer(slot) {
    this.configManager.unsetRSProfileConfiguration("geoffer", Integer.toString(slot));
  }

  saveTrade(trade) {
    let trades = new ArrayList();
    let history = this.configManager.getRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, "tradeHistory");
    let type = new TypeToken().getType();
    if ((history != null))
    {
      try {
        let t = this.gson.fromJson(history, type);
        if ((t != null))
        {
          (trades = t);
        }
      }
      catch (ex)
      {
        GrandExchangePlugin.log.warn("error updating saved trades", ex);
      }
    }
    let ago = Instant.now().minus(GrandExchangePlugin.MAX_TRADE_DAYS, ChronoUnit.DAYS);
    while (((!__isEmpty(trades)) && ((trades.size() >= GrandExchangePlugin.MAX_TRADE_HISTORY) || trades.get_(0).time.isBefore(ago))))
    {
      trades.remove(0);
    }
    trades.add(trade);
    this.configManager.setRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, "tradeHistory", this.gson.toJson(trades, type));
  }

  provideConfig(configManager) {
    return configManager.getConfig((GrandExchangeConfig).class);
  }

  startUp() {
    (this.panel = injector.getInstance((GrandExchangePanel).class));
    let icon = ImageUtil.loadImageResource(getClass(), "ge_icon.png");
    (this.button = NavigationButton.builder().tooltip("Grand Exchange").icon(icon).priority(3).panel(this.panel).build());
    this.clientToolbar.addNavigation(this.button);
    if (this.config.quickLookup())
    {
      this.mouseManager.registerMouseListener(this.inputListener);
      this.keyManager.registerKeyListener(this.inputListener);
    }
    (this.lastLoginTick = (-1));
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      let offers = this.client.getGrandExchangeOffers();
      for (let i = 0; (i < offers.length); (i++))
      {
        let slot = i;
        this.clientThread.invokeLater(() => this.updatePanel(slot, offers[slot]));
        this.updateConfig(i, offers[i]);
      }
    }
  }

  shutDown() {
    this.clientToolbar.removeNavigation(this.button);
    this.mouseManager.unregisterMouseListener(this.inputListener);
    this.keyManager.unregisterKeyListener(this.inputListener);
  }

  search(itemName) {
    SwingUtilities.invokeLater(() => {
      this.panel.showSearch();
      this.clientToolbar.openPanel(this.button);
      this.panel.getSearchPanel().priceLookup(itemName);
});
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), GrandExchangeConfig.CONFIG_GROUP))
    {
      if (__eq(event.getKey(), "quickLookup"))
      {
        if (this.config.quickLookup())
        {
          this.mouseManager.registerMouseListener(this.inputListener);
          this.keyManager.registerKeyListener(this.inputListener);
        }
        else
        {
          this.mouseManager.unregisterMouseListener(this.inputListener);
          this.keyManager.unregisterKeyListener(this.inputListener);
        }
      }
    }
  }

  onGrandExchangeOfferChanged(offerEvent) {
    let slot = offerEvent.getSlot();
    let offer = offerEvent.getOffer();
    if (((offer.getState() == GrandExchangeOfferState.EMPTY) && (this.client.getGameState() != GameState.LOGGED_IN)))
    {
      return;
    }
    GrandExchangePlugin.log.debug("GE offer updated: state: {}, slot: {}, item: {}, qty: {}, lastLoginTick: {}", offer.getState(), slot, offer.getItemId(), offer.getQuantitySold(), this.lastLoginTick);
    this.updatePanel(slot, offer);
    this.updateLimitTimer(offer);
    this.updateTradeHistory(slot, offer);
    this.updateConfig(slot, offer);
  }

  updateTradeHistory(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number') return this.updateTradeHistory$2(...__args);
    }
    if (__args.length === 1) {
      return this.updateTradeHistory$1(...__args);
    }
  }

  updateTradeHistory$2(slot, offer) {
    if ((this.client.getEnvironment() != 0))
    {
      return;
    }
    let state = offer.getState();
    if (((((state != GrandExchangeOfferState.CANCELLED_BUY) && (state != GrandExchangeOfferState.CANCELLED_SELL)) && (state != GrandExchangeOfferState.BUYING)) && (state != GrandExchangeOfferState.SELLING)))
    {
      return;
    }
    let savedOffer = this.getOffer(slot);
    if (((((savedOffer == null) || (savedOffer.getItemId() != offer.getItemId())) || (savedOffer.getPrice() != offer.getPrice())) || (savedOffer.getTotalQuantity() != offer.getTotalQuantity())))
    {
      return;
    }
    if (((savedOffer.getState() == offer.getState()) && (savedOffer.getQuantitySold() == offer.getQuantitySold())))
    {
      return;
    }
    if (((state == GrandExchangeOfferState.CANCELLED_BUY) || (state == GrandExchangeOfferState.CANCELLED_SELL)))
    {
      this.updateTradeHistory(offer);
      return;
    }
    let qty = (offer.getQuantitySold() - savedOffer.getQuantitySold());
    let dspent = (offer.getSpent() - savedOffer.getSpent());
    if (((qty <= 0) || (dspent <= 0)))
    {
      return;
    }
    this.updateTradeHistory(offer);
  }

  updateTradeHistory$1(offer) {
    let cancelled = ((offer.getState() == GrandExchangeOfferState.CANCELLED_BUY) || (offer.getState() == GrandExchangeOfferState.CANCELLED_SELL));
    let buy = ((offer.getState() == GrandExchangeOfferState.BUYING) || (offer.getState() == GrandExchangeOfferState.CANCELLED_BUY));
    if (((offer.getQuantitySold() > 0) && (cancelled || (offer.getQuantitySold() == offer.getTotalQuantity()))))
    {
      let t = new Trade();
      t.setBuy(buy);
      t.setItemId(offer.getItemId());
      t.setQuantity(offer.getQuantitySold());
      t.setPrice((Math.trunc(offer.getSpent() / offer.getQuantitySold())));
      t.setTime(Instant.now());
      GrandExchangePlugin.log.debug("Saving trade: {}", t);
      this.scheduledExecutorService.execute(() => this.saveTrade(t));
    }
  }

  updatePanel(slot, offer) {
    let offerItem = this.itemManager.getItemComposition(offer.getItemId());
    let shouldStack = (offerItem.isStackable() || (offer.getTotalQuantity() > 1));
    let itemImage = this.itemManager.getImage(offer.getItemId(), offer.getTotalQuantity(), shouldStack);
    SwingUtilities.invokeLater(() => this.panel.getOffersPanel().updateOffer(offerItem, itemImage, offer, slot));
  }

  updateConfig(slot, offer) {
    if ((offer.getState() == GrandExchangeOfferState.EMPTY))
    {
      this.deleteOffer(slot);
    }
    else
    {
      let savedOffer = new SavedOffer();
      savedOffer.setItemId(offer.getItemId());
      savedOffer.setQuantitySold(offer.getQuantitySold());
      savedOffer.setTotalQuantity(offer.getTotalQuantity());
      savedOffer.setPrice(offer.getPrice());
      savedOffer.setSpent(offer.getSpent());
      savedOffer.setState(offer.getState());
      this.setOffer(slot, savedOffer);
    }
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.GAMEMESSAGE))
    {
      return;
    }
    let message = Text.removeTags(event.getMessage());
    if (message.startsWith("Grand Exchange: Finished"))
    {
      this.notifier.notify(this.config.notifyOnOfferComplete(), message);
    }
    else
    if (message.startsWith("Grand Exchange:"))
    {
      this.notifier.notify(this.config.enableNotifications(), message);
    }
  }

  onGameStateChanged(gameStateChanged) {
    switch (gameStateChanged.getGameState()) {
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof LOGGING_IN === 'undefined' ? null : LOGGING_IN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
      case (typeof CONNECTION_LOST === 'undefined' ? null : CONNECTION_LOST):
    }
  }

  onMenuEntryAdded(event) {
    if (((this.client.getGameState() != GameState.LOGGED_IN) || (!this.hotKeyPressed)))
    {
      return;
    }
    let entries = this.client.getMenuEntries();
    let menuEntry = entries[(entries.length - 1)];
    let widgetId = menuEntry.getParam1();
    let groupId = WidgetUtil.componentToInterface(widgetId);
    switch (groupId) {
      case InterfaceID.BANKMAIN:
      case InterfaceID.INVENTORY:
      case InterfaceID.BANKSIDE:
      case InterfaceID.GE_OFFERS_SIDE:
      case InterfaceID.SHOPSIDE:
    }
  }

  onFocusChanged(focusChanged) {
    if ((!focusChanged.isFocused()))
    {
      setHotKeyPressed(false);
    }
  }

  onScriptPostFired(event) {
    if (((event.getScriptId() == ScriptID.GE_ITEM_SEARCH) && this.config.highlightSearchMatch()))
    {
      this.highlightSearchMatches();
    }
  }

  highlightSearchMatches() {
    if ((!this.wasFuzzySearch))
    {
      return;
    }
    let input = this.client.getVarcStrValue(VarClientID.MESLAYERINPUT).toLowerCase();
    let underlineTag = (("<u=" + ColorUtil.colorToHexCode(GrandExchangePlugin.FUZZY_HIGHLIGHT_COLOR)) + ">");
    let results = this.client.getWidget(InterfaceID.Chatbox.MES_LAYER_SCROLLCONTENTS);
    let children = results.getDynamicChildren();
    let resultCount = (Math.trunc(children.length / 3));
    for (let i = 0; (i < resultCount); (i++))
    {
      let itemNameWidget = children[((i * 3) + 1)];
      let itemName = itemNameWidget.getText();
      let itemNameLower = itemName.toLowerCase();
      let sharedPrefixLen = 0;
      let maxLen = Math.min(input.length, itemName.length);
      while (((sharedPrefixLen < maxLen) && (input.charCodeAt(sharedPrefixLen) == itemNameLower.charCodeAt(sharedPrefixLen))))
      {
        (sharedPrefixLen++);
      }
      if ((sharedPrefixLen > 0))
      {
        let newItemName = new StringBuilder(itemName);
        newItemName.insert(sharedPrefixLen, "</u>");
        newItemName.insert(0, underlineTag);
        itemNameWidget.setText(newItemName.toString());
      }
    }
  }

  onGrandExchangeSearched(event) {
    (this.wasFuzzySearch = false);
    let searchMode = this.config.geSearchMode();
    let input = this.client.getVarcStrValue(VarClientID.MESLAYERINPUT);
    if ((((searchMode == GrandExchangeSearchMode.DEFAULT) || __isEmpty(input)) || event.isConsumed()))
    {
      return;
    }
    event.consume();
    this.client.setGeSearchResultIndex(0);
    let resultCount = 0;
    if ((searchMode == GrandExchangeSearchMode.FUZZY_FALLBACK))
    {
      let ids = IntStream.range(0, this.client.getItemCount()).mapToObj(__mref(this.itemManager, "getItemComposition")).filter((item) => ((item.isGeTradeable() && (item.getNote() == (-1))) && item.getName().toLowerCase().contains(input))).limit((GrandExchangePlugin.MAX_RESULT_COUNT + 1)).sorted(Comparator.comparing(__mref(ItemComposition, "getName"))).map(__mref(ItemComposition, "getId")).collect(Collectors.toList());
      if ((ids.size() > GrandExchangePlugin.MAX_RESULT_COUNT))
      {
        this.client.setGeSearchResultCount((-1));
        this.client.setGeSearchResultIds(null);
      }
      else
      {
        (resultCount = ids.size());
        this.client.setGeSearchResultCount(resultCount);
        this.client.setGeSearchResultIds(Shorts.toArray(ids));
      }
    }
    if ((resultCount == 0))
    {
      let comparator = this.fuzzySearchScorer.comparator(input);
      let ids = IntStream.range(0, this.client.getItemCount()).mapToObj(__mref(this.itemManager, "getItemComposition")).filter((item) => (item.isGeTradeable() && (item.getNote() == (-1)))).filter((item) => (comparator.applyAsDouble(item) > 0)).sorted(Comparator.comparingDouble(comparator).reversed().thenComparing(__mref(ItemComposition, "getName"))).limit(GrandExchangePlugin.MAX_RESULT_COUNT).map(__mref(ItemComposition, "getId")).collect(Collectors.toList());
      this.client.setGeSearchResultCount(ids.size());
      this.client.setGeSearchResultIds(Shorts.toArray(ids));
      (this.wasFuzzySearch = true);
    }
  }

  onScriptCallbackEvent(event) {
    switch (event.getEventName()) {
      case "setGETitle":
      case "geBuyExamineText":
      case "geSellExamineText":
    }
  }

  setGeTitle() {
    if ((!this.config.showTotal()))
    {
      return;
    }
    let total = 0;
    let offers = this.client.getGrandExchangeOffers();
    for (const offer of offers)
    {
      if ((offer != null))
      {
        (total += (offer.getPrice() * offer.getTotalQuantity()));
      }
    }
    if ((total == 0))
    {
      return;
    }
    let titleBuilder = new StringBuilder(" (");
    if (this.config.showExact())
    {
      titleBuilder.append(QuantityFormatter.formatNumber(total));
    }
    else
    {
      titleBuilder.append(QuantityFormatter.quantityToStackSize(total));
    }
    titleBuilder.append(41);
    let objectStack = this.client.getObjectStack();
    let objectStackSize = this.client.getObjectStackSize();
    (objectStack[(objectStackSize - 1)] += titleBuilder.toString());
  }

  setLimitResetTime(itemId) {
    let lastDateTime = this.configManager.getRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, ((GrandExchangePlugin.BUY_LIMIT_KEY + ".") + itemId), (Instant).class);
    if (((lastDateTime == null) || lastDateTime.isBefore(Instant.now())))
    {
      this.configManager.setRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, ((GrandExchangePlugin.BUY_LIMIT_KEY + ".") + itemId), Instant.now().plus(GrandExchangePlugin.BUY_LIMIT_RESET));
    }
  }

  getLimitResetTime(itemId) {
    let lastDateTime = this.configManager.getRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, ((GrandExchangePlugin.BUY_LIMIT_KEY + ".") + itemId), (Instant).class);
    if ((lastDateTime == null))
    {
      return null;
    }
    if (lastDateTime.isBefore(Instant.now()))
    {
      this.configManager.unsetRSProfileConfiguration(GrandExchangeConfig.CONFIG_GROUP, ((GrandExchangePlugin.BUY_LIMIT_KEY + ".") + itemId));
      return null;
    }
    return lastDateTime;
  }

  updateLimitTimer(offer) {
    if (((offer.getState() == GrandExchangeOfferState.BOUGHT) || ((offer.getQuantitySold() > 0) && (offer.getState() == GrandExchangeOfferState.BUYING))))
    {
      this.setLimitResetTime(offer.getItemId());
    }
  }

  setExamineText(examine, fee, buy) {
    let itemId = this.client.getVarpValue(VarPlayerID.TRADINGPOST_SEARCH);
    let sb = new StringBuilder();
    if ((buy && this.config.enableGELimits()))
    {
      let itemStats = this.itemManager.getItemStats(itemId);
      if (((itemStats != null) && (itemStats.getGeLimit() > 0)))
      {
        sb.append(GrandExchangePlugin.BUY_LIMIT_GE_TEXT).append(QuantityFormatter.formatNumber(itemStats.getGeLimit()));
      }
    }
    if ((buy && this.config.enableGELimitReset()))
    {
      let resetTime = this.getLimitResetTime(itemId);
      if ((resetTime != null))
      {
        let remaining = Duration.between(Instant.now(), resetTime);
        sb.append(" (").append(DurationFormatUtils.formatDuration(remaining.toMillis(), "H:mm")).append(41);
      }
    }
    if ((this.config.showActivelyTradedPrice() && (!this.client.getWorldType().contains(net.runelite.api.WorldType.DEADMAN))))
    {
      let price = this.itemManager.getItemPriceWithSource(itemId, true);
      if ((price > 0))
      {
        if ((sb.length > 0))
        {
          sb.append(" / ");
        }
        sb.append("Actively traded price: ").append(QuantityFormatter.formatNumber(price));
      }
    }
    if ((sb.length == 0))
    {
      return null;
    }
    if ((!__isEmpty(fee)))
    {
      sb.append("<br>").append(fee);
    }
    return ((((!buy) ? GrandExchangePlugin.shortenExamine(examine) : examine) + "<br>") + sb);
  }

  static shortenExamine(examine) {
    GrandExchangePlugin.__clinit();
    let from = 0;
    let idx;
    while (true)
    {
      (idx = examine.indexOf(32, from));
      if ((idx == (-1)))
      {
        return examine;
      }
      if (((idx > GrandExchangePlugin.GE_MAX_EXAMINE_LEN) && (from > 0)))
      {
        break;
      }
      (from = (idx + 1));
    }
    return (examine.substring(0, (from - 1)) + "...");
  }

  openGeLink(name, itemId) {
    let url = (this.runeLiteConfig.useWikiItemPrices() ? ((("https://prices.runescape.wiki/" + (this.client.getWorldType().contains(net.runelite.api.WorldType.FRESH_START_WORLD) ? "fsw" : "osrs")) + "/item/") + itemId) : "https://services.runescape.com/m=itemdb_oldschool/");
    name.replace(" ", "+");
    "/viewitem?obj=";
    itemId;
    LinkBrowser.browse(url);
  }

}

export const SEARCH_GRAND_EXCHANGE = GrandExchangePlugin.SEARCH_GRAND_EXCHANGE;

