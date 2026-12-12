import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Lootbeam } from './Lootbeam.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { DespawnTimerMode } from './config/DespawnTimerMode.js';
import { HighlightTier } from './config/HighlightTier.js';
import { ItemHighlightMode } from './config/ItemHighlightMode.js';
import { MenuHighlightMode } from './config/MenuHighlightMode.js';
import { PriceDisplayMode } from './config/PriceDisplayMode.js';
import { ValueCalculationMode } from './config/ValueCalculationMode.js';
import { OwnershipFilterMode } from './config/OwnershipFilterMode.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GroundItemsConfig extends Config {
  GROUP = "grounditems";
  OWNERSHIP_FILTER_MODE = "ownershipFilterMode";
  itemLists = "itemLists";

  static __fieldAnns = {
    itemLists: { type: "String", anns: ["ConfigSection(name=Item lists,description=The highlighted and hidden item lists.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundItemsConfig.__clinitDone) return;
    GroundItemsConfig.__clinitDone = true;
  }

  getHighlightItems() {
    return "";
  }

  setHighlightedItem(key) {
  }

  getHiddenItems() {
    return "Vial, Ashes, Coins, Bones, Bucket, Jug, Seaweed";
  }

  setHiddenItems(key) {
  }

  showHighlightedOnly() {
    return false;
  }

  dontHideUntradeables() {
    return true;
  }

  showMenuItemQuantities() {
    return true;
  }

  recolorMenuHiddenItems() {
    return false;
  }

  deprioritizeHiddenItems() {
    return false;
  }

  highlightTiles() {
    return false;
  }

  notifyHighlightedDrops() {
    return false;
  }

  notifyTier() {
    return HighlightTier.OFF;
  }

  priceDisplayMode() {
    return PriceDisplayMode.BOTH;
  }

  itemHighlightMode() {
    return ItemHighlightMode.BOTH;
  }

  menuHighlightMode() {
    return MenuHighlightMode.NAME;
  }

  valueCalculationMode() {
    return ValueCalculationMode.HIGHEST;
  }

  getHideUnderValue() {
    return 0;
  }

  defaultColor() {
    return Color.WHITE;
  }

  highlightedColor() {
    return Color.decode("#AA00FF");
  }

  hiddenColor() {
    return Color.GRAY;
  }

  lowValueColor() {
    return Color.decode("#66B2FF");
  }

  lowValuePrice() {
    return 20000;
  }

  mediumValueColor() {
    return Color.decode("#99FF99");
  }

  mediumValuePrice() {
    return 100000;
  }

  highValueColor() {
    return Color.decode("#FF9600");
  }

  highValuePrice() {
    return 1000000;
  }

  insaneValueColor() {
    return Color.decode("#FF66B2");
  }

  insaneValuePrice() {
    return 10000000;
  }

  ownershipFilterMode() {
    return OwnershipFilterMode.ALL;
  }

  doubleTapDelay() {
    return 250;
  }

  collapseEntries() {
    return false;
  }

  groundItemTimers() {
    return DespawnTimerMode.OFF;
  }

  textOutline() {
    return false;
  }

  showLootbeamForHighlighted() {
    return false;
  }

  showLootbeamTier() {
    return HighlightTier.HIGH;
  }

  lootbeamStyle() {
    return Lootbeam.Style.MODERN;
  }

  hotkey() {
    return Keybind.ALT;
  }

}

