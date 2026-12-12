import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { Item } from '../../../api/Item.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { VarClientID } from '../../../api/gameval/VarClientID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentOrientation } from '../../ui/overlay/components/ComponentOrientation.js';
import { ImageComponent } from '../../ui/overlay/components/ImageComponent.js';
import { InventoryViewerConfig } from './InventoryViewerConfig.js';

export class InventoryViewerOverlay extends OverlayPanel {
  static __f_INVENTORY_SIZE_done = false;
  static get INVENTORY_SIZE() {
    if (!InventoryViewerOverlay.__f_INVENTORY_SIZE_done) { InventoryViewerOverlay.__f_INVENTORY_SIZE_done = true; InventoryViewerOverlay.__f_INVENTORY_SIZE = 28; }
    return InventoryViewerOverlay.__f_INVENTORY_SIZE;
  }
  static set INVENTORY_SIZE(v) { InventoryViewerOverlay.__f_INVENTORY_SIZE = v; InventoryViewerOverlay.__f_INVENTORY_SIZE_done = true; }
  static __f_PLACEHOLDER_IMAGE_done = false;
  static get PLACEHOLDER_IMAGE() {
    if (!InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE_done) { InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE_done = true; InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE = new ImageComponent(new BufferedImage(Constants.ITEM_SPRITE_WIDTH, Constants.ITEM_SPRITE_HEIGHT, BufferedImage.TYPE_4BYTE_ABGR)); }
    return InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE;
  }
  static set PLACEHOLDER_IMAGE(v) { InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE = v; InventoryViewerOverlay.__f_PLACEHOLDER_IMAGE_done = true; }
  client;
  itemManager;
  config;
  hidden;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "ItemManager", ctor: () => ItemManager }, { type: "InventoryViewerConfig", ctor: () => InventoryViewerConfig }],
  };

  constructor(client, itemManager, config) {
    super(...arguments);
    setPosition(OverlayPosition.BOTTOM_RIGHT);
    panelComponent.setWrap(true);
    panelComponent.setGap(new Point(6, 4));
    panelComponent.setPreferredSize(new Dimension((4 * (Constants.ITEM_SPRITE_WIDTH + 6)), 0));
    panelComponent.setOrientation(ComponentOrientation.HORIZONTAL);
    (this.itemManager = itemManager);
    (this.client = client);
    (this.config = config);
    (this.hidden = config.hiddenDefault());
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryViewerOverlay.__clinitDone) return;
    InventoryViewerOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.hidden)
    {
      return null;
    }
    if ((((this.client.getVarcIntValue(VarClientID.TOPLEVEL_PANEL) == 3) || (this.client.getWidget(InterfaceID.Bankmain.UNIVERSE) != null)) && this.config.hideIfInventoryActive()))
    {
      return null;
    }
    let itemContainer = this.client.getItemContainer(InventoryID.INV);
    if ((itemContainer == null))
    {
      return null;
    }
    let items = itemContainer.getItems();
    for (let i = 0; (i < InventoryViewerOverlay.INVENTORY_SIZE); (i++))
    {
      if ((i < items.length))
      {
        let item = items[i];
        if ((item.getQuantity() > 0))
        {
          let image = this.getImage(item);
          if ((image != null))
          {
            panelComponent.getChildren().add(new ImageComponent(image));
            continue;
          }
        }
      }
      panelComponent.getChildren().add(InventoryViewerOverlay.PLACEHOLDER_IMAGE);
    }
    return super.render(graphics);
  }

  getImage(item) {
    let itemComposition = this.itemManager.getItemComposition(item.getId());
    return this.itemManager.getImage(item.getId(), item.getQuantity(), itemComposition.isStackable());
  }

  toggle() {
    (this.hidden = (!this.hidden));
  }

}

