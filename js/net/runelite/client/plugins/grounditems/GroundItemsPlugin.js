import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GroundItem } from './GroundItem.js';
import { GroundItemsConfig } from './GroundItemsConfig.js';
import { ItemList } from './ItemList.js';
import { Lootbeam } from './Lootbeam.js';
import { MenuEntryWithCount } from './MenuEntryWithCount.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { HashBasedTable } from '../../../../../../tools/runtime/com/google/common/collect/HashBasedTable.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { KeyCode } from '../../../api/KeyCode.js';
import { Menu } from '../../../api/Menu.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { OWNERSHIP_GROUP } from '../../../api/TileItem.js';
import { OWNERSHIP_OTHER } from '../../../api/TileItem.js';
import { OWNERSHIP_SELF } from '../../../api/TileItem.js';
import { WorldView } from '../../../api/WorldView.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ClientTick } from '../../../api/events/ClientTick.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { ItemDespawned } from '../../../api/events/ItemDespawned.js';
import { ItemQuantityChanged } from '../../../api/events/ItemQuantityChanged.js';
import { ItemSpawned } from '../../../api/events/ItemSpawned.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { WorldViewUnloaded } from '../../../api/events/WorldViewUnloaded.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ProfileChanged } from '../../events/ProfileChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { Plugin } from '../Plugin.js';
import { HighlightTier } from './config/HighlightTier.js';
import { ItemHighlightMode } from './config/ItemHighlightMode.js';
import { MenuHighlightMode } from './config/MenuHighlightMode.js';
import { BOTH } from './config/MenuHighlightMode.js';
import { NAME } from './config/MenuHighlightMode.js';
import { OPTION } from './config/MenuHighlightMode.js';
import { OwnershipFilterMode } from './config/OwnershipFilterMode.js';
import { ColorPickerManager } from '../../ui/components/colorpicker/ColorPickerManager.js';
import { RuneliteColorPicker } from '../../ui/components/colorpicker/RuneliteColorPicker.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { Text } from '../../util/Text.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { GroundItemHotkeyListener } from './GroundItemHotkeyListener.js';
import { GroundItemMouseAdapter } from './GroundItemMouseAdapter.js';
import { GroundItemsOverlay } from './GroundItemsOverlay.js';

export class GroundItemsPlugin extends Plugin {
  static __f_HIGHLIGHT_COLOR_PREFIX_done = false;
  static get HIGHLIGHT_COLOR_PREFIX() {
    if (!GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX_done) { GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX_done = true; GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX = "highlight_"; }
    return GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX;
  }
  static set HIGHLIGHT_COLOR_PREFIX(v) { GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX = v; GroundItemsPlugin.__f_HIGHLIGHT_COLOR_PREFIX_done = true; }
  static __f_COINS_done = false;
  static get COINS() {
    if (!GroundItemsPlugin.__f_COINS_done) { GroundItemsPlugin.__f_COINS_done = true; GroundItemsPlugin.__f_COINS = ItemID.COINS; }
    return GroundItemsPlugin.__f_COINS;
  }
  static set COINS(v) { GroundItemsPlugin.__f_COINS = v; GroundItemsPlugin.__f_COINS_done = true; }
  textBoxBounds;
  hiddenBoxBounds;
  highlightBoxBounds;
  hotKeyPressed;
  hideAll;
  highlightedItems = new ItemList(Collections.emptyList());
  hiddenItems = new ItemList(Collections.emptyList());
  hotkeyListener;
  mouseAdapter;
  mouseManager;
  keyManager;
  client;
  clientThread;
  itemManager;
  overlayManager;
  config;
  overlay;
  notifier;
  executor;
  configManager;
  colorPickerManager;
  collectedGroundItems = HashBasedTable.create();
  priceChecks = ImmutableList.of_();
  lootbeams = new HashMap();
  static __f_NONE_done = false;
  static get NONE() {
    if (!GroundItemsPlugin.__f_NONE_done) { GroundItemsPlugin.__f_NONE_done = true; GroundItemsPlugin.__f_NONE = 0; }
    return GroundItemsPlugin.__f_NONE;
  }
  static set NONE(v) { GroundItemsPlugin.__f_NONE = v; GroundItemsPlugin.__f_NONE_done = true; }
  static __f_HIGHLIGHTED_done = false;
  static get HIGHLIGHTED() {
    if (!GroundItemsPlugin.__f_HIGHLIGHTED_done) { GroundItemsPlugin.__f_HIGHLIGHTED_done = true; GroundItemsPlugin.__f_HIGHLIGHTED = 1; }
    return GroundItemsPlugin.__f_HIGHLIGHTED;
  }
  static set HIGHLIGHTED(v) { GroundItemsPlugin.__f_HIGHLIGHTED = v; GroundItemsPlugin.__f_HIGHLIGHTED_done = true; }
  static __f_HIDDEN_done = false;
  static get HIDDEN() {
    if (!GroundItemsPlugin.__f_HIDDEN_done) { GroundItemsPlugin.__f_HIDDEN_done = true; GroundItemsPlugin.__f_HIDDEN = 2; }
    return GroundItemsPlugin.__f_HIDDEN;
  }
  static set HIDDEN(v) { GroundItemsPlugin.__f_HIDDEN = v; GroundItemsPlugin.__f_HIDDEN_done = true; }

