import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Overlay } from './Overlay.js';
import { OverlayLayer } from './OverlayLayer.js';
import { OverlayPosition } from './OverlayPosition.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { IllegalStateException } from '../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { OverlayManager } from './OverlayManager.js';

export class WidgetItemOverlay extends Overlay {
  overlayManager;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Setter(AccessLevel.PACKAGE)"], ctor: () => OverlayManager },
  };

  static __ctorParams = {
    0: [],
  };

  constructor() {
    super(...arguments);
    super.setPosition(OverlayPosition.DYNAMIC);
    super.setPriority(PRIORITY_LOW);
    super.setLayer(OverlayLayer.MANUAL);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WidgetItemOverlay.__clinitDone) return;
    WidgetItemOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
  }

  render(graphics) {
    let widgetItems = this.overlayManager.getWidgetItems();
    let originalClipBounds = graphics.getClipBounds();
    let curClipParent = null;
    for (const widgetItem of widgetItems)
    {
      let widget = widgetItem.getWidget();
      let parent = widget.getParent();
      let parentBounds = parent.getBounds();
      let itemCanvasBounds = widgetItem.getCanvasBounds();
      let dragging = (widgetItem.getDraggingCanvasBounds() != null);
      let shouldClip;
      if (dragging)
      {
        (shouldClip = (itemCanvasBounds.x < parentBounds.x));
        (shouldClip |= ((itemCanvasBounds.x + itemCanvasBounds.width) >= (parentBounds.x + parentBounds.width)));
        (shouldClip |= (itemCanvasBounds.y < parentBounds.y));
        (shouldClip |= ((itemCanvasBounds.y + itemCanvasBounds.height) >= (parentBounds.y + parentBounds.height)));
      }
      else
      {
        (shouldClip = ((itemCanvasBounds.y < parentBounds.y) && ((itemCanvasBounds.y + itemCanvasBounds.height) >= parentBounds.y)));
        (shouldClip |= ((itemCanvasBounds.y < (parentBounds.y + parentBounds.height)) && ((itemCanvasBounds.y + itemCanvasBounds.height) >= (parentBounds.y + parentBounds.height))));
        (shouldClip |= ((itemCanvasBounds.x < parentBounds.x) && ((itemCanvasBounds.x + itemCanvasBounds.width) >= parentBounds.x)));
        (shouldClip |= ((itemCanvasBounds.x < (parentBounds.x + parentBounds.width)) && ((itemCanvasBounds.x + itemCanvasBounds.width) >= (parentBounds.x + parentBounds.width))));
      }
      if (shouldClip)
      {
        if ((curClipParent != parent))
        {
          graphics.setClip(parentBounds);
          (curClipParent = parent);
        }
      }
      else
      if (((curClipParent != null) && (curClipParent != parent)))
      {
        graphics.setClip(originalClipBounds);
        (curClipParent = null);
      }
      this.renderItemOverlay(graphics, widgetItem.getId(), widgetItem);
    }
    return null;
  }

  showOnInventory() {
    this.showOnInterfaces(InterfaceID.BANK_DEPOSITBOX, InterfaceID.BANKSIDE, InterfaceID.SHOPSIDE, InterfaceID.GE_OFFERS_SIDE, InterfaceID.GE_PRICECHECKER_SIDE, InterfaceID.EQUIPMENT_SIDE, InterfaceID.INVENTORY, InterfaceID.SEED_VAULT_DEPOSIT, InterfaceID.TRADEMAIN, InterfaceID.TRADESIDE, InterfaceID.POH_COSTUMES_SIDE);
  }

  showOnBank() {
    drawAfterLayer(InterfaceID.Bankmain.ITEMS);
    drawAfterLayer(InterfaceID.SharedBank.ITEMS);
  }

  showOnEquipment() {
    this.showOnInterfaces(InterfaceID.WORNITEMS);
  }

  showOnInterfaces(ids) {
    Arrays.stream(ids).forEach(__mref(this, "drawAfterInterface"));
  }

  setPosition(position) {
    throw new IllegalStateException();
  }

  setLayer(layer) {
    throw new IllegalStateException();
  }

}

