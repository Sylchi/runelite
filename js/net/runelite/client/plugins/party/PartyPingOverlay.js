import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { PartyTilePingData } from './data/PartyTilePingData.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';
import { PartyPlugin } from './PartyPlugin.js';

export class PartyPingOverlay extends Overlay {
  client;
  plugin;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "PartyPlugin", ctor: () => PartyPlugin }],
  };

  constructor(client, plugin) {
    super(...arguments);
    (this.client = client);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyPingOverlay.__clinitDone) return;
    PartyPingOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (__isEmpty(this.plugin.getPartyDataMap()))
    {
      return null;
    }
    {
      let iterator = this.plugin.getPendingTilePings().iterator();
      while (iterator.hasNext())
      {
        let next = iterator.next();
        if ((next.getAlpha() <= 0))
        {
          iterator.remove();
          continue;
        }
        this.renderPing(graphics, next);
        let elapsedTimeMillis = (Math.trunc((System.nanoTime() - next.getCreationTime()) / 1000000));
        next.setAlpha(((Math.max(0, (255 - (Math.trunc(elapsedTimeMillis / 4))))) | 0));
      }
    }
    return null;
  }

  renderPing(graphics, ping) {
    let localPoint = LocalPoint.fromWorld(this.client, ping.getPoint());
    if ((localPoint == null))
    {
      return;
    }
    let poly = Perspective.getCanvasTilePoly(this.client, localPoint);
    if ((poly == null))
    {
      return;
    }
    let color = new Color(ping.getColor().getRed(), ping.getColor().getGreen(), ping.getColor().getBlue(), ping.getAlpha());
    OverlayUtil.renderPolygon(graphics, poly, color);
  }

}

