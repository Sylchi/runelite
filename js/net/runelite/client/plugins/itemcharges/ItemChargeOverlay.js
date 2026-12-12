import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemWithCharge } from './ItemWithCharge.js';
import { ItemWithConfig } from './ItemWithConfig.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { FontManager } from '../../ui/FontManager.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ItemChargeConfig } from './ItemChargeConfig.js';
import { ItemChargePlugin } from './ItemChargePlugin.js';
import { ItemChargeType } from './ItemChargeType.js';

export class ItemChargeOverlay extends WidgetItemOverlay {
  itemChargePlugin;
  config;

  static __ctorParams = {
    2: [{ type: "ItemChargePlugin", ctor: () => ItemChargePlugin }, { type: "ItemChargeConfig", ctor: () => ItemChargeConfig }],
  };

  constructor(itemChargePlugin, config) {
    super(...arguments);
    (this.itemChargePlugin = itemChargePlugin);
    (this.config = config);
    showOnInventory();
    showOnEquipment();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemChargeOverlay.__clinitDone) return;
    ItemChargeOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    let charges;
    let itemWithConfig = ItemWithConfig.findItem(itemId);
    if ((itemWithConfig != null))
    {
      if ((!itemWithConfig.getType().getEnabled().test(this.config)))
      {
        return;
      }
      (charges = this.itemChargePlugin.getItemCharges(itemWithConfig.getConfigKey()));
    }
    else
    {
      let chargeItem = ItemWithCharge.findItem(itemId);
      if ((chargeItem == null))
      {
        return;
      }
      let type = chargeItem.getType();
      if ((!type.getEnabled().test(this.config)))
      {
        return;
      }
      (charges = chargeItem.getCharges());
    }
    graphics.setFont(FontManager.getRunescapeSmallFont());
    let bounds = widgetItem.getCanvasBounds();
    let textComponent = new TextComponent();
    textComponent.setPosition(new Point((bounds.x - 1), (bounds.y + 15)));
    textComponent.setText(((charges < 0) ? "?" : String.valueOf(charges)));
    textComponent.setColor(this.itemChargePlugin.getColor(charges));
    textComponent.render(graphics);
  }

}

