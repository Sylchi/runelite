import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Player } from '../../../api/Player.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { Geometry } from '../../../api/geometry/Geometry.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { NpcAggroAreaConfig } from './NpcAggroAreaConfig.js';
import { NpcAggroAreaPlugin } from './NpcAggroAreaPlugin.js';

export class NpcAggroAreaOverlay extends Overlay {
  static __f_MAX_LOCAL_DRAW_LENGTH_done = false;
  static get MAX_LOCAL_DRAW_LENGTH() {
    if (!NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH_done) { NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH_done = true; NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH = (20 * Perspective.LOCAL_TILE_SIZE); }
    return NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH;
  }
  static set MAX_LOCAL_DRAW_LENGTH(v) { NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH = v; NpcAggroAreaOverlay.__f_MAX_LOCAL_DRAW_LENGTH_done = true; }
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "NpcAggroAreaConfig", ctor: () => NpcAggroAreaConfig }, { type: "NpcAggroAreaPlugin", ctor: () => NpcAggroAreaPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
    setLayer(OverlayLayer.ABOVE_SCENE);
    setPriority(PRIORITY_LOW);
    setPosition(OverlayPosition.DYNAMIC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcAggroAreaOverlay.__clinitDone) return;
    NpcAggroAreaOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.plugin.isActive()) || (this.plugin.getSafeCenters()[1] == null)))
    {
      return null;
    }
    let localPlayer = this.client.getLocalPlayer();
    if (((localPlayer.getHealthScale() == (-1)) && this.config.hideIfOutOfCombat()))
    {
      return null;
    }
    let lines = this.plugin.getLinesToDisplay()[this.client.getPlane()];
    if ((lines == null))
    {
      return null;
    }
    let outlineColor = this.config.unaggroAreaColor();
    if (((outlineColor == null) || ((this.plugin.getEndTime() != null) && Instant.now().isBefore(this.plugin.getEndTime()))))
    {
      (outlineColor = this.config.aggroAreaColor());
    }
    this.renderPath(graphics, lines, outlineColor);
    return null;
  }

  renderPath(graphics, path, color) {
    let playerLp = this.client.getLocalPlayer().getLocalLocation();
    let viewArea = new Rectangle((playerLp.getX() - NpcAggroAreaOverlay.MAX_LOCAL_DRAW_LENGTH), (playerLp.getY() - NpcAggroAreaOverlay.MAX_LOCAL_DRAW_LENGTH), (NpcAggroAreaOverlay.MAX_LOCAL_DRAW_LENGTH * 2), (NpcAggroAreaOverlay.MAX_LOCAL_DRAW_LENGTH * 2));
    graphics.setColor(color);
    graphics.setStroke(new BasicStroke(1));
    (path = Geometry.clipPath(path, viewArea));
    (path = Geometry.filterPath(path, (p1, p2) => ((Perspective.localToCanvas(this.client, new LocalPoint(((p1[0]) | 0), ((p1[1]) | 0)), this.client.getPlane()) != null) && (Perspective.localToCanvas(this.client, new LocalPoint(((p2[0]) | 0), ((p2[1]) | 0)), this.client.getPlane()) != null))));
    (path = Geometry.transformPath(path, (coords) => {
      let point = Perspective.localToCanvas(this.client, new LocalPoint(((coords[0]) | 0), ((coords[1]) | 0)), this.client.getPlane());
      (coords[0] = point.getX());
      (coords[1] = point.getY());
}));
    graphics.draw(path);
  }

}

