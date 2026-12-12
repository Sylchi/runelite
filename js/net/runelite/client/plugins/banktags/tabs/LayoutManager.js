import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { AutoLayout } from './AutoLayout.js';
import { Layout } from './Layout.js';
import { TabInterface } from './TabInterface.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { EnumComposition } from '../../../../api/EnumComposition.js';
import { EnumID } from '../../../../api/EnumID.js';
import { EquipmentInventorySlot } from '../../../../api/EquipmentInventorySlot.js';
import { Item } from '../../../../api/Item.js';
import { ItemComposition } from '../../../../api/ItemComposition.js';
import { ItemContainer } from '../../../../api/ItemContainer.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { MenuEntry } from '../../../../api/MenuEntry.js';
import { ParamID } from '../../../../api/ParamID.js';
import { ScriptEvent } from '../../../../api/ScriptEvent.js';
import { ScriptID } from '../../../../api/ScriptID.js';
import { MenuEntryAdded } from '../../../../api/events/MenuEntryAdded.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { ScriptPreFired } from '../../../../api/events/ScriptPreFired.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarClientID } from '../../../../api/gameval/VarClientID.js';
import { VarPlayerID } from '../../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ItemQuantityMode } from '../../../../api/widgets/ItemQuantityMode.js';
import { JavaScriptCallback } from '../../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { ChatMessageManager } from '../../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../../chat/QueuedMessage.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { EventBus } from '../../../eventbus/EventBus.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { ItemVariationMapping } from '../../../game/ItemVariationMapping.js';
import { ChatboxPanelManager } from '../../../game/chatbox/ChatboxPanelManager.js';
import { Plugin } from '../../Plugin.js';
import { BankSearch } from '../../bank/BankSearch.js';
import { BankTag } from '../BankTag.js';
import { BankTagsPlugin } from '../BankTagsPlugin.js';
import { BANK_ITEMS_PER_ROW } from '../BankTagsPlugin.js';
import { BANK_ITEM_HEIGHT } from '../BankTagsPlugin.js';
import { BANK_ITEM_START_X } from '../BankTagsPlugin.js';
import { BANK_ITEM_WIDTH } from '../BankTagsPlugin.js';
import { BANK_ITEM_X_PADDING } from '../BankTagsPlugin.js';
import { BANK_ITEM_Y_PADDING } from '../BankTagsPlugin.js';
import { CONFIG_GROUP } from '../BankTagsPlugin.js';
import { TAG_LAYOUT_PREFIX } from '../BankTagsPlugin.js';
import { BankTagsService } from '../BankTagsService.js';
import { DUPLICATE_ITEM } from './TabInterface.js';
import { REMOVE_LAYOUT } from './TabInterface.js';
import { Text } from '../../../util/Text.js';
import { IllegalArgumentException } from '../../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { Potion } from './PotionStorage.js';
import { PotionStorage } from './PotionStorage.js';

