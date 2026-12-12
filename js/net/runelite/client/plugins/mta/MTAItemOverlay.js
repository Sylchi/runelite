import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { WidgetItem } from '../../../api/widgets/WidgetItem.js';
import { WidgetItemOverlay } from '../../ui/overlay/WidgetItemOverlay.js';
import { MTAPlugin } from './MTAPlugin.js';
import { MTARoom } from './MTARoom.js';

export class MTAItemOverlay extends WidgetItemOverlay {
  plugin;

  static __ctorParams = {
    1: [{ type: "MTAPlugin", ctor: () => MTAPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    (this.plugin = plugin);
    showOnInventory();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MTAItemOverlay.__clinitDone) return;
    MTAItemOverlay.__clinitDone = true;
  }

  renderItemOverlay(graphics, itemId, widgetItem) {
    for (const room of this.plugin.getRooms())
    {
      if (room.inside())
      {
        room.renderItemOverlay(graphics, itemId, widgetItem);
      }
    }
  }

}

