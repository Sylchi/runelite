import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AbyssRifts } from './AbyssRifts.js';
import { RunecraftPlugin } from './RunecraftPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { RunecraftConfig } from './RunecraftConfig.js';

export class AbyssOverlay extends Overlay {
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "RunecraftPlugin", ctor: () => RunecraftPlugin }, { type: "RunecraftConfig", ctor: () => RunecraftConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AbyssOverlay.__clinitDone) return;
    AbyssOverlay.__clinitDone = true;
  }

  render(graphics) {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return null;
    }
    let region = player.getWorldLocation().getRegionID();
    let abyssObjects = this.plugin.getAbyssObjects();
    if (((((region != RunecraftPlugin.ABYSS_REGION) || __isEmpty(abyssObjects)) || (!this.config.showRifts())) || (!this.config.showClickBox())))
    {
      return null;
    }
    for (const object of abyssObjects)
    {
      this.renderRift(graphics, object);
    }
    return null;
  }

  renderRift(graphics, object) {
    let rift = AbyssRifts.getRift(object.getId());
    if (((rift == null) || (!rift.getConfigEnabled().test(this.config))))
    {
      return;
    }
    let mousePosition = this.client.getMouseCanvasPosition();
    let objectClickbox = object.getClickbox();
    if ((objectClickbox != null))
    {
      if (objectClickbox.contains(mousePosition.getX(), mousePosition.getY()))
      {
        graphics.setColor(Color.MAGENTA.darker());
      }
      else
      {
        graphics.setColor(Color.MAGENTA);
      }
      graphics.draw(objectClickbox);
      graphics.setColor(new Color(255, 0, 255, 20));
      graphics.fill(objectClickbox);
    }
  }

}

