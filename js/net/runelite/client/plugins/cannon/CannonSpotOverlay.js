import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { MAX_OVERLAY_DISTANCE } from './CannonPlugin.js';
import { CannonConfig } from './CannonConfig.js';
import { CannonPlugin } from './CannonPlugin.js';

export class CannonSpotOverlay extends Overlay {
  client;
  plugin;
  config;
  itemManager;
  hidden;

  static __fieldAnns = {
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    hidden: { type: "boolean", anns: ["Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "CannonPlugin", ctor: () => CannonPlugin }, { type: "CannonConfig", ctor: () => CannonConfig }],
  };

  constructor(client, plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonSpotOverlay.__clinitDone) return;
    CannonSpotOverlay.__clinitDone = true;
  }

  render(graphics) {
    let spotPoints = this.plugin.getSpotPoints();
    if ((((this.hidden || __isEmpty(spotPoints)) || (!this.config.showCannonSpots())) || this.plugin.isCannonPlaced()))
    {
      return null;
    }
    for (const spot of spotPoints)
    {
      if ((spot.getPlane() != this.client.getPlane()))
      {
        continue;
      }
      let spotPoint = LocalPoint.fromWorld(this.client, spot);
      let localLocation = this.client.getLocalPlayer().getLocalLocation();
      if (((spotPoint != null) && (localLocation.distanceTo(spotPoint) <= MAX_OVERLAY_DISTANCE)))
      {
        this.renderCannonSpot(graphics, this.client, spotPoint, this.itemManager.getImage(ItemID.MCANNONBALL), Color.RED);
      }
    }
    return null;
  }

  renderCannonSpot(graphics, client, point, image, color) {
    let poly = Perspective.getCanvasTilePoly(client, point);
    if ((poly != null))
    {
      OverlayUtil.renderPolygon(graphics, poly, color);
    }
    let imageLoc = Perspective.getCanvasImageLocation(client, point, image, 0);
    if ((imageLoc != null))
    {
      OverlayUtil.renderImageLocation(graphics, imageLoc, image);
    }
  }

}

