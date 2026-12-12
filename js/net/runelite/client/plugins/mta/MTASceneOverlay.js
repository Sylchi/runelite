import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { FontManager } from '../../ui/FontManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { MTAPlugin } from './MTAPlugin.js';
import { MTARoom } from './MTARoom.js';

export class MTASceneOverlay extends Overlay {
  plugin;

  static __ctorParams = {
    1: [{ type: "MTAPlugin", ctor: () => MTAPlugin }],
  };

  constructor(plugin) {
    super(...arguments);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MTASceneOverlay.__clinitDone) return;
    MTASceneOverlay.__clinitDone = true;
  }

  render(graphics) {
    for (const room of this.plugin.getRooms())
    {
      if (room.inside())
      {
        graphics.setFont(FontManager.getRunescapeFont());
        room.under(graphics);
      }
    }
    return null;
  }

}

