import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemIdentification } from './ItemIdentification.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../../../../tools/runtime/java/awt/Point.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { ItemManager } from '../../game/ItemManager.js';
import { FontManager } from '../../ui/FontManager.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { ItemIdentificationConfig } from './ItemIdentificationConfig.js';

export class ItemIdentificationOverlay extends WidgetItemOverlay {
  config;
  itemManager;

  static __ctorParams = {
    2: [{ type: "ItemIdentificationConfig", ctor: () => ItemIdentificationConfig }, { type: "ItemManager", ctor: () => ItemManager }],
  };

  constructor(config, itemManager) {
    super(...arguments);
    (this.config = config);
    (this.itemManager = itemManager);
    showOnInventory();
    showOnBank();
    showOnInterfaces(InterfaceID.DEATHKEEP, InterfaceID.GE_PRICECHECKER, InterfaceID.WILDERNESS_LOOTINGBAG, InterfaceID.HOSIDIUS_SEEDBOX, InterfaceID.MISC_COLLECTION);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemIdentificationOverlay.__clinitDone) return;
    ItemIdentificationOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    let iden = this.findItemIdentification(itemId);
    if (((iden == null) || (!iden.type.enabled.test(this.config))))
    {
      return;
    }
    graphics.setFont(FontManager.getRunescapeSmallFont());
    this.renderText(graphics, widgetItem.getCanvasBounds(), iden);
  }

  renderText(graphics, bounds, iden) {
    let textComponent = new TextComponent();
    textComponent.setPosition(new Point((bounds.x - 1), ((bounds.y + bounds.height) - 1)));
    textComponent.setColor(this.config.textColor());
    switch (this.config.identificationType()) {
      case (typeof SHORT === 'undefined' ? null : SHORT):
      case (typeof MEDIUM === 'undefined' ? null : MEDIUM):
    }
    textComponent.render(graphics);
  }

  findItemIdentification(itemID) {
    let realItemId = this.itemManager.canonicalize(itemID);
    return ItemIdentification.get_(realItemId);
  }

}

