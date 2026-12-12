import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImplingSpawn } from './ImplingSpawn.js';
import { ImplingsConfig } from './ImplingsConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { ImplingsPlugin } from './ImplingsPlugin.js';

export class ImplingsOverlay extends Overlay {
  static __f_PURO_PURO_done = false;
  static get PURO_PURO() {
    if (!ImplingsOverlay.__f_PURO_PURO_done) { ImplingsOverlay.__f_PURO_PURO_done = true; ImplingsOverlay.__f_PURO_PURO = ((40 << 8) | 67); }
    return ImplingsOverlay.__f_PURO_PURO;
  }
  static set PURO_PURO(v) { ImplingsOverlay.__f_PURO_PURO = v; ImplingsOverlay.__f_PURO_PURO_done = true; }
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "ImplingsConfig" }, { type: "ImplingsPlugin", ctor: () => ImplingsPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.config = config);
    (this.client = client);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ImplingsOverlay.__clinitDone) return;
    ImplingsOverlay.__clinitDone = true;
  }

  render(graphics) {
    let player = this.client.getLocalPlayer();
    if (((player == null) || (player.getWorldLocation().getRegionID() != ImplingsOverlay.PURO_PURO)))
    {
      return null;
    }
    if (this.config.showSpawn())
    {
      for (const spawn of ImplingSpawn.values())
      {
        if ((this.plugin.showImplingType(spawn.getType()) == ImplingsConfig.ImplingMode.NONE))
        {
          continue;
        }
        let impName = spawn.getType().getName();
        this.drawSpawn(graphics, spawn.getSpawnLocation(), impName, this.config.getSpawnColor());
      }
    }
    return null;
  }

  drawSpawn(graphics, point, text, color) {
    if ((point.distanceTo(this.client.getLocalPlayer().getWorldLocation()) >= 32))
    {
      return;
    }
    let localPoint = LocalPoint.fromWorld(this.client, point);
    if ((localPoint == null))
    {
      return;
    }
    let poly = Perspective.getCanvasTilePoly(this.client, localPoint);
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    let textPoint = Perspective.getCanvasTextLocation(this.client, graphics, localPoint, text, 0);
    if ((textPoint != null))
    {
      OverlayUtil.renderTextLocation(graphics, textPoint, text, color);
    }
  }

}