  static __fieldAnns = {
    textBoxBounds: { type: "Map.Entry", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    hiddenBoxBounds: { type: "Map.Entry", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    highlightBoxBounds: { type: "Map.Entry", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    hotKeyPressed: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    hideAll: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    hotkeyListener: { type: "GroundItemHotkeyListener", anns: ["Inject"], ctor: () => GroundItemHotkeyListener },
    mouseAdapter: { type: "GroundItemMouseAdapter", anns: ["Inject"], ctor: () => GroundItemMouseAdapter },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "GroundItemsConfig", anns: ["Inject"] },
    overlay: { type: "GroundItemsOverlay", anns: ["Inject"], ctor: () => GroundItemsOverlay },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    executor: { type: "ScheduledExecutorService", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    colorPickerManager: { type: "ColorPickerManager", anns: ["Inject"], ctor: () => ColorPickerManager },
    collectedGroundItems: { type: "Table", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemsPlugin.__clinitDone) return;
    GroundItemsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((GroundItemsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.mouseManager.registerMouseListener(this.mouseAdapter);
    this.keyManager.registerKeyListener(this.hotkeyListener);
    this.migrate();
    this.executor.execute(__mref(this, "reset"));
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.mouseManager.unregisterMouseListener(this.mouseAdapter);
    this.keyManager.unregisterKeyListener(this.hotkeyListener);
    this.collectedGroundItems.clear();
    this.clientThread.invokeLater(__mref(this, "removeAllLootbeams"));
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), GroundItemsConfig.GROUP))
    {
      this.executor.execute(__mref(this, "reset"));
    }
  }

  onProfileChanged(profileChanged) {
    this.migrate();
  }

  migrate() {
    let onlyShowOwnItems = this.configManager.getConfiguration(GroundItemsConfig.GROUP, "onlyShowLoot", (Boolean).class);
    if ((onlyShowOwnItems != null))
    {
      if (onlyShowOwnItems)
      {
        this.configManager.setConfiguration(GroundItemsConfig.GROUP, GroundItemsConfig.OWNERSHIP_FILTER_MODE, OwnershipFilterMode.DROPS);
      }
      this.configManager.unsetConfiguration(GroundItemsConfig.GROUP, "onlyShowLoot");
    }
  }

  onWorldViewUnloaded(event) {
    let wv = event.getWorldView();
    this.collectedGroundItems.values().removeIf((g) => (g.getItemLayer().getWorldView() == wv));
    this.lootbeams.values().removeIf((l) => (l.getWorldView() == wv.getId()));
  }

  onItemSpawned(itemSpawned) {
    let item = itemSpawned.getItem();
    let tile = itemSpawned.getTile();
    let layer = tile.getItemLayer();
    let groundItem = this.buildGroundItem(layer, item);
    let existing = this.collectedGroundItems.get_(tile.getWorldLocation(), item.getId());
    if ((existing != null))
    {
      existing.setQuantity((existing.getQuantity() + groundItem.getQuantity()));
      existing.reset();
    }
    else
    {
      this.collectedGroundItems.put(tile.getWorldLocation(), item.getId(), groundItem);
    }
    if (this.shouldDisplayItem(this.config.ownershipFilterMode(), groundItem.getOwnership(), this.client.getVarbitValue(VarbitID.IRONMAN)))
    {
      this.notifyHighlightedItem(groundItem);
    }
    this.handleLootbeam(tile.getWorldLocation());
  }

  updateItemColor(item) {
    if ((item.color != null))
    {
      return;
    }
    let highlighted = this.getHighlighted(item);
    let hidden = this.isHidden(item);
    (item.highlighted = (highlighted != null));
    (item.hidden = hidden);
    (item.color = this.getItemColor(highlighted, hidden));
  }

  onItemDespawned(itemDespawned) {
    let item = itemDespawned.getItem();
    let tile = itemDespawned.getTile();
    let groundItem = this.collectedGroundItems.get_(tile.getWorldLocation(), item.getId());
    if ((groundItem == null))
    {
      return;
    }
    if ((groundItem.getQuantity() <= item.getQuantity()))
    {
      this.collectedGroundItems.remove(tile.getWorldLocation(), item.getId());
    }
    else
    {
      groundItem.setQuantity((groundItem.getQuantity() - item.getQuantity()));
      groundItem.setSpawnTime(null);
      groundItem.reset();
    }
    this.handleLootbeam(tile.getWorldLocation());
  }

  onItemQuantityChanged(itemQuantityChanged) {
    let item = itemQuantityChanged.getItem();
    let tile = itemQuantityChanged.getTile();
    let oldQuantity = itemQuantityChanged.getOldQuantity();
    let newQuantity = itemQuantityChanged.getNewQuantity();
    let diff = (newQuantity - oldQuantity);
    let groundItem = this.collectedGroundItems.get_(tile.getWorldLocation(), item.getId());
    if ((groundItem != null))
    {
      groundItem.setQuantity((groundItem.getQuantity() + diff));
      groundItem.reset();
    }
    this.handleLootbeam(tile.getWorldLocation());
  }

  onClientTick(event) {
    if ((!this.config.collapseEntries()))
    {
      return;
    }
    let menuEntries = this.client.getMenuEntries();
    let newEntries = new ArrayList(menuEntries.length);
    outer:
    for (let i = (menuEntries.length - 1); (i >= 0); (i--))
    {
      let menuEntry = menuEntries[i];
      let menuType = menuEntry.getType();
      if (((((((menuType == MenuAction.GROUND_ITEM_FIRST_OPTION) || (menuType == MenuAction.GROUND_ITEM_SECOND_OPTION)) || (menuType == MenuAction.GROUND_ITEM_THIRD_OPTION)) || (menuType == MenuAction.GROUND_ITEM_FOURTH_OPTION)) || (menuType == MenuAction.GROUND_ITEM_FIFTH_OPTION)) || (menuType == MenuAction.EXAMINE_ITEM_GROUND)))
      {
        for (const entryWCount of newEntries)
        {
          if (__eq(entryWCount.getEntry(), menuEntry))
          {
            entryWCount.increment();
            continue;
            outer;
          }
        }
      }
      newEntries.add(new MenuEntryWithCount(menuEntry));
    }
    Collections.reverse(newEntries);
    this.client.setMenuEntries(newEntries.stream().map((e) => {
      let entry = e.getEntry();
      let count = e.getCount();
      if ((count > 1))
      {
        entry.setTarget(((entry.getTarget() + " x ") + count));
      }
      return entry;
}).toArray(__mref(MenuEntry, "new")));
  }

  buildGroundItem(layer, item) {
    let itemId = item.getId();
    let itemComposition = this.itemManager.getItemComposition(itemId);
    let realItemId = ((itemComposition.getNote() != (-1)) ? itemComposition.getLinkedNoteId() : itemId);
    let alchPrice = itemComposition.getHaPrice();
    let despawnTime = (item.getDespawnTime() - this.client.getTickCount());
    let visibleTime = (item.getVisibleTime() - this.client.getTickCount());
    let groundItem = GroundItem.builder().id(itemId).itemId(realItemId).quantity(item.getQuantity()).itemLayer(layer).name(itemComposition.getName()).haPrice(alchPrice).tradeable(itemComposition.isGeTradeable()).ownership(item.getOwnership()).isPrivate(item.isPrivate()).spawnTime(Instant.now()).stackable(itemComposition.isStackable()).despawnTime(Duration.of_(despawnTime, RSTimeUnit.GAME_TICKS)).visibleTime(Duration.of_(visibleTime, RSTimeUnit.GAME_TICKS)).build();
    if ((realItemId == GroundItemsPlugin.COINS))
    {
      groundItem.setHaPrice(1);
      groundItem.setGePrice(1);
    }
    else
    {
      groundItem.setGePrice(this.itemManager.getItemPrice(realItemId));
    }
    return groundItem;
  }

  reset() {
    (this.highlightedItems = new ItemList(Text.fromCSV(this.config.getHighlightItems())));
    (this.hiddenItems = new ItemList(Text.fromCSV(this.config.getHiddenItems())));
    let priceCheckBuilder = ImmutableList.builder();
    if ((this.config.insaneValuePrice() > 0))
    {
      priceCheckBuilder.add(new PriceHighlight(this.config.insaneValuePrice(), this.config.insaneValueColor()));
    }
    if ((this.config.highValuePrice() > 0))
    {
      priceCheckBuilder.add(new PriceHighlight(this.config.highValuePrice(), this.config.highValueColor()));
    }
    if ((this.config.mediumValuePrice() > 0))
    {
      priceCheckBuilder.add(new PriceHighlight(this.config.mediumValuePrice(), this.config.mediumValueColor()));
    }
    if ((this.config.lowValuePrice() > 0))
    {
      priceCheckBuilder.add(new PriceHighlight(this.config.lowValuePrice(), this.config.lowValueColor()));
    }
    (this.priceChecks = priceCheckBuilder.build());
    this.clientThread.invokeLater(() => this.collectedGroundItems.values().forEach(__mref(GroundItem, "reset")));
    this.clientThread.invokeLater(__mref(this, "handleLootbeams"));
  }

  onMenuEntryAdded(event) {
    let type = MenuAction.of_(event.getType());
    let hotKeyPressed = this.client.isKeyPressed(KeyCode.KC_SHIFT);
    if (((((((type == MenuAction.GROUND_ITEM_FIRST_OPTION) || (type == MenuAction.GROUND_ITEM_SECOND_OPTION)) || (type == MenuAction.GROUND_ITEM_THIRD_OPTION)) || (type == MenuAction.GROUND_ITEM_FOURTH_OPTION)) || (type == MenuAction.GROUND_ITEM_FIFTH_OPTION)) || (type == MenuAction.WIDGET_TARGET_ON_GROUND_ITEM)))
    {
      let itemId = event.getIdentifier();
      let sceneX = event.getActionParam0();
      let sceneY = event.getActionParam1();
      let lastEntry = event.getMenuEntry();
      let wv = this.client.getWorldView(lastEntry.getWorldViewId());
      let worldPoint = WorldPoint.fromScene(wv, sceneX, sceneY, wv.getPlane());
      let groundItem = this.collectedGroundItems.get_(worldPoint, itemId);
      this.updateItemColor(groundItem);
      let quantity = groundItem.getQuantity();
      let canBeRecolored = (groundItem.highlighted || (groundItem.hidden && this.config.recolorMenuHiddenItems()));
      if ((((this.config.itemHighlightMode() == ItemHighlightMode.MENU) || (this.config.itemHighlightMode() == ItemHighlightMode.BOTH)) && (canBeRecolored && (!__eq(groundItem.color, this.config.defaultColor())))))
      {
        let mode = this.config.menuHighlightMode();
        if (((mode == BOTH) || (mode == OPTION)))
        {
          lastEntry.setOption(ColorUtil.prependColorTag(lastEntry.getOption(), groundItem.color));
        }
        if (((mode == BOTH) || (mode == NAME)))
        {
          let target = lastEntry.getTarget();
          let i = target.lastIndexOf(62);
          lastEntry.setTarget(((target.substring(0, (i - 11)) + ColorUtil.colorTag(groundItem.color)) + target.substring((i + 1))));
        }
      }
      if (((this.config.showMenuItemQuantities() && groundItem.isStackable()) && (quantity > 1)))
      {
        lastEntry.setTarget((((lastEntry.getTarget() + " (") + quantity) + ")"));
      }
      if (((groundItem.hidden && (!groundItem.highlighted)) && this.config.deprioritizeHiddenItems()))
      {
        lastEntry.setDeprioritized(true);
      }
    }
    else
    if ((hotKeyPressed && (type == MenuAction.EXAMINE_ITEM_GROUND)))
    {
      let parent = this.client.createMenuEntry((-1)).setOption("Color").setTarget(event.getTarget()).setType(MenuAction.RUNELITE);
      let submenu = parent.createSubMenu();
      let itemId = event.getIdentifier();
      let color = this.getItemColor(itemId);
      if ((color != null))
      {
        submenu.createMenuEntry((-1)).setOption("Reset").setType(MenuAction.RUNELITE).onClick((e) => this.unsetItemColor(itemId));
      }
      submenu.createMenuEntry((-1)).setOption("Pick").setType(MenuAction.RUNELITE).onClick((e) => SwingUtilities.invokeLater(() => {
        let colorPicker = this.colorPickerManager.create(this.client, ((color != null) ? color : Color.decode("#FFFFFF")), "Item color", true);
        colorPicker.setOnClose((c) => this.setItemColor(itemId, c));
        colorPicker.setVisible(true);
}));
      let colors = Stream.concat(this.collectedGroundItems.values().stream().map(__mref(GroundItem, "getColor")).filter(__mref(Objects, "nonNull")), Stream.of_(Color.RED, Color.GREEN, Color.BLUE, Color.YELLOW, Color.MAGENTA)).distinct().limit(5).collect(Collectors.toList());
      colors.stream().filter((c) => (!__eq(c, color))).forEach((c) => submenu.createMenuEntry((-1)).setOption(ColorUtil.prependColorTag("Color", c)).setType(MenuAction.RUNELITE).onClick((e) => this.setItemColor(itemId, c)));
    }
  }

  updateList(item, hiddenList) {
    let hiddenItemSet = new ArrayList(Text.fromCSV(this.config.getHiddenItems()));
    let highlightedItemSet = new ArrayList(Text.fromCSV(this.config.getHighlightItems()));
    if (hiddenList)
    {
      highlightedItemSet.removeIf(__mref(item, "equalsIgnoreCase"));
    }
    else
    {
      hiddenItemSet.removeIf(__mref(item, "equalsIgnoreCase"));
    }
    let items = (hiddenList ? hiddenItemSet : highlightedItemSet);
    if ((!items.removeIf(__mref(item, "equalsIgnoreCase"))))
    {
      items.add(item);
    }
    this.config.setHiddenItems(Text.toCSV(hiddenItemSet));
    this.config.setHighlightedItem(Text.toCSV(highlightedItemSet));
  }

  getHighlighted(groundItem) {
    let itemColor = this.getItemColor(groundItem.getItemId());
    let hiddenOrHighlighted = this.isHiddenOrHighlighted(groundItem);
    if ((hiddenOrHighlighted == GroundItemsPlugin.HIGHLIGHTED))
    {
      return ((itemColor != null) ? itemColor : this.config.highlightedColor());
    }
    if ((hiddenOrHighlighted == GroundItemsPlugin.HIDDEN))
    {
      return null;
    }
    if ((itemColor != null))
    {
      return itemColor;
    }
    let price = this.getValueByMode(groundItem.getGePrice(), groundItem.getHaPrice());
    for (const highlight of this.priceChecks)
    {
      if ((price > highlight.getPrice()))
      {
        return highlight.getColor();
      }
    }
    return null;
  }

  isHidden(groundItem) {
    let hiddenOrHighlighted = this.isHiddenOrHighlighted(groundItem);
    let canBeHidden = (((groundItem.getGePrice() > 0) || groundItem.isTradeable()) || (!this.config.dontHideUntradeables()));
    let underGe = (groundItem.getGePrice() < this.config.getHideUnderValue());
    let underHa = (groundItem.getHaPrice() < this.config.getHideUnderValue());
    return ((hiddenOrHighlighted == GroundItemsPlugin.HIDDEN) || ((((hiddenOrHighlighted != GroundItemsPlugin.HIGHLIGHTED) && canBeHidden) && underGe) && underHa));
  }

  isHiddenOrHighlighted(item) {
    let hl = this.highlightedItems.matches(item);
    if ((hl == ItemList.EXACT))
    {
      return GroundItemsPlugin.HIGHLIGHTED;
    }
    let hi = this.hiddenItems.matches(item);
    if ((hi == ItemList.EXACT))
    {
      return GroundItemsPlugin.HIDDEN;
    }
    if ((hl == ItemList.WILDCARD))
    {
      return GroundItemsPlugin.HIGHLIGHTED;
    }
    if ((hi == ItemList.WILDCARD))
    {
      return GroundItemsPlugin.HIDDEN;
    }
    return GroundItemsPlugin.NONE;
  }

  getItemColor(...__args) {
    if (__args.length === 2) {
      if (__args[0] instanceof Color && typeof __args[1] === 'boolean') return this.getItemColor$2(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'number') return this.getItemColor$1(...__args);
    }
  }

  getItemColor$2(highlighted, hidden) {
    if ((highlighted != null))
    {
      return highlighted;
    }
    if (hidden)
    {
      return this.config.hiddenColor();
    }
    return this.config.defaultColor();
  }

  getItemColor$1(itemId) {
    return this.configManager.getConfiguration(GroundItemsConfig.GROUP, (GroundItemsPlugin.HIGHLIGHT_COLOR_PREFIX + itemId), (Color).class);
  }

  onFocusChanged(focusChanged) {
    if ((!focusChanged.isFocused()))
    {
      setHotKeyPressed(false);
    }
  }

  notifyHighlightedItem(item) {
    let hiddenOrHighlighted = this.isHiddenOrHighlighted(item);
    let shouldNotifyHighlighted = (this.config.notifyHighlightedDrops() && (hiddenOrHighlighted == GroundItemsPlugin.HIGHLIGHTED));
    let shouldNotifyTier = (((this.config.notifyTier() != HighlightTier.OFF) && (this.getValueByMode(item.getGePrice(), item.getHaPrice()) > this.config.notifyTier().getValueFromTier(this.config))) && (hiddenOrHighlighted != GroundItemsPlugin.HIDDEN));
    let dropType;
    if (shouldNotifyHighlighted)
    {
      (dropType = "highlighted");
    }
    else
    if (shouldNotifyTier)
    {
      (dropType = "valuable");
    }
    else
    {
      return;
    }
    let notificationStringBuilder = new StringBuilder().append("You received a ").append(dropType).append(" drop: ").append(item.getName());
    if ((item.getQuantity() > 1))
    {
      notificationStringBuilder.append(" (").append(QuantityFormatter.quantityToStackSize(item.getQuantity())).append(41);
    }
    this.notifier.notify(notificationStringBuilder.toString());
  }

  getValueByMode(gePrice, haPrice) {
    switch (this.config.valueCalculationMode()) {
      case (typeof GE === 'undefined' ? null : GE):
      case (typeof HA === 'undefined' ? null : HA):
      default:
    }
  }

  handleLootbeam(worldPoint) {
    if ((!(this.config.showLootbeamForHighlighted() || (this.config.showLootbeamTier() != HighlightTier.OFF))))
    {
      this.removeLootbeam(worldPoint);
      return;
    }
    let highestPrice = (-1);
    let highestItem = null;
    let groundItems = this.collectedGroundItems.row(worldPoint).values();
    let ownershipFilterMode = this.config.ownershipFilterMode();
    let accountType = this.client.getVarbitValue(VarbitID.IRONMAN);
    for (const groundItem of groundItems)
    {
      if ((!this.shouldDisplayItem(ownershipFilterMode, groundItem.getOwnership(), accountType)))
      {
        continue;
      }
      let hiddenOrHighlight = this.isHiddenOrHighlighted(groundItem);
      if ((this.config.showLootbeamForHighlighted() && (hiddenOrHighlight == GroundItemsPlugin.HIGHLIGHTED)))
      {
        this.addLootbeam(worldPoint, MoreObjects.firstNonNull(this.getItemColor(groundItem.getItemId()), this.config.highlightedColor()));
        return;
      }
      if ((hiddenOrHighlight == GroundItemsPlugin.HIDDEN))
      {
        continue;
      }
      let itemPrice = this.getValueByMode(groundItem.getGePrice(), groundItem.getHaPrice());
      if ((itemPrice > highestPrice))
      {
        (highestPrice = itemPrice);
        (highestItem = groundItem);
      }
    }
    if (((highestItem != null) && (this.config.showLootbeamTier() != HighlightTier.OFF)))
    {
      for (const highlight of this.priceChecks)
      {
        if (((highestPrice > highlight.getPrice()) && (highestPrice > this.config.showLootbeamTier().getValueFromTier(this.config))))
        {
          this.addLootbeam(worldPoint, MoreObjects.firstNonNull(this.getItemColor(highestItem.getItemId()), highlight.color));
          return;
        }
      }
    }
    this.removeLootbeam(worldPoint);
  }

  handleLootbeams() {
    for (const worldPoint of this.collectedGroundItems.rowKeySet())
    {
      this.handleLootbeam(worldPoint);
    }
  }

  removeAllLootbeams() {
    for (const lootbeam of this.lootbeams.values())
    {
      lootbeam.remove();
    }
    this.lootbeams.clear();
  }

  addLootbeam(worldPoint, color) {
    let lootbeam = this.lootbeams.get_(worldPoint);
    if ((lootbeam == null))
    {
      (lootbeam = new Lootbeam(this.client, this.clientThread, worldPoint, color, this.config.lootbeamStyle()));
      this.lootbeams.put(worldPoint, lootbeam);
    }
    else
    {
      lootbeam.setColor(color);
      lootbeam.setStyle(this.config.lootbeamStyle());
    }
  }

  removeLootbeam(worldPoint) {
    let lootbeam = this.lootbeams.remove(worldPoint);
    if ((lootbeam != null))
    {
      lootbeam.remove();
    }
  }

  setItemColor(itemId, color) {
    this.configManager.setConfiguration(GroundItemsConfig.GROUP, (GroundItemsPlugin.HIGHLIGHT_COLOR_PREFIX + itemId), color);
  }

  unsetItemColor(itemId) {
    this.configManager.unsetConfiguration(GroundItemsConfig.GROUP, (GroundItemsPlugin.HIGHLIGHT_COLOR_PREFIX + itemId));
  }

  shouldDisplayItem(filterMode, ownership, accountType) {
    switch (filterMode) {
      case (typeof DROPS === 'undefined' ? null : DROPS):
      case (typeof TAKEABLE === 'undefined' ? null : TAKEABLE):
      default:
    }
  }

}


export class PriceHighlight {
  price = 0;
  color;

  static __clinitDone = false;
  static __clinit() {
    if (PriceHighlight.__clinitDone) return;
    PriceHighlight.__clinitDone = true;
  }

}