export class LayoutManager {
  client;
  itemManager;
  plugin;
  chatboxPanelManager;
  bankSearch;
  chatMessageManager;
  potionStorage;
  eventBus;
  configManager;
  autoLayouts = new ArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    9: [{ type: "Client" }, { type: "ItemManager", ctor: () => ItemManager }, { type: "BankTagsPlugin", ctor: () => BankTagsPlugin }, { type: "ChatboxPanelManager", ctor: () => ChatboxPanelManager }, { type: "BankSearch", ctor: () => BankSearch }, { type: "ChatMessageManager", ctor: () => ChatMessageManager }, { type: "PotionStorage", ctor: () => PotionStorage }, { type: "EventBus", ctor: () => EventBus }, { type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(client, itemManager, plugin, chatboxPanelManager, bankSearch, chatMessageManager, potionStorage, eventBus, configManager) {
    (this.client = client);
    (this.itemManager = itemManager);
    (this.plugin = plugin);
    (this.chatboxPanelManager = chatboxPanelManager);
    (this.bankSearch = bankSearch);
    (this.chatMessageManager = chatMessageManager);
    (this.potionStorage = potionStorage);
    (this.eventBus = eventBus);
    (this.configManager = configManager);
    this.registerAutoLayout(plugin, "Default", new DefaultLayout());
  }

  static __clinitDone = false;
  static __clinit() {
    if (LayoutManager.__clinitDone) return;
    LayoutManager.__clinitDone = true;
  }

  register() {
    this.eventBus.register(this);
    this.eventBus.register(this.potionStorage);
  }

  unregister() {
    this.eventBus.unregister(this);
    this.eventBus.unregister(this.potionStorage);
  }

  loadLayout(tag) {
    let layoutStr = this.configManager.getConfiguration(CONFIG_GROUP, (TAG_LAYOUT_PREFIX + Text.standardize(tag)));
    if ((layoutStr != null))
    {
      let layoutList = Text.fromCSV(layoutStr);
      let layout = new Int32Array(layoutList.size());
      for (let i = 0; (i < layoutList.size()); (i++))
      {
        (layout[i] = Integer.parseInt(layoutList.get_(i)));
      }
      return new Layout(tag, layout);
    }
    return null;
  }

  saveLayout(layout) {
    let tag = layout.getTag();
    let l = layout.getLayout();
    let sb = new StringBuilder((l.length * 5));
    for (let i = 0; (i < l.length); (i++))
    {
      if ((i > 0))
      {
        sb.append(44);
      }
      sb.append(l[i]);
    }
    this.configManager.setConfiguration(CONFIG_GROUP, (TAG_LAYOUT_PREFIX + Text.standardize(tag)), sb.toString());
  }

  removeLayout(tag) {
    this.configManager.unsetConfiguration(CONFIG_GROUP, (TAG_LAYOUT_PREFIX + Text.standardize(tag)));
  }

  layout(l) {
    let bank = this.client.getItemContainer(InventoryID.BANK);
    let itemContainer = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    let bankItems = new LinkedHashSet();
    for (let i = 0; (i < bank.size()); (i++))
    {
      let c = itemContainer.getChild(i);
      if ((((!c.isSelfHidden()) && (c.getItemId() > (-1))) && (c.getItemId() != ItemID.BLANKOBJECT)))
      {
        bankItems.add(c.getItemId());
        if (LayoutManager.log.isDebugEnabled())
        {
          let def = this.itemManager.getItemComposition(c.getItemId());
          LayoutManager.log.debug("Bank contains {}{}", def.getName(), (((def.getPlaceholderId() > (-1)) && (def.getPlaceholderTemplateId() > (-1))) ? " (placeholder)" : ""));
        }
        c.setHidden(true);
      }
    }
    let layout = l.getLayout();
    let matchers = [__mref(this, "matchExact"), __mref(this, "matchPlaceholder"), __mref(this, "matchesVariant"), __mref(this.potionStorage, "matches")];
    let layoutToBank = new HashMap();
    for (const matcher of matchers)
    {
      for (const itemId of layout)
      {
        if (((itemId == (-1)) || layoutToBank.containsKey(itemId)))
        {
          continue;
        }
        let matchedId = matcher.match(bankItems, itemId);
        if ((matchedId != (-1)))
        {
          layoutToBank.put(itemId, matchedId);
          bankItems.remove(matchedId);
          let matchedItemDef = this.client.getItemDefinition(matchedId);
          let removedPlaceholder = bankItems.remove(matchedItemDef.getPlaceholderId());
          if (LayoutManager.log.isDebugEnabled())
          {
            let from = this.itemManager.getItemComposition(itemId);
            let to = matchedItemDef;
            LayoutManager.log.debug("Matched {}{} -> {}{} removed placeholder: {}", from.getName(), (((from.getPlaceholderId() > (-1)) && (from.getPlaceholderTemplateId() > (-1))) ? " (placeholder)" : ""), to.getName(), (((to.getPlaceholderId() > (-1)) && (to.getPlaceholderTemplateId() > (-1))) ? " (placeholder)" : ""), removedPlaceholder);
          }
        }
      }
    }
    for (let pos = 0; (pos < layout.length); (pos++))
    {
      let itemId = layout[pos];
      if ((itemId == (-1)))
      {
        continue;
      }
      let bankItemId = layoutToBank.get_(itemId);
      if ((bankItemId == null))
      {
        if (LayoutManager.log.isDebugEnabled())
        {
          let def = this.itemManager.getItemComposition(itemId);
          LayoutManager.log.debug("Layout contains {}{} with no matching item", def.getName(), (((def.getPlaceholderTemplateId() > (-1)) && (def.getPlaceholderId() > (-1))) ? " (placeholder)" : ""));
        }
        (bankItemId = itemId);
      }
      let c = itemContainer.getChild(pos);
      this.drawItem(l, c, bank, bankItemId, pos);
    }
    let insertionSlot = (((this.plugin.getOptions() & BankTagsService.OPTION_ITEMS_NOT_IN_LAYOUT_AT_BOTTOM) != 0) ? l.lastItemIndex() : (-1));
    let modified = false;
    for (const itemId of bankItems)
    {
      do
      {
        (insertionSlot++);
      }
      while ((l.getItemAtPos(insertionSlot) > (-1)));
      let c = itemContainer.getChild(insertionSlot);
      if (((c == null) || (c.getOriginalHeight() != BANK_ITEM_HEIGHT)))
      {
        break;
      }
      this.drawItem(l, c, bank, itemId, insertionSlot);
      if (LayoutManager.log.isDebugEnabled())
      {
        let def = this.itemManager.getItemComposition(itemId);
        LayoutManager.log.debug("Bank contains {}{} but is not in the layout", def.getName(), (((def.getPlaceholderTemplateId() > (-1)) && (def.getPlaceholderId() > (-1))) ? " (placeholder)" : ""));
      }
      let layoutItemId = this.itemManager.canonicalize(itemId);
      l.addItemAfter(layoutItemId, insertionSlot);
      (modified = true);
    }
    (insertionSlot = (-1));
    while (true)
    {
      do
      {
        (insertionSlot++);
      }
      while ((l.getItemAtPos(insertionSlot) > (-1)));
      let c = itemContainer.getChild(insertionSlot);
      if (((c == null) || (c.getOriginalHeight() != BANK_ITEM_HEIGHT)))
      {
        break;
      }
      this.drawItem(l, c, bank, (-1), insertionSlot);
    }
    if (modified)
    {
      this.saveLayout(l);
    }
  }

  drawItem(l, c, bank, item, idx) {
    if (((item > (-1)) && (item != ItemID.BANK_FILLER)))
    {
      let def = this.client.getItemDefinition(item);
      let bankCount = bank.count(item);
      let qty = ((bankCount > 0) ? bankCount : this.potionStorage.count(item));
      let isPotStorage = ((bankCount <= 0) && (qty > 0));
      c.setItemId(item);
      c.setItemQuantity(qty);
      c.setItemQuantityMode(ItemQuantityMode.STACKABLE);
      c.setName((("<col=ff9040>" + def.getName()) + "</col>"));
      c.clearActions();
      if (((def.getPlaceholderTemplateId() >= 0) && (def.getPlaceholderId() >= 0)))
      {
        c.setItemQuantity(qty);
        c.setOpacity(120);
        c.setAction((8 - 1), "Release");
        c.setAction((10 - 1), "Examine");
      }
      else
      if ((qty == 0))
      {
        c.setOpacity(120);
        c.setItemQuantity(Integer.MAX_VALUE);
        c.setItemQuantityMode(ItemQuantityMode.NEVER);
        if (((this.plugin.getOptions() & BankTagsService.OPTION_ALLOW_MODIFICATIONS) != 0))
        {
          c.setAction((7 - 1), DUPLICATE_ITEM);
          c.setAction((8 - 1), REMOVE_LAYOUT);
        }
      }
      else
      {
        let quantityType = this.client.getVarbitValue(VarbitID.BANK_QUANTITY_TYPE);
        let requestQty = this.client.getVarbitValue(VarbitID.BANK_REQUESTEDQUANTITY);
        let suffix;
        switch (quantityType) {
          default:
          case 1:
          case 2:
          case 3:
          case 4:
        }
        c.setAction(0, ("Withdraw-" + suffix));
        if ((quantityType != 0))
        {
          c.setAction(1, "Withdraw-1");
        }
        c.setAction(2, "Withdraw-5");
        c.setAction(3, "Withdraw-10");
        if ((requestQty > 0))
        {
          c.setAction(4, ("Withdraw-" + requestQty));
        }
        c.setAction(5, "Withdraw-X");
        c.setAction(6, "Withdraw-All");
        c.setAction(7, "Withdraw-All-but-1");
        if ((((!isPotStorage) && (this.client.getVarbitValue(VarbitID.BANK_BANKOPS_TOGGLE_ON) == 1)) && (def.getIntValue(ParamID.BANK_AUTOCHARGE) != (-1))))
        {
          c.setAction(8, "Configure-Charges");
        }
        if (((!isPotStorage) && (this.client.getVarbitValue(VarbitID.BANK_LEAVEPLACEHOLDERS) == 0)))
        {
          c.setAction(9, "Placeholder");
        }
        if ((!isPotStorage))
        {
          c.setAction(10, "Examine");
        }
        if (isPotStorage)
        {
          let potion = this.potionStorage.findPotion(item);
          if ((potion != null))
          {
            let potionEnum = potion.potionEnum;
            let potionItemId1 = potionEnum.getIntValue(1);
            let potionItemId2 = potionEnum.getIntValue(2);
            let potionItemId3 = potionEnum.getIntValue(3);
            let potionItemId4 = potionEnum.getIntValue(4);
            c.setAction(10, "Doses");
            if ((potionItemId1 > (-1)))
            {
              c.setSubOp(10, 6, "1 Dose");
            }
            if ((potionItemId2 > (-1)))
            {
              c.setSubOp(10, 7, "2 Dose");
            }
            if ((potionItemId3 > (-1)))
            {
              c.setSubOp(10, 8, "3 Dose");
            }
            if ((potionItemId4 > (-1)))
            {
              c.setSubOp(10, 9, "4 Dose");
            }
          }
        }
        c.setOpacity(0);
      }
      c.setOnDragListener(ScriptID.BANKMAIN_DRAGSCROLL, ScriptEvent.WIDGET_ID, ScriptEvent.WIDGET_INDEX, ScriptEvent.MOUSE_X, ScriptEvent.MOUSE_Y, InterfaceID.Bankmain.SCROLLBAR, 0);
      c.setOnDragCompleteListener((ev) => this.dragCompleteHandler(l, ev));
    }
    else
    {
      c.setOriginalWidth((BANK_ITEM_WIDTH + BANK_ITEM_X_PADDING));
      c.setOriginalHeight((BANK_ITEM_HEIGHT + BANK_ITEM_Y_PADDING));
      c.clearActions();
      c.setItemId((-1));
      c.setItemQuantity(0);
      c.setOnDragListener(null);
      c.setOnDragCompleteListener((ev) => this.client.setDraggedOnWidget(null));
    }
    let posX = (((idx % BANK_ITEMS_PER_ROW) * (BANK_ITEM_WIDTH + BANK_ITEM_X_PADDING)) + BANK_ITEM_START_X);
    let posY = ((Math.trunc(idx / BANK_ITEMS_PER_ROW)) * (BANK_ITEM_HEIGHT + BANK_ITEM_Y_PADDING));
    c.setHidden(false);
    c.setOriginalX(posX);
    c.setOriginalY(posY);
    c.revalidate();
  }

  dragCompleteHandler(l, ev) {
    this.client.setDraggedOnWidget(null);
    let source = ev.getSource();
    let target = ev.getTarget();
    if ((target == null))
    {
      return;
    }
    if (((source.getId() != InterfaceID.Bankmain.ITEMS) || (target.getId() != InterfaceID.Bankmain.ITEMS)))
    {
      return;
    }
    let sidx = source.getIndex();
    let tidx = target.getIndex();
    let swap = (this.client.getVarbitValue(VarbitID.BANK_INSERTMODE) == 0);
    if (((sidx >= l.size()) || (tidx >= l.size())))
    {
      l.resize((Math.max(sidx, tidx) + 1));
    }
    if (swap)
    {
      LayoutManager.log.debug("Swap {} <-> {}", sidx, tidx);
      l.swap(sidx, tidx);
    }
    else
    {
      LayoutManager.log.debug("Insert {} -> {}", sidx, tidx);
      l.insert(sidx, tidx);
    }
    this.saveLayout(l);
    this.bankSearch.layoutBank();
  }

  matchExact(bank, itemId) {
    return (bank.contains(itemId) ? itemId : (-1));
  }

  matchPlaceholder(bank, itemId) {
    let config = this.itemManager.getItemComposition(itemId);
    let placeholderId = config.getPlaceholderId();
    if (((placeholderId != (-1)) && bank.contains(placeholderId)))
    {
      return placeholderId;
    }
    return (-1);
  }

  matchesVariant(bank, itemId) {
    let baseId = ItemVariationMapping.map(itemId);
    let variations = ItemVariationMapping.getVariations(baseId);
    if ((variations.size() > 1))
    {
      for (const variationId of variations)
      {
        if (bank.contains(variationId))
        {
          return variationId;
        }
        let config = this.itemManager.getItemComposition(variationId);
        let placeholderId = config.getPlaceholderId();
        if (((placeholderId != (-1)) && bank.contains(placeholderId)))
        {
          return placeholderId;
        }
      }
    }
    return (-1);
  }

  registerAutoLayout(plugin, name, al) {
    for (const pluginAutoLayout of this.autoLayouts)
    {
      if (__eq(pluginAutoLayout.getName(), name))
      {
        throw new IllegalArgumentException((("Auto layout " + name) + " is already registered"));
      }
    }
    this.autoLayouts.add(new PluginAutoLayout(plugin, name, al));
  }

  unregisterAutoLayout(name) {
    for (const pluginAutoLayout of this.autoLayouts)
    {
      if (__eq(pluginAutoLayout.getName(), name))
      {
        this.autoLayouts.remove(pluginAutoLayout);
        return;
      }
    }
  }

  onScriptPreFired(event) {
    if ((event.getScriptId() == ScriptID.BANKMAIN_FINISHBUILDING))
    {
      this.resetWidgets();
      (this.potionStorage.cachePotions = true);
      let activeTag = this.plugin.getActiveBankTag();
      if ((activeTag != null))
      {
        let layout = this.plugin.getActiveLayout();
        if ((layout != null))
        {
          layout(layout);
          this.scrollLayout(layout);
        }
      }
    }
  }

  resetWidgets() {
    let w = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    for (const c of w.getChildren())
    {
      if ((c.getOriginalHeight() < BANK_ITEM_HEIGHT))
      {
        break;
      }
      if (((c.getOriginalWidth() != BANK_ITEM_WIDTH) || (c.getOriginalHeight() != BANK_ITEM_HEIGHT)))
      {
        c.setOriginalWidth(BANK_ITEM_WIDTH);
        c.setOriginalHeight(BANK_ITEM_HEIGHT);
        c.revalidate();
      }
    }
  }

  onMenuEntryAdded(event, tabInterface) {
    if (((event.getActionParam1() == InterfaceID.Bankmain.ITEMS_CONTAINER) && __eq(event.getOption(), TabInterface.DISABLE_LAYOUT)))
    {
      let idx = (-1);
      for (const autoLayout of this.autoLayouts)
      {
        this.client.createMenuEntry((idx--)).setOption(("Auto layout: " + autoLayout.getName())).setTarget(event.getTarget()).setType(MenuAction.RUNELITE_HIGH_PRIORITY).onClick((e) => {
          let tag = Text.standardize(e.getTarget());
          if ((!__eq(tag, tabInterface.getActiveTag())))
          {
            this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage("The tag tab must be open first before performing an auto layout.").build());
            return;
          }
          let old = this.plugin.getActiveLayout();
          let new_ = autoLayout.autoLayout.generateLayout(old);
          this.plugin.openTag(tag, new_);
          this.chatboxPanelManager.openTextMenuInput((("Tab laid out using the '" + autoLayout.getName()) + "' layout.")).option("1. Keep", () => this.saveLayout(new_)).option("2. Undo", () => this.plugin.openTag(tag, old)).onClose(__mref(this.bankSearch, "layoutBank")).build();
});
      }
    }
  }

  onMenuOptionClicked(event) {
    if (((event.getParam1() == InterfaceID.Bankmain.ITEMS) && (this.plugin.getActiveLayout() != null)))
    {
      let menu = event.getMenuEntry();
      let w = menu.getWidget();
      if (((w != null) && (w.getItemId() > (-1))))
      {
        let bank = this.client.getItemContainer(InventoryID.BANK);
        let idx = bank.find(w.getItemId());
        if (((idx > (-1)) && (menu.getParam0() != idx)))
        {
          menu.setParam0(idx);
          return;
        }
        let p = this.potionStorage.findPotion(w.getItemId());
        if ((p != null))
        {
          this.potionStorage.prepareWidgets();
          menu.setParam1(InterfaceID.Bankmain.POTIONSTORE_ITEMS);
          if ((event.getId() > 65535))
          {
            menu.setParam0(p.dosesChildId());
            menu.setIdentifier(((event.getId() >> 16) - 1));
          }
          else
          {
            menu.setParam0(p.withdrawChildId());
          }
        }
        if ((w.getItemId() == ItemID.VIAL_EMPTY))
        {
          this.potionStorage.prepareWidgets();
          menu.setParam1(InterfaceID.Bankmain.POTIONSTORE_ITEMS);
          menu.setParam0(this.potionStorage.getVialsChildIdx());
        }
      }
    }
  }

  scrollLayout(l) {
    let pos = (l.size() - 1);
    while (((pos >= 0) && (l.getItemAtPos(pos) == (-1))))
    {
      (pos--);
    }
    let rows = (Math.trunc(((pos + BANK_ITEMS_PER_ROW) - 1) / BANK_ITEMS_PER_ROW));
    let scrollY = (rows * (BANK_ITEM_HEIGHT + BANK_ITEM_Y_PADDING));
    let w = this.client.getWidget(InterfaceID.Bankmain.ITEMS);
    if ((scrollY < w.getScrollY()))
    {
      let bankHeight = (Math.trunc(w.getHeight() / (BANK_ITEM_HEIGHT + BANK_ITEM_Y_PADDING)));
      (rows -= bankHeight);
      if ((rows < 0))
      {
        (rows = 0);
      }
      (scrollY = (rows * (BANK_ITEM_HEIGHT + BANK_ITEM_Y_PADDING)));
      LayoutManager.log.debug("Adjusting tab scroll to {} from {}", scrollY, w.getScrollY());
      w.setScrollY(scrollY);
      this.client.setVarcIntValue(VarClientID.BANK_SCROLLPOS, scrollY);
    }
  }

}


export class ItemMatcher {
  static __clinitDone = false;
  static __clinit() {
    if (ItemMatcher.__clinitDone) return;
    ItemMatcher.__clinitDone = true;
  }

