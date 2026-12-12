import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { JLabel } from '../../../../../../tools/runtime/javax/swing/JLabel.js';
import { JPanel } from '../../../../../../tools/runtime/javax/swing/JPanel.js';
import { Constants } from '../../../api/Constants.js';
import { Item } from '../../../api/Item.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { FontManager } from '../../ui/FontManager.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { InventoryItem } from './InventoryItem.js';

export class InventoryDeltaPanel extends JPanel {
  static __f_COMMA_FORMAT_done = false;
  static get COMMA_FORMAT() {
    if (!InventoryDeltaPanel.__f_COMMA_FORMAT_done) { InventoryDeltaPanel.__f_COMMA_FORMAT_done = true; InventoryDeltaPanel.__f_COMMA_FORMAT = new DecimalFormat("#,###"); }
    return InventoryDeltaPanel.__f_COMMA_FORMAT;
  }
  static set COMMA_FORMAT(v) { InventoryDeltaPanel.__f_COMMA_FORMAT = v; InventoryDeltaPanel.__f_COMMA_FORMAT_done = true; }
  static __f_ITEM_SIZE_done = false;
  static get ITEM_SIZE() {
    if (!InventoryDeltaPanel.__f_ITEM_SIZE_done) { InventoryDeltaPanel.__f_ITEM_SIZE_done = true; InventoryDeltaPanel.__f_ITEM_SIZE = new Dimension((Constants.ITEM_SPRITE_WIDTH + 4), Constants.ITEM_SPRITE_HEIGHT); }
    return InventoryDeltaPanel.__f_ITEM_SIZE;
  }
  static set ITEM_SIZE(v) { InventoryDeltaPanel.__f_ITEM_SIZE = v; InventoryDeltaPanel.__f_ITEM_SIZE_done = true; }
  itemManager;
  addedGrid = new JPanel();
  removedGrid = new JPanel();
  currentGrid = new JPanel();

  static __ctorParams = {
    1: [{ type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(itemManager) {
    super(...arguments);
    (this.itemManager = itemManager);
    setLayout(new BoxLayout(this, BoxLayout.PAGE_AXIS));
    let border = new EmptyBorder(2, 2, 2, 2);
    setBorder(border);
    this.addedGrid.setBorder(border);
    this.removedGrid.setBorder(border);
    this.currentGrid.setBorder(border);
    let layout = new GridLayout(0, 1, 1, 1);
    this.addedGrid.setLayout(layout);
    this.removedGrid.setLayout(layout);
    this.currentGrid.setLayout(layout);
    addComponentListener(new (class extends ComponentAdapter { componentResized(componentEvent) {
      let cols = Math.max((Math.trunc((getWidth() - 4) / (InventoryDeltaPanel.ITEM_SIZE.width + 1))), 1);
      let layout = new GridLayout(0, cols, 1, 1);
      this.addedGrid.setLayout(layout);
      this.removedGrid.setLayout(layout);
      this.currentGrid.setLayout(layout);
}
 })());
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryDeltaPanel.__clinitDone) return;
    InventoryDeltaPanel.__clinitDone = true;
  }

  clear() {
    this.addedGrid.removeAll();
    this.removedGrid.removeAll();
    this.currentGrid.removeAll();
    removeAll();
    revalidate();
    repaint();
  }

  displayItems(items, added, removed) {
    this.clear();
    if (((added != null) && (added.length > 0)))
    {
      let label = new JLabel("Items Added:", JLabel.CENTER);
      label.setAlignmentX(JLabel.CENTER_ALIGNMENT);
      add(label);
      add(this.addedGrid);
      for (const item of added)
      {
        this.addItemToPanel(item, this.addedGrid).setBackground(new Color(0, 100, 0));
      }
    }
    if (((removed != null) && (removed.length > 0)))
    {
      let label = new JLabel("Items Removed:", JLabel.CENTER);
      label.setAlignmentX(JLabel.CENTER_ALIGNMENT);
      add(label);
      add(this.removedGrid);
      for (const item of removed)
      {
        this.addItemToPanel(item, this.removedGrid).setBackground(new Color(120, 0, 0));
      }
    }
    let label = new JLabel("Items in Inventory:", JLabel.CENTER);
    label.setAlignmentX(JLabel.CENTER_ALIGNMENT);
    add(label);
    add(this.currentGrid);
    for (const item of items)
    {
      let gridItem = this.addItemToPanel(item, this.currentGrid);
      gridItem.addMouseListener(new (class extends MouseAdapter { mouseEntered(e) {
        let label = e.getSource();
        label.setBackground(ColorScheme.DARKER_GRAY_HOVER_COLOR);
}
mouseExited(e) {
        let label = e.getSource();
        label.setBackground(ColorScheme.DARKER_GRAY_COLOR);
}
 })());
      gridItem.setToolTipText((((((((("<html>Name: " + item.getName()) + "<br/>Item ID: ") + item.getItem().getId()) + "<br/>Quantity: ") + InventoryDeltaPanel.COMMA_FORMAT.format(item.getItem().getQuantity())) + "<br/>Slot: ") + item.getSlot()) + "</html>"));
    }
    revalidate();
    repaint();
  }

  addItemToPanel(inventoryItem, panel) {
    let gridItem = new JLabel();
    gridItem.setOpaque(true);
    gridItem.setPreferredSize(InventoryDeltaPanel.ITEM_SIZE);
    gridItem.setVerticalAlignment(SwingConstants.CENTER);
    gridItem.setHorizontalAlignment(SwingConstants.CENTER);
    gridItem.setFont(FontManager.getRunescapeSmallFont());
    let item = inventoryItem.getItem();
    if ((item.getId() == (-1)))
    {
      gridItem.setText("EMPTY");
    }
    else
    {
      this.itemManager.getImage(item.getId(), item.getQuantity(), (item.getQuantity() > 1)).addTo(gridItem);
      gridItem.setToolTipText((((((("<html>Name: " + inventoryItem.getName()) + "<br/>Item ID: ") + item.getId()) + "<br/>Quantity: ") + InventoryDeltaPanel.COMMA_FORMAT.format(item.getQuantity())) + "</html>"));
    }
    panel.add(gridItem);
    return gridItem;
  }

  getPreferredScrollableViewportSize() {
    return null;
  }

  getScrollableUnitIncrement(visibleRect, orientation, direction) {
    return (1 + ((orientation == SwingConstants.VERTICAL) ? InventoryDeltaPanel.ITEM_SIZE.height : InventoryDeltaPanel.ITEM_SIZE.width));
  }

  getScrollableBlockIncrement(visibleRect, orientation, direction) {
    return (1 + ((orientation == SwingConstants.VERTICAL) ? InventoryDeltaPanel.ITEM_SIZE.height : InventoryDeltaPanel.ITEM_SIZE.width));
  }

  getScrollableTracksViewportWidth() {
    return true;
  }

  getScrollableTracksViewportHeight() {
    return false;
  }

}

