import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BankConfig } from './BankConfig.js';
import { ContainerPrices } from './ContainerPrices.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { KeyEvent } from '../../../../../../tools/runtime/java/awt/event/KeyEvent.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Client } from '../../../api/Client.js';
import { EnumID } from '../../../api/EnumID.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { MenuShouldLeftClick } from '../../../api/events/MenuShouldLeftClick.js';
import { ScriptCallbackEvent } from '../../../api/events/ScriptCallbackEvent.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { ScriptPreFired } from '../../../api/events/ScriptPreFired.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetClosed } from '../../../api/events/WidgetClosed.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Keybind } from '../../config/Keybind.js';
import { ItemManager } from '../../game/ItemManager.js';
import { KeyListener } from '../../input/KeyListener.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { BankSearch } from './BankSearch.js';

export class BankPlugin extends Plugin {
  static __f_DEPOSIT_WORN_done = false;
  static get DEPOSIT_WORN() {
    if (!BankPlugin.__f_DEPOSIT_WORN_done) { BankPlugin.__f_DEPOSIT_WORN_done = true; BankPlugin.__f_DEPOSIT_WORN = "Deposit worn items"; }
    return BankPlugin.__f_DEPOSIT_WORN;
  }
  static set DEPOSIT_WORN(v) { BankPlugin.__f_DEPOSIT_WORN = v; BankPlugin.__f_DEPOSIT_WORN_done = true; }
  static __f_DEPOSIT_INVENTORY_done = false;
  static get DEPOSIT_INVENTORY() {
    if (!BankPlugin.__f_DEPOSIT_INVENTORY_done) { BankPlugin.__f_DEPOSIT_INVENTORY_done = true; BankPlugin.__f_DEPOSIT_INVENTORY = "Deposit inventory"; }
    return BankPlugin.__f_DEPOSIT_INVENTORY;
  }
  static set DEPOSIT_INVENTORY(v) { BankPlugin.__f_DEPOSIT_INVENTORY = v; BankPlugin.__f_DEPOSIT_INVENTORY_done = true; }
  static __f_EMPTY_CONTAINERS_done = false;
  static get EMPTY_CONTAINERS() {
    if (!BankPlugin.__f_EMPTY_CONTAINERS_done) { BankPlugin.__f_EMPTY_CONTAINERS_done = true; BankPlugin.__f_EMPTY_CONTAINERS = "Empty containers"; }
    return BankPlugin.__f_EMPTY_CONTAINERS;
  }
  static set EMPTY_CONTAINERS(v) { BankPlugin.__f_EMPTY_CONTAINERS = v; BankPlugin.__f_EMPTY_CONTAINERS_done = true; }
  static __f_TOGGLE_PLACEHOLDERS_done = false;
  static get TOGGLE_PLACEHOLDERS() {
    if (!BankPlugin.__f_TOGGLE_PLACEHOLDERS_done) { BankPlugin.__f_TOGGLE_PLACEHOLDERS_done = true; BankPlugin.__f_TOGGLE_PLACEHOLDERS = "Always set placeholders"; }
    return BankPlugin.__f_TOGGLE_PLACEHOLDERS;
  }
  static set TOGGLE_PLACEHOLDERS(v) { BankPlugin.__f_TOGGLE_PLACEHOLDERS = v; BankPlugin.__f_TOGGLE_PLACEHOLDERS_done = true; }
  static __f_SEED_VAULT_TITLE_done = false;
  static get SEED_VAULT_TITLE() {
    if (!BankPlugin.__f_SEED_VAULT_TITLE_done) { BankPlugin.__f_SEED_VAULT_TITLE_done = true; BankPlugin.__f_SEED_VAULT_TITLE = "Seed Vault"; }
    return BankPlugin.__f_SEED_VAULT_TITLE;
  }
  static set SEED_VAULT_TITLE(v) { BankPlugin.__f_SEED_VAULT_TITLE = v; BankPlugin.__f_SEED_VAULT_TITLE_done = true; }
  static __f_POTION_STORE_TAB_done = false;
  static get POTION_STORE_TAB() {
    if (!BankPlugin.__f_POTION_STORE_TAB_done) { BankPlugin.__f_POTION_STORE_TAB_done = true; BankPlugin.__f_POTION_STORE_TAB = 15; }
    return BankPlugin.__f_POTION_STORE_TAB;
  }
  static set POTION_STORE_TAB(v) { BankPlugin.__f_POTION_STORE_TAB = v; BankPlugin.__f_POTION_STORE_TAB_done = true; }
  static __f_NUMBER_REGEX_done = false;
  static get NUMBER_REGEX() {
    if (!BankPlugin.__f_NUMBER_REGEX_done) { BankPlugin.__f_NUMBER_REGEX_done = true; BankPlugin.__f_NUMBER_REGEX = "[0-9]+(\\.[0-9]+)?[kmb]?"; }
    return BankPlugin.__f_NUMBER_REGEX;
  }
  static set NUMBER_REGEX(v) { BankPlugin.__f_NUMBER_REGEX = v; BankPlugin.__f_NUMBER_REGEX_done = true; }
  static __f_VALUE_SEARCH_PATTERN_done = false;
  static get VALUE_SEARCH_PATTERN() {
    if (!BankPlugin.__f_VALUE_SEARCH_PATTERN_done) { BankPlugin.__f_VALUE_SEARCH_PATTERN_done = true; BankPlugin.__f_VALUE_SEARCH_PATTERN = Pattern.compile(((((((("^(?<mode>qty|ge|ha|alch)? *(?<individual>i|iv|individual|per)? *(((?<op>[<>=]|>=|<=) *(?<num>" + BankPlugin.NUMBER_REGEX) + "))|") + "((?<num1>") + BankPlugin.NUMBER_REGEX) + ") *- *(?<num2>") + BankPlugin.NUMBER_REGEX) + ")))$"), Pattern.CASE_INSENSITIVE); }
    return BankPlugin.__f_VALUE_SEARCH_PATTERN;
  }
  static set VALUE_SEARCH_PATTERN(v) { BankPlugin.__f_VALUE_SEARCH_PATTERN = v; BankPlugin.__f_VALUE_SEARCH_PATTERN_done = true; }
  client;
  clientThread;
  itemManager;
  config;
  bankSearch;
  keyManager;
  forceRightClickFlag;
  bankOpen;
  itemQuantities;
  searchString;
  prices;
  searchHotkeyListener = new (class extends KeyListener { keyTyped(e) {
  
}
keyPressed(e) {
    let keybind = this.config.searchKeybind();
    if (keybind.matches(e))
    {
      if (this.bankOpen)
      {
        BankPlugin.log.debug("Search hotkey pressed");
        this.bankSearch.initSearch();
        e.consume();
      }
      let groupStorageSearchButton = this.client.getWidget(InterfaceID.SharedBank.SEARCH);
      if ((groupStorageSearchButton != null))
      {
        BankPlugin.log.debug("Search hotkey pressed");
        this.clientThread.invoke(() => {
          let searchButton = this.client.getWidget(InterfaceID.SharedBank.SEARCH);
          if (((searchButton == null) || searchButton.isHidden()))
          {
            return;
          }
          let searchToggleArgs = searchButton.getOnOpListener();
          if ((searchToggleArgs == null))
          {
            return;
          }
          this.client.createScriptEventBuilder(searchToggleArgs).setOp(1).build().run();
  });
        e.consume();
      }
      let seedVaultSearchButton = this.client.getWidget(InterfaceID.SeedVault.SEARCH);
      if ((seedVaultSearchButton != null))
      {
        BankPlugin.log.debug("Search hotkey pressed");
        this.clientThread.invoke(() => {
          let searchButton = this.client.getWidget(InterfaceID.SeedVault.SEARCH);
          if (((searchButton == null) || searchButton.isHidden()))
          {
            return;
          }
          this.client.runScript(searchButton.getOnOpListener());
  });
        e.consume();
      }
    }
}
keyReleased(e) {
  
}
 })();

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
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    config: { type: "BankConfig", anns: ["Inject"] },
    bankSearch: { type: "BankSearch", anns: ["Inject"], ctor: () => BankSearch },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BankPlugin.__clinitDone) return;
    BankPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((BankConfig).class);
  }

  startUp() {
    (this.bankOpen = false);
    this.keyManager.registerKeyListener(this.searchHotkeyListener);
  }

  shutDown() {
    this.keyManager.unregisterKeyListener(this.searchHotkeyListener);
    this.clientThread.invokeLater(() => this.bankSearch.reset(false));
    (this.forceRightClickFlag = false);
    (this.bankOpen = false);
    (this.itemQuantities = null);
    (this.searchString = null);
  }

  onMenuShouldLeftClick(event) {
    if ((!this.forceRightClickFlag))
    {
      return;
    }
    (this.forceRightClickFlag = false);
    let menuEntries = this.client.getMenuEntries();
    for (const entry of menuEntries)
    {
      if (((((__eq(entry.getOption(), BankPlugin.DEPOSIT_WORN) && this.config.rightClickBankEquip()) || (__eq(entry.getOption(), BankPlugin.DEPOSIT_INVENTORY) && this.config.rightClickBankInventory())) || (__eq(entry.getOption(), BankPlugin.EMPTY_CONTAINERS) && this.config.rightClickBankLoot())) || (entry.getTarget().contains(BankPlugin.TOGGLE_PLACEHOLDERS) && this.config.rightClickPlaceholders())))
      {
        event.setForceRightClick(true);
        return;
      }
    }
  }

  onMenuEntryAdded(event) {
    if (((((__eq(event.getOption(), BankPlugin.DEPOSIT_WORN) && this.config.rightClickBankEquip()) || (__eq(event.getOption(), BankPlugin.DEPOSIT_INVENTORY) && this.config.rightClickBankInventory())) || (__eq(event.getOption(), BankPlugin.EMPTY_CONTAINERS) && this.config.rightClickBankLoot())) || (event.getTarget().contains(BankPlugin.TOGGLE_PLACEHOLDERS) && this.config.rightClickPlaceholders())))
    {
      (this.forceRightClickFlag = true);
    }
  }

  onScriptCallbackEvent(event) {
    let intStack = this.client.getIntStack();
    let objectStack = this.client.getObjectStack();
    let intStackSize = this.client.getIntStackSize();
    let objectStackSize = this.client.getObjectStackSize();
    switch (event.getEventName()) {
      case "bankSearchFilter":
      case "bankpinButtonSetup":
    }
  }

  onWidgetLoaded(event) {
    if ((event.getGroupId() == InterfaceID.BANKMAIN))
    {
      (this.bankOpen = true);
    }
    if (((event.getGroupId() == InterfaceID.SEED_VAULT) && this.config.seedVaultValue()))
    {
      this.clientThread.invokeLater(__mref(this, "updateSeedVaultTotal"));
    }
  }

  onWidgetClosed(event) {
    if ((event.getGroupId() == InterfaceID.BANKMAIN))
    {
      (this.bankOpen = false);
    }
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.BANKMAIN_FINISHBUILDING))
    {
      if ((this.client.getVarbitValue(VarbitID.BANK_CURRENTTAB) != BankPlugin.POTION_STORE_TAB))
      {
        (this.prices = this.getWidgetContainerPrices(InterfaceID.Bankmain.ITEMS, InventoryID.BANK));
      }
    }
    else
    if ((event.getScriptId() == ScriptID.POPUP_OVERLAY_YESNO_INIT))
    {
      let text = event.getScriptEvent().getArguments()[1];
      if ((text.startsWith("Want more bank space?") && this.config.blockJagexAccountAd()))
      {
        let wn = this.client.getComponentTable().get_(InterfaceID.Bankmain.POPUP);
        this.clientThread.invokeAtTickEnd(() => this.client.closeInterface(wn, true));
      }
    }
  }

  onScriptPostFired(event) {
    let scriptId = event.getScriptId();
    if (((scriptId == ScriptID.POTIONSTORE_BUILD) || (scriptId == ScriptID.POTIONSTORE_DOSE_CHANGE)))
    {
      (this.prices = this.getPotionStoragePrice());
      let bankTitle = this.client.getWidget(InterfaceID.Bankmain.TITLE);
      bankTitle.setText(("Potion store " + this.createValueText(this.prices.getGePrice(), this.prices.getHighAlchPrice())));
    }
    else
    if ((scriptId == ScriptID.BANKMAIN_FINISHBUILDING))
    {
      if ((this.prices != null))
      {
        let bankTitle = this.client.getWidget(InterfaceID.Bankmain.TITLE);
        bankTitle.setText((bankTitle.getText() + this.createValueText(this.prices.getGePrice(), this.prices.getHighAlchPrice())));
      }
    }
    else
    if ((scriptId == ScriptID.BANKMAIN_SEARCH_REFRESH))
    {
      let inputText = this.client.getVarcStrValue(VarClientID.MESLAYERINPUT);
      if (((this.searchString != inputText) && ((this.client.getGameCycle() % 40) != 0)))
      {
        this.clientThread.invokeLater(__mref(this.bankSearch, "layoutBank"));
        (this.searchString = inputText);
      }
    }
    else
    if ((scriptId == ScriptID.GROUP_IRONMAN_STORAGE_BUILD))
    {
      let price = this.getWidgetContainerPrices(InterfaceID.SharedBank.ITEMS, InventoryID.INV_GROUP_TEMP);
      if ((price == null))
      {
        return;
      }
      let bankTitle = this.client.getWidget(InterfaceID.SharedBank.FRAME).getChild(1);
      bankTitle.setText((bankTitle.getText() + this.createValueText(price.getGePrice(), price.getHighAlchPrice())));
    }
  }

  onItemContainerChanged(event) {
    let containerId = event.getContainerId();
    if ((containerId == InventoryID.BANK))
    {
      (this.itemQuantities = null);
    }
    else
    if (((containerId == InventoryID.SEED_VAULT) && this.config.seedVaultValue()))
    {
      this.updateSeedVaultTotal();
    }
  }

  createValueText(gePrice, haPrice) {
    let stringBuilder = new StringBuilder();
    if ((this.config.showGE() && (gePrice != 0)))
    {
      stringBuilder.append(" (");
      if (this.config.showHA())
      {
        stringBuilder.append("GE: ");
      }
      if (this.config.showExact())
      {
        stringBuilder.append(QuantityFormatter.formatNumber(gePrice));
      }
      else
      {
        stringBuilder.append(QuantityFormatter.quantityToStackSize(gePrice));
      }
      stringBuilder.append(41);
    }
    if ((this.config.showHA() && (haPrice != 0)))
    {
      stringBuilder.append(" (");
      if (this.config.showGE())
      {
        stringBuilder.append("HA: ");
      }
      if (this.config.showExact())
      {
        stringBuilder.append(QuantityFormatter.formatNumber(haPrice));
      }
      else
      {
        stringBuilder.append(QuantityFormatter.quantityToStackSize(haPrice));
      }
      stringBuilder.append(41);
    }
    return stringBuilder.toString();
  }

  updateSeedVaultTotal() {
    let titleContainer = this.client.getWidget(InterfaceID.SeedVault.FRAME);
    if ((titleContainer == null))
    {
      return;
    }
    let title = titleContainer.getChild(1);
    if ((title == null))
    {
      return;
    }
    let prices = this.calculate(this.getSeedVaultItems());
    if ((prices == null))
    {
      return;
    }
    let titleText = this.createValueText(prices.getGePrice(), prices.getHighAlchPrice());
    title.setText((BankPlugin.SEED_VAULT_TITLE + titleText));
  }

  getSeedVaultItems() {
    let itemContainer = this.client.getItemContainer(InventoryID.SEED_VAULT);
    if ((itemContainer == null))
    {
      return null;
    }
    return itemContainer.getItems();
  }

  valueSearch(itemId, str) {
    let matcher = BankPlugin.VALUE_SEARCH_PATTERN.matcher(str);
    if ((!matcher.matches()))
    {
      return false;
    }
    if ((this.itemQuantities == null))
    {
      (this.itemQuantities = this.getBankItemSet());
    }
    let itemComposition = this.itemManager.getItemComposition(itemId);
    let qty = ((matcher.group("individual") != null) ? 1 : this.itemQuantities.count(itemId));
    let gePrice = (this.itemManager.getItemPrice(itemId) * qty);
    let haPrice = (itemComposition.getHaPrice() * qty);
    let isPlaceholder = (itemComposition.getPlaceholderTemplateId() != (-1));
    let value_ = Math.max(gePrice, haPrice);
    let mode = matcher.group("mode");
    if ((mode != null))
    {
      switch (mode.toLowerCase()) {
        case "qty":
        case "ge":
        case "ha":
        case "alch":
      }
    }
    let op = matcher.group("op");
    if ((op != null))
    {
      let compare;
      try {
        (compare = QuantityFormatter.parseQuantity(matcher.group("num")));
      }
      catch (e)
      {
        return false;
      }
      switch (op) {
        case ">":
        case "<":
        case "=":
        case ">=":
        case "<=":
      }
    }
    let num1 = matcher.group("num1");
    let num2 = matcher.group("num2");
    if (((num1 != null) && (num2 != null)))
    {
      let compare1;
      let compare2;
      try {
        (compare1 = QuantityFormatter.parseQuantity(num1));
        (compare2 = QuantityFormatter.parseQuantity(num2));
      }
      catch (e)
      {
        return false;
      }
      return ((compare1 <= value_) && (compare2 >= value_));
    }
    return false;
  }

  getBankItemSet() {
    let itemContainer = this.client.getItemContainer(InventoryID.BANK);
    if ((itemContainer == null))
    {
      return HashMultiset.create();
    }
    let set_ = HashMultiset.create();
    for (const item of itemContainer.getItems())
    {
      if ((item.getId() != ItemID.BANK_FILLER))
      {
        set_.add(item.getId(), item.getQuantity());
      }
    }
    return set_;
  }

  calculate(items) {
    if ((items == null))
    {
      return null;
    }
    let ge = 0;
    let alch = 0;
    for (const item of items)
    {
      let qty = item.getQuantity();
      let id = item.getId();
      if (((id <= 0) || (qty == 0)))
      {
        continue;
      }
      (alch += (this.getHaPrice(id) * qty));
      (ge += (this.itemManager.getItemPrice(id) * qty));
    }
    return new ContainerPrices(ge, alch);
  }

  getHaPrice(itemId) {
    switch (itemId) {
      case ItemID.COINS:
      case ItemID.PLATINUM:
      default:
    }
  }

  getWidgetContainerPrices(componentId, inventoryID) {
    let widget = this.client.getWidget(componentId);
    let itemContainer = this.client.getItemContainer(inventoryID);
    let children = widget.getChildren();
    let prices = null;
    if (((itemContainer != null) && (children != null)))
    {
      let geTotal = 0;
      let haTotal = 0;
      BankPlugin.log.debug("Computing bank price of {} items", itemContainer.size());
      for (let i = 0; (i < itemContainer.size()); (i++))
      {
        let child = children[i];
        if ((((child != null) && (!child.isSelfHidden())) && (child.getItemId() > (-1))))
        {
          let alchPrice = this.getHaPrice(child.getItemId());
          (geTotal += (this.itemManager.getItemPrice(child.getItemId()) * child.getItemQuantity()));
          (haTotal += (alchPrice * child.getItemQuantity()));
        }
      }
      (prices = new ContainerPrices(geTotal, haTotal));
    }
    return prices;
  }

  getPotionStoragePrice() {
    let potionMap = new HashMap();
    let potionStorePotions = this.client.getEnum(EnumID.POTIONSTORE_POTIONS);
    for (const potionEnumId of potionStorePotions.getIntVals())
    {
      let potionEnum = this.client.getEnum(potionEnumId);
      for (let doses = 1; (doses <= 4); (doses++))
      {
        let itemId = potionEnum.getIntValue(doses);
        if ((itemId > (-1)))
        {
          potionMap.put(itemId, potionEnum);
        }
      }
    }
    (potionStorePotions = this.client.getEnum(EnumID.POTIONSTORE_UNFINISHED_POTIONS));
    for (const potionEnumId of potionStorePotions.getIntVals())
    {
      let potionEnum = this.client.getEnum(potionEnumId);
      let itemId = potionEnum.getIntValue(1);
      potionMap.put(itemId, potionEnum);
    }
    let w = this.client.getWidget(InterfaceID.Bankmain.POTIONSTORE_ITEMS);
    let children = w.getDynamicChildren();
    let geTotal = 0;
    let haTotal = 0;
    for (let i = 0; ((i + 4) < children.length); (i += 5))
    {
      let wItem = children[(i + 1)];
      let wDoses = children[(i + 3)];
      if (((wItem.getItemId() == (-1)) || Strings.isNullOrEmpty(wDoses.getText())))
      {
        continue;
      }
      let itemId = wItem.getItemId();
      let doses = Integer.parseInt(wDoses.getText().split(": ")[1].replace(",", ""));
      let potionEnum = potionMap.get_(itemId);
      if ((potionEnum == null))
      {
        continue;
      }
      let withdrawDoses;
      for ((withdrawDoses = 1); (withdrawDoses < 4); (withdrawDoses++))
      {
        if ((potionEnum.getIntValue(withdrawDoses) == itemId))
        {
          break;
        }
      }
      let qty = (Math.trunc(doses / withdrawDoses));
      BankPlugin.log.debug("Potion store has {} of {} (doses={}, withdrawDoses={})", qty, itemId, doses, withdrawDoses);
      (geTotal += (this.itemManager.getItemPrice(itemId) * qty));
      (haTotal += (this.getHaPrice(itemId) * qty));
    }
    return new ContainerPrices(geTotal, haTotal);
  }

}

