import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Tag } from './Tag.js';
import { CacheBuilder } from '../../../../../../tools/runtime/com/google/common/cache/CacheBuilder.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { ItemManager } from '../../game/ItemManager.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { ImageUtil } from '../../util/ImageUtil.js';
import { InventoryTagsConfig } from './InventoryTagsConfig.js';
import { InventoryTagsPlugin } from './InventoryTagsPlugin.js';

export class InventoryTagsOverlay extends WidgetItemOverlay {
  itemManager;
  plugin;
  config;
  fillCache;
  tagCache;
  NONE = new Tag();

  static __ctorParams = {
    3: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "InventoryTagsPlugin", ctor: () => InventoryTagsPlugin }, { type: "InventoryTagsConfig", ctor: () => InventoryTagsConfig }],
  };

  constructor(itemManager, plugin, config) {
    super(...arguments);
    (this.itemManager = itemManager);
    (this.plugin = plugin);
    (this.config = config);
    showOnEquipment();
    showOnInventory();
    showOnInterfaces(InterfaceID.RAIDS_STORAGE_SIDE, InterfaceID.RAIDS_STORAGE_PRIVATE, InterfaceID.RAIDS_STORAGE_SHARED, InterfaceID.GRAVESTONE_GENERIC);
    (this.fillCache = CacheBuilder.newBuilder().concurrencyLevel(1).maximumSize(32).build());
    (this.tagCache = CacheBuilder.newBuilder().concurrencyLevel(1).maximumSize(39).build());
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryTagsOverlay.__clinitDone) return;
    InventoryTagsOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    let tag = this.getTag(itemId);
    if (((tag == null) || (tag.color == null)))
    {
      return;
    }
    let color = tag.color;
    let bounds = widgetItem.getCanvasBounds();
    if (this.config.showTagOutline())
    {
      let outline = this.itemManager.getItemOutline(itemId, widgetItem.getQuantity(), color);
      graphics.drawImage(outline, ((bounds.getX()) | 0), ((bounds.getY()) | 0), null);
    }
    if (this.config.showTagFill())
    {
      let image = this.getFillImage(color, widgetItem.getId(), widgetItem.getQuantity());
      graphics.drawImage(image, ((bounds.getX()) | 0), ((bounds.getY()) | 0), null);
    }
    if (this.config.showTagUnderline())
    {
      let heightOffSet = ((((bounds.getY()) | 0) + ((bounds.getHeight()) | 0)) + 2);
      graphics.setColor(color);
      graphics.drawLine(((bounds.getX()) | 0), heightOffSet, (((bounds.getX()) | 0) + ((bounds.getWidth()) | 0)), heightOffSet);
    }
  }

  getTag(itemId) {
    let tag = this.tagCache.getIfPresent(itemId);
    if ((tag == null))
    {
      (tag = this.plugin.getTag(itemId));
      if ((tag == null))
      {
        this.tagCache.put(itemId, this.NONE);
        return null;
      }
      if ((tag == this.NONE))
      {
        return null;
      }
      this.tagCache.put(itemId, tag);
    }
    return tag;
  }

  getFillImage(color, itemId, qty) {
    let key = ((itemId << 32) | qty);
    let image = this.fillCache.getIfPresent(key);
    if ((image == null))
    {
      let fillColor = ColorUtil.colorWithAlpha(color, this.config.fillOpacity());
      (image = ImageUtil.fillImage(this.itemManager.getImage(itemId, qty, false), fillColor));
      this.fillCache.put(key, image);
    }
    return image;
  }

  invalidateCache() {
    this.fillCache.invalidateAll();
    this.tagCache.invalidateAll();
  }

}

