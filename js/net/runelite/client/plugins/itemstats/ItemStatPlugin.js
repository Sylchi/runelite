import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemStatChangesService } from './ItemStatChangesService.js';
import { ItemStatConfig } from './ItemStatConfig.js';
import { ImmutableList } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { FontID } from '../../../api/FontID.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { SpriteID } from '../../../api/gameval/SpriteID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { JavaScriptCallback } from '../../../api/widgets/JavaScriptCallback.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetTextAlignment } from '../../../api/widgets/WidgetTextAlignment.js';
import { WidgetType } from '../../../api/widgets/WidgetType.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemEquipmentStats } from '../../game/ItemEquipmentStats.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemStats } from '../../game/ItemStats.js';
import { Plugin } from '../Plugin.js';
import { FontManager } from '../../ui/FontManager.js';
import { JagexColors } from '../../ui/JagexColors.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemStatChangesServiceImpl } from './ItemStatChangesServiceImpl.js';
import { ItemStatOverlay } from './ItemStatOverlay.js';

export class ItemStatPlugin extends Plugin {
  static __f_ORANGE_TEXT_done = false;
  static get ORANGE_TEXT() {
    if (!ItemStatPlugin.__f_ORANGE_TEXT_done) { ItemStatPlugin.__f_ORANGE_TEXT_done = true; ItemStatPlugin.__f_ORANGE_TEXT = JagexColors.DARK_ORANGE_INTERFACE_TEXT.getRGB(); }
    return ItemStatPlugin.__f_ORANGE_TEXT;
  }
  static set ORANGE_TEXT(v) { ItemStatPlugin.__f_ORANGE_TEXT = v; ItemStatPlugin.__f_ORANGE_TEXT_done = true; }
  static __f_YELLOW_TEXT_done = false;
  static get YELLOW_TEXT() {
    if (!ItemStatPlugin.__f_YELLOW_TEXT_done) { ItemStatPlugin.__f_YELLOW_TEXT_done = true; ItemStatPlugin.__f_YELLOW_TEXT = JagexColors.YELLOW_INTERFACE_TEXT.getRGB(); }
    return ItemStatPlugin.__f_YELLOW_TEXT;
  }
  static set YELLOW_TEXT(v) { ItemStatPlugin.__f_YELLOW_TEXT = v; ItemStatPlugin.__f_YELLOW_TEXT_done = true; }
  static __f_TEXT_HEIGHT_done = false;
  static get TEXT_HEIGHT() {
    if (!ItemStatPlugin.__f_TEXT_HEIGHT_done) { ItemStatPlugin.__f_TEXT_HEIGHT_done = true; ItemStatPlugin.__f_TEXT_HEIGHT = 11; }
    return ItemStatPlugin.__f_TEXT_HEIGHT;
  }
  static set TEXT_HEIGHT(v) { ItemStatPlugin.__f_TEXT_HEIGHT = v; ItemStatPlugin.__f_TEXT_HEIGHT_done = true; }
  overlayManager;
  overlay;
  client;
  itemManager;
  config;
  clientThread;
  itemStatChangesService;
  itemInformationTitle;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ItemStatOverlay", anns: ["Inject"], ctor: () => ItemStatOverlay },
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    config: { type: "ItemStatConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    itemStatChangesService: { type: "ItemStatChangesServiceImpl", anns: ["Inject"], ctor: () => ItemStatChangesServiceImpl },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemStatPlugin.__clinitDone) return;
    ItemStatPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ItemStatConfig).class);
  }

  getPublicModule() {
    return (b) => b.bind((ItemStatChangesService).class).toProvider(Providers.of_(this.itemStatChangesService));
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.clientThread.invokeLater(__mref(this, "resetGEInventory"));
  }

  onConfigChanged(event) {
    if (__eq(event.getKey(), "geStats"))
    {
      this.clientThread.invokeLater(__mref(this, "resetGEInventory"));
    }
  }

  onGameTick(event) {
    if ((((this.itemInformationTitle != null) && this.config.geStats()) && ((this.client.getWidget(InterfaceID.GeOffers.UNIVERSE) == null) || this.client.getWidget(InterfaceID.GeOffers.UNIVERSE).isHidden())))
    {
      this.resetGEInventory();
    }
  }

  onVarbitChanged(event) {
    if (((event.getVarpId() == VarPlayerID.TRADINGPOST_SEARCH) && this.config.geStats()))
    {
      this.resetGEInventory();
    }
  }

  onScriptPostFired(event) {
    if (((event.getScriptId() == ScriptID.GE_OFFERS_SETUP_BUILD) && this.config.geStats()))
    {
      let currentGeItem = this.client.getVarpValue(VarPlayerID.TRADINGPOST_SEARCH);
      if (((currentGeItem != (-1)) && (this.client.getVarbitValue(VarbitID.GE_NEWOFFER_TYPE) == 0)))
      {
        this.createItemInformation(currentGeItem);
      }
    }
  }

  createItemInformation(id) {
    let itemStats = this.itemManager.getItemStats(id);
    if (((itemStats == null) || (!itemStats.isEquipable())))
    {
      return;
    }
    let equipmentStats = itemStats.getEquipment();
    if ((equipmentStats == null))
    {
      return;
    }
    let geInv = this.client.getWidget(InterfaceID.GeOffersSide.ITEMS);
    if ((geInv == null))
    {
      return;
    }
    let invContainer = this.getInventoryContainer();
    if ((invContainer == null))
    {
      return;
    }
    invContainer.deleteAllChildren();
    geInv.setHidden(true);
    let yPos = 0;
    let smallFM = this.client.getCanvas().getFontMetrics(FontManager.getRunescapeSmallFont());
    (this.itemInformationTitle = ItemStatPlugin.createText(invContainer, "Item Information", FontID.BOLD_12, ItemStatPlugin.ORANGE_TEXT, 8, 8, invContainer.getWidth(), 16));
    this.itemInformationTitle.setYTextAlignment(WidgetTextAlignment.CENTER);
    let closeButton = invContainer.createChild((-1), WidgetType.GRAPHIC);
    closeButton.setOriginalY(8);
    closeButton.setOriginalX((invContainer.getWidth() - 24));
    closeButton.setOriginalHeight(16);
    closeButton.setOriginalWidth(16);
    closeButton.setSpriteId(SpriteID.V2StoneCloseButton.BUTTON);
    closeButton.setAction(0, "Close");
    closeButton.setOnMouseOverListener((ev) => {
      closeButton.setSpriteId(SpriteID.V2StoneCloseButton.HOVERED);
});
    closeButton.setOnMouseLeaveListener((ev) => {
      closeButton.setSpriteId(SpriteID.V2StoneCloseButton.BUTTON);
});
    closeButton.setOnOpListener((ev) => this.resetGEInventory());
    closeButton.setHasListener(true);
    closeButton.revalidate();
    (yPos += 15);
    ItemStatPlugin.createSeparator(invContainer, yPos);
    (yPos += 25);
    let icon = invContainer.createChild((-1), WidgetType.GRAPHIC);
    icon.setOriginalX(8);
    icon.setOriginalY(yPos);
    icon.setOriginalWidth(Constants.ITEM_SPRITE_WIDTH);
    icon.setOriginalHeight(Constants.ITEM_SPRITE_HEIGHT);
    icon.setItemId(id);
    icon.setItemQuantityMode(0);
    icon.setBorderType(1);
    icon.revalidate();
    let itemName = ItemStatPlugin.createText(invContainer, this.itemManager.getItemComposition(id).getName(), FontID.PLAIN_12, ItemStatPlugin.ORANGE_TEXT, 50, yPos, (invContainer.getWidth() - 40), 30);
    itemName.setYTextAlignment(WidgetTextAlignment.CENTER);
    (yPos += 20);
    ItemStatPlugin.createSeparator(invContainer, yPos);
    (yPos += 25);
    ItemStatPlugin.createText(invContainer, "Attack", FontID.PLAIN_11, ItemStatPlugin.ORANGE_TEXT, 5, yPos, 50, (-1));
    let defenceXPos = (invContainer.getWidth() - (smallFM.stringWidth("Defence") + 5));
    ItemStatPlugin.createText(invContainer, "Defence", FontID.PLAIN_11, ItemStatPlugin.ORANGE_TEXT, defenceXPos, yPos, 50, (-1));
    let stats = ImmutableSet.of_("Stab", "Slash", "Crush", "Magic", "Ranged");
    let attackStats = ImmutableList.of_(equipmentStats.getAstab(), equipmentStats.getAslash(), equipmentStats.getAcrush(), equipmentStats.getAmagic(), equipmentStats.getArange());
    let defenceStats = ImmutableList.of_(equipmentStats.getDstab(), equipmentStats.getDslash(), equipmentStats.getDcrush(), equipmentStats.getDmagic(), equipmentStats.getDrange());
    let index = 0;
    for (const stat of stats)
    {
      (yPos += (ItemStatPlugin.TEXT_HEIGHT + 2));
      let styleText = ItemStatPlugin.createText(invContainer, stat, FontID.PLAIN_11, ItemStatPlugin.ORANGE_TEXT, 0, yPos, invContainer.getWidth(), (-1));
      styleText.setXTextAlignment(WidgetTextAlignment.CENTER);
      ItemStatPlugin.createText(invContainer, attackStats.get_(index).toString(), FontID.PLAIN_11, ItemStatPlugin.YELLOW_TEXT, 5, yPos, 50, (-1));
      let defenceX = (invContainer.getWidth() - (smallFM.stringWidth(defenceStats.get_(index).toString()) + 5));
      ItemStatPlugin.createText(invContainer, defenceStats.get_(index).toString(), FontID.PLAIN_11, ItemStatPlugin.YELLOW_TEXT, defenceX, yPos, 50, (-1));
      (index++);
    }
    (yPos += (ItemStatPlugin.TEXT_HEIGHT + 8));
    let miscStats = ImmutableMap.of_("Strength", equipmentStats.getStr(), "Ranged Strength", equipmentStats.getRstr(), "Magic Damage", equipmentStats.getMdmg(), "Prayer Bonus", equipmentStats.getPrayer());
    for (const miscStat of miscStats.entrySet())
    {
      let name = miscStat.getKey();
      let value_ = miscStat.getValue().toString();
      ItemStatPlugin.createText(invContainer, name, FontID.PLAIN_11, ItemStatPlugin.ORANGE_TEXT, 5, yPos, 50, (-1));
      let valueXPos = (invContainer.getWidth() - (smallFM.stringWidth(value_) + 5));
      ItemStatPlugin.createText(invContainer, value_, FontID.PLAIN_11, ItemStatPlugin.YELLOW_TEXT, valueXPos, yPos, 50, (-1));
      (yPos += (ItemStatPlugin.TEXT_HEIGHT + 2));
    }
    ItemStatPlugin.createSeparator(invContainer, (invContainer.getHeight() - 40));
    let coinText = ("You have " + QuantityFormatter.quantityToStackSize(this.getCurrentGP()));
    ((this.getCurrentGP() == 1) ? " coin." : " coins.");
    let coinWidget = ItemStatPlugin.createText(invContainer, coinText, FontID.PLAIN_12, ItemStatPlugin.ORANGE_TEXT, 0, (invContainer.getHeight() - 18), invContainer.getWidth(), (-1));
    coinWidget.setXTextAlignment(WidgetTextAlignment.CENTER);
  }

  static createText(parent, text, fontId, textColor, x, y, width, height) {
    ItemStatPlugin.__clinit();
    let widget = parent.createChild((-1), WidgetType.TEXT);
    widget.setText(text);
    widget.setFontId(fontId);
    widget.setTextColor(textColor);
    widget.setTextShadowed(true);
    widget.setOriginalHeight(((height == (-1)) ? ItemStatPlugin.TEXT_HEIGHT : height));
    widget.setOriginalWidth(width);
    widget.setOriginalY(y);
    widget.setOriginalX(x);
    widget.revalidate();
    return widget;
  }

  static createSeparator(parent, y) {
    ItemStatPlugin.__clinit();
    let separator = parent.createChild((-1), WidgetType.GRAPHIC);
    separator.setOriginalWidth(parent.getWidth());
    separator.setOriginalY(y);
    separator.setOriginalHeight(32);
    separator.setSpriteId(SpriteID.V2BordersSlim.HORIZONTAL_C);
    separator.revalidate();
  }

  resetGEInventory() {
    let invContainer = this.getInventoryContainer();
    if ((invContainer == null))
    {
      return;
    }
    if (((this.itemInformationTitle != null) && (invContainer.getChild(0) == this.itemInformationTitle)))
    {
      invContainer.deleteAllChildren();
      (this.itemInformationTitle = null);
    }
    let geInv = this.client.getWidget(InterfaceID.GeOffersSide.ITEMS);
    if ((geInv != null))
    {
      geInv.setHidden(false);
    }
  }

  getCurrentGP() {
    let inventory = this.client.getItemContainer(InventoryID.INV);
    if ((inventory == null))
    {
      return 0;
    }
    return inventory.count(ItemID.COINS);
  }

  getInventoryContainer() {
    if (this.client.isResized())
    {
      if ((this.client.getVarbitValue(VarbitID.RESIZABLE_STONE_ARRANGEMENT) == 1))
      {
        return this.client.getWidget(InterfaceID.ToplevelPreEoc.SIDE3);
      }
      else
      {
        return this.client.getWidget(InterfaceID.ToplevelOsrsStretch.SIDE3);
      }
    }
    else
    {
      return this.client.getWidget(InterfaceID.Toplevel.SIDE3);
    }
  }

}