  match(bank, itemId) {
  }

}


export class PluginAutoLayout {
  plugin;
  name;
  autoLayout;

  static __clinitDone = false;
  static __clinit() {
    if (PluginAutoLayout.__clinitDone) return;
    PluginAutoLayout.__clinitDone = true;
  }

}


export class DefaultLayout {
  static __clinitDone = false;
  static __clinit() {
    if (DefaultLayout.__clinitDone) return;
    DefaultLayout.__clinitDone = true;
  }

  generateLayout(previous) {
    let l = new Layout(previous);
    let removed = new ArrayList();
    let e = client.getItemContainer(InventoryID.WORN);
    if ((e != null))
    {
      let format = [(-1), EquipmentInventorySlot.HEAD.getSlotIdx(), (-1), EquipmentInventorySlot.CAPE.getSlotIdx(), EquipmentInventorySlot.AMULET.getSlotIdx(), EquipmentInventorySlot.AMMO.getSlotIdx(), EquipmentInventorySlot.WEAPON.getSlotIdx(), EquipmentInventorySlot.BODY.getSlotIdx(), EquipmentInventorySlot.SHIELD.getSlotIdx(), (-1), EquipmentInventorySlot.LEGS.getSlotIdx(), (-1), EquipmentInventorySlot.GLOVES.getSlotIdx(), EquipmentInventorySlot.BOOTS.getSlotIdx(), EquipmentInventorySlot.RING.getSlotIdx()];
      for (let pos = 0, base = 0; (pos < format.length); (pos++))
      {
        if (((pos > 0) && ((pos % 3) == 0)))
        {
          (base += 8);
        }
        let lpos = (base + (pos % 3));
        let old = l.getItemAtPos(lpos);
        if ((old != (-1)))
        {
          if (log.isDebugEnabled())
          {
            log.debug("Moving {}", itemManager.getItemComposition(old).getName());
          }
          removed.add(old);
        }
        let item = e.getItem(format[pos]);
        if ((item != null))
        {
          l.setItemAtPos(itemManager.canonicalize(item.getId()), lpos);
        }
        else
        {
          l.setItemAtPos((-1), lpos);
        }
      }
    }
    let i = client.getItemContainer(InventoryID.INV);
    if ((i != null))
    {
      for (let pos = 0, base = 4; (pos < i.size()); (pos++))
      {
        if (((pos > 0) && ((pos % 4) == 0)))
        {
          (base += 8);
        }
        let lpos = (base + (pos % 4));
        let old = l.getItemAtPos(lpos);
        if ((old != (-1)))
        {
          removed.add(old);
        }
        let item = i.getItem(pos);
        if ((item != null))
        {
          l.setItemAtPos(itemManager.canonicalize(item.getId()), lpos);
        }
        else
        {
          l.setItemAtPos((-1), lpos);
        }
      }
    }
    if (((i != null) && this.hasRunePouch(i)))
    {
      let RUNEPOUCH_RUNES = [VarbitID.RUNE_POUCH_TYPE_1, VarbitID.RUNE_POUCH_TYPE_2, VarbitID.RUNE_POUCH_TYPE_3, VarbitID.RUNE_POUCH_TYPE_4];
      let runepouchEnum = client.getEnum(EnumID.RUNEPOUCH_RUNE);
      let lpos = 40;
      for (let idx = 0; (idx < RUNEPOUCH_RUNES.length); (idx++), (lpos++))
      {
        let runeId = client.getVarbitValue(RUNEPOUCH_RUNES[idx]);
        if ((runeId > 0))
        {
          let itemId = runepouchEnum.getIntValue(runeId);
          let old = l.getItemAtPos(lpos);
          if ((old != (-1)))
          {
            removed.add(old);
          }
          l.setItemAtPos(itemId, lpos);
        }
      }
    }
    if (this.hasQuiver(i, e))
    {
      let quiverAmmo = client.getVarpValue(VarPlayerID.DIZANAS_QUIVER_TEMP_AMMO);
      l.setItemAtPos(quiverAmmo, 2);
    }
    for (let j = 0; (j < 5); (j++))
    {
      let idx = ((j * 8) + 3);
      let old = l.getItemAtPos(idx);
      if ((old != (-1)))
      {
        removed.add(old);
        l.setItemAtPos((-1), idx);
      }
    }
    let pos = 56;
    for (const itemId of removed)
    {
      if ((l.count(itemId) == 0))
      {
        if (log.isDebugEnabled())
        {
          log.debug("Adding {} at {}", itemManager.getItemComposition(itemId).getName(), pos);
        }
        l.addItemAfter(itemId, (pos++));
      }
    }
    return l;
  }

  hasRunePouch(inv) {
    let runePouchVariations = ItemVariationMapping.getVariations(ItemID.BH_RUNE_POUCH);
    let divineRunePouchVariations = ItemVariationMapping.getVariations(ItemID.DIVINE_RUNE_POUCH);
    return (runePouchVariations.stream().anyMatch(__mref(inv, "contains")) || divineRunePouchVariations.stream().anyMatch(__mref(inv, "contains")));
  }

  hasQuiver(inv, worn) {
    let cape = ((worn != null) ? worn.getItem(EquipmentInventorySlot.CAPE.getSlotIdx()) : null);
    return (((cape != null) && (client.getItemDefinition(cape.getId()).getIntValue(ParamID.QUIVER_AMMO_AVAILABLE) == 1)) || ((inv != null) && Arrays.stream(inv.getItems()).anyMatch((item) => (client.getItemDefinition(item.getId()).getIntValue(ParamID.QUIVER_AMMO_AVAILABLE) == 1))));
  }

}

