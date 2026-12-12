import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemPricesConfig } from './ItemPricesConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Client } from '../../../api/Client.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ItemQuantityMode } from '../../../api/widgets/ItemQuantityMode.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class ItemPricesPlugin extends Plugin {
  client;
  config;
  tooltipManager;
  itemManager;
  itemStringBuilder = new StringBuilder();

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "ItemPricesConfig", anns: ["Inject"] },
    tooltipManager: { type: "TooltipManager", anns: ["Inject"], ctor: () => TooltipManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemPricesPlugin.__clinitDone) return;
    ItemPricesPlugin.__clinitDone = true;
  }

  startUp() {
  }

  shutDown() {
  }

  getConfig(configManager) {
    return configManager.getConfig((ItemPricesConfig).class);
  }

  onBeforeRender(event) {
    if (this.client.isMenuOpen())
    {
      return;
    }
    let menuEntries = this.client.getMenuEntries();
    let last = (menuEntries.length - 1);
    if ((last < 0))
    {
      return;
    }
    let menuEntry = menuEntries[last];
    let action = menuEntry.getType();
    let widgetId = menuEntry.getParam1();
    let groupId = WidgetUtil.componentToInterface(widgetId);
    let isAlching = (__eq(menuEntry.getOption(), "Cast") && menuEntry.getTarget().contains("High Level Alchemy"));
    switch (action) {
      case (typeof WIDGET_TARGET_ON_WIDGET === 'undefined' ? null : WIDGET_TARGET_ON_WIDGET):
      case (typeof WIDGET_USE_ON_ITEM === 'undefined' ? null : WIDGET_USE_ON_ITEM):
      case (typeof CC_OP === 'undefined' ? null : CC_OP):
      case (typeof ITEM_USE === 'undefined' ? null : ITEM_USE):
      case (typeof ITEM_FIRST_OPTION === 'undefined' ? null : ITEM_FIRST_OPTION):
      case (typeof ITEM_SECOND_OPTION === 'undefined' ? null : ITEM_SECOND_OPTION):
      case (typeof ITEM_THIRD_OPTION === 'undefined' ? null : ITEM_THIRD_OPTION):
      case (typeof ITEM_FOURTH_OPTION === 'undefined' ? null : ITEM_FOURTH_OPTION):
      case (typeof ITEM_FIFTH_OPTION === 'undefined' ? null : ITEM_FIFTH_OPTION):
      case (typeof WIDGET_TARGET === 'undefined' ? null : WIDGET_TARGET):
    }
  }

  addTooltip(menuEntry, isAlching, groupId) {
    switch (groupId) {
      case InterfaceID.LUMBRIDGE_ALCHEMY:
      case InterfaceID.INVENTORY:
      case InterfaceID.POH_COSTUMES_SIDE:
      case InterfaceID.BANKMAIN:
      case InterfaceID.BANKSIDE:
      case InterfaceID.SEED_VAULT:
      case InterfaceID.SEED_VAULT_DEPOSIT:
    }
  }

  makeValueTooltip(menuEntry) {
    if (((!this.config.showGEPrice()) && (!this.config.showHAValue())))
    {
      return null;
    }
    let componentId = menuEntry.getParam1();
    if ((((((((componentId == InterfaceID.Inventory.ITEMS) || (componentId == InterfaceID.Bankside.ITEMS)) || (componentId == InterfaceID.LumbridgeAlchemy.ITEMS)) || (componentId == InterfaceID.SeedVaultDeposit.INV)) || (componentId == InterfaceID.PohCostumesSide.ITEMS)) || (componentId == InterfaceID.Bankmain.ITEMS)) || (componentId == InterfaceID.SeedVault.OBJ_LIST)))
    {
      let w = menuEntry.getWidget();
      if ((w == null))
      {
        return null;
      }
      if ((w.getItemQuantityMode() == ItemQuantityMode.NEVER))
      {
        return null;
      }
      return this.getItemStackValueText(w.getItemId(), w.getItemQuantity());
    }
    return null;
  }

  getItemStackValueText(id, qty) {
    (id = this.itemManager.canonicalize(id));
    if ((id == ItemID.COINS))
    {
      return (QuantityFormatter.formatNumber(qty) + " gp");
    }
    else
    if ((id == ItemID.PLATINUM))
    {
      return (QuantityFormatter.formatNumber((qty * 1000)) + " gp");
    }
    let itemDef = this.itemManager.getItemComposition(id);
    if ((itemDef.getPrice() <= 0))
    {
      return null;
    }
    let gePrice = 0;
    let haPrice = 0;
    let haProfit = 0;
    let itemHaPrice = itemDef.getHaPrice();
    if (this.config.showGEPrice())
    {
      (gePrice = this.itemManager.getItemPrice(id));
    }
    if (this.config.showHAValue())
    {
      (haPrice = itemHaPrice);
    }
    if ((((gePrice > 0) && (itemHaPrice > 0)) && this.config.showAlchProfit()))
    {
      (haProfit = this.calculateHAProfit(itemHaPrice, gePrice));
    }
    if (((gePrice > 0) || (haPrice > 0)))
    {
      return this.stackValueText(qty, gePrice, haPrice, haProfit);
    }
    return null;
  }

  stackValueText(qty, gePrice, haValue, haProfit) {
    if ((gePrice > 0))
    {
      this.itemStringBuilder.append("GE: ").append(QuantityFormatter.quantityToStackSize((gePrice * qty))).append(" gp");
      if ((this.config.showEA() && (qty > 1)))
      {
        this.itemStringBuilder.append(" (").append(QuantityFormatter.quantityToStackSize(gePrice)).append(" ea)");
      }
    }
    if ((haValue > 0))
    {
      if ((gePrice > 0))
      {
        this.itemStringBuilder.append("</br>");
      }
      this.itemStringBuilder.append("HA: ").append(QuantityFormatter.quantityToStackSize((haValue * qty))).append(" gp");
      if ((this.config.showEA() && (qty > 1)))
      {
        this.itemStringBuilder.append(" (").append(QuantityFormatter.quantityToStackSize(haValue)).append(" ea)");
      }
    }
    if ((haProfit != 0))
    {
      let haColor = ItemPricesPlugin.haProfitColor(haProfit);
      this.itemStringBuilder.append("</br>");
      this.itemStringBuilder.append("HA Profit: ").append(ColorUtil.wrapWithColorTag(String.valueOf((haProfit * qty)), haColor)).append(" gp");
      if ((this.config.showEA() && (qty > 1)))
      {
        this.itemStringBuilder.append(" (").append(ColorUtil.wrapWithColorTag(String.valueOf(haProfit), haColor)).append(" ea)");
      }
    }
    let text = this.itemStringBuilder.toString();
    this.itemStringBuilder.setLength(0);
    return text;
  }

  calculateHAProfit(haPrice, gePrice) {
    let natureRunePrice = this.itemManager.getItemPrice(ItemID.NATURERUNE);
    return ((haPrice - gePrice) - natureRunePrice);
  }

  static haProfitColor(haProfit) {
    ItemPricesPlugin.__clinit();
    return ((haProfit >= 0) ? Color.GREEN : Color.RED);
  }

}

