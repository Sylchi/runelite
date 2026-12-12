import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { InventoryGridConfig } from './InventoryGridConfig.js';

export class InventoryGridOverlay extends Overlay {
  static __f_INVENTORY_SIZE_done = false;
  static get INVENTORY_SIZE() {
    if (!InventoryGridOverlay.__f_INVENTORY_SIZE_done) { InventoryGridOverlay.__f_INVENTORY_SIZE_done = true; InventoryGridOverlay.__f_INVENTORY_SIZE = 28; }
    return InventoryGridOverlay.__f_INVENTORY_SIZE;
  }
  static set INVENTORY_SIZE(v) { InventoryGridOverlay.__f_INVENTORY_SIZE = v; InventoryGridOverlay.__f_INVENTORY_SIZE_done = true; }
  static __f_DISTANCE_TO_ACTIVATE_HOVER_done = false;
  static get DISTANCE_TO_ACTIVATE_HOVER() {
    if (!InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER_done) { InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER_done = true; InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER = 5; }
    return InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER;
  }
  static set DISTANCE_TO_ACTIVATE_HOVER(v) { InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER = v; InventoryGridOverlay.__f_DISTANCE_TO_ACTIVATE_HOVER_done = true; }
  config;
  client;
  itemManager;
  initialMousePoint;
  hoverActive = false;

  static __ctorParams = {
    3: [{ type: "InventoryGridConfig", ctor: () => InventoryGridConfig }, { type: "Client" }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(config, client, itemManager) {
    super(...arguments);
    (this.itemManager = itemManager);
    (this.client = client);
    (this.config = config);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryGridOverlay.__clinitDone) return;
    InventoryGridOverlay.__clinitDone = true;
  }

  render(graphics) {
    let draggingWidget = this.client.getDraggedWidget();
    if ((draggingWidget == null))
    {
      (this.initialMousePoint = null);
      (this.hoverActive = false);
      return null;
    }
    draggingWidget.isIf3();
    if ((((draggingWidget.getId() != InterfaceID.Bankside.ITEMS) && (draggingWidget.getId() != InterfaceID.Bankside.WORNOPS)) && (draggingWidget.getId() != InterfaceID.Inventory.ITEMS)))
    {
      return null;
    }
    let inventoryWidget = draggingWidget.getParent();
    let mouse = this.client.getMouseCanvasPosition();
    let mousePoint = new Point(mouse.getX(), mouse.getY());
    let draggedItemIndex = draggingWidget.getIndex();
    let draggedItem = InventoryGridOverlay.getWidgetItem(inventoryWidget, draggedItemIndex);
    let initialBounds = draggedItem.getCanvasBounds(false);
    if ((this.initialMousePoint == null))
    {
      (this.initialMousePoint = mousePoint);
    }
    if ((((draggedItem.getId() == (-1)) || (!(this.client.getDragTime() > draggingWidget.getDragDeadTime()))) || ((!this.hoverActive) && (this.initialMousePoint.distance(mousePoint) < InventoryGridOverlay.DISTANCE_TO_ACTIVATE_HOVER))))
    {
      return null;
    }
    (this.hoverActive = true);
    for (let i = 0; (i < InventoryGridOverlay.INVENTORY_SIZE); (i++))
    {
      let targetWidgetItem = InventoryGridOverlay.getWidgetItem(inventoryWidget, i);
      let bounds = targetWidgetItem.getCanvasBounds(false);
      let inBounds = bounds.contains(mousePoint);
      if ((this.config.showItem() && inBounds))
      {
        this.drawItem(graphics, bounds, draggedItem);
        this.drawItem(graphics, initialBounds, targetWidgetItem);
      }
      if ((this.config.showHighlight() && inBounds))
      {
        graphics.setColor(this.config.highlightColor());
        graphics.fill(bounds);
      }
      else
      if (this.config.showGrid())
      {
        graphics.setColor(this.config.gridColor());
        graphics.fill(bounds);
      }
    }
    return null;
  }

  static getWidgetItem(parentWidget, idx) {
    InventoryGridOverlay.__clinit();
    parentWidget.isIf3();
    let wi = parentWidget.getChild(idx);
    return new WidgetItem(wi.getItemId(), wi.getItemQuantity(), wi.getBounds(), parentWidget, wi.getBounds());
  }

  drawItem(graphics, bounds, item) {
    if ((item.getId() == (-1)))
    {
      return;
    }
    let draggedItemImage = this.itemManager.getImage(item.getId(), item.getQuantity(), false);
    let x = ((bounds.getX()) | 0);
    let y = ((bounds.getY()) | 0);
    graphics.setComposite(AlphaComposite.SrcOver.derive(0.3));
    graphics.drawImage(draggedItemImage, x, y, null);
    graphics.setComposite(AlphaComposite.SrcOver);
  }

}

