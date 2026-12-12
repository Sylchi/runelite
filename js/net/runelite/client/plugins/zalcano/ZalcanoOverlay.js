import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GraphicsObject } from '../../../api/GraphicsObject.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ZalcanoPlugin } from './ZalcanoPlugin.js';

export class ZalcanoOverlay extends Overlay {
  client;
  zalcanoPlugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "ZalcanoPlugin", ctor: () => ZalcanoPlugin }],
  };

  constructor(client, zalcanoPlugin) {
    super(...arguments);
    (this.client = client);
    (this.zalcanoPlugin = zalcanoPlugin);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPriority(PRIORITY_MED);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ZalcanoOverlay.__clinitDone) return;
    ZalcanoOverlay.__clinitDone = true;
  }

  render(graphics) {
    let rocks = this.zalcanoPlugin.getRocks();
    if ((!__isEmpty(rocks)))
    {
      rocks.removeIf(__mref(GraphicsObject, "finished"));
      for (const graphicsObject of rocks)
      {
        let localPlayer = this.client.getLocalPlayer();
        let graphicsObjectLocation = graphicsObject.getLocation();
        let polygon = Perspective.getCanvasTilePoly(this.client, graphicsObjectLocation);
        if ((polygon != null))
        {
          OverlayUtil.renderPolygon(graphics, polygon, (__eq(localPlayer.getLocalLocation(), graphicsObjectLocation) ? Color.RED : Color.ORANGE));
        }
      }
    }
    let targetedGlowingRock = this.zalcanoPlugin.getTargetedGlowingRock();
    if (((targetedGlowingRock != null) && (this.client.getGameCycle() < this.zalcanoPlugin.getTargetedGlowingRockEndCycle())))
    {
      let polygon = Perspective.getCanvasTileAreaPoly(this.client, targetedGlowingRock, 3);
      if ((polygon != null))
      {
        OverlayUtil.renderPolygon(graphics, polygon, Color.RED);
      }
    }
    return null;
  }

}

