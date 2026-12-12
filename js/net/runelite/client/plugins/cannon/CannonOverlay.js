import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { Perspective } from '../../../api/Perspective.js';
import { LOCAL_TILE_SIZE } from '../../../api/Perspective.js';
import { Point } from '../../../api/Point.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { MAX_OVERLAY_DISTANCE } from './CannonPlugin.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { TextComponent } from '../../ui/overlay/components/TextComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CannonConfig } from './CannonConfig.js';
import { CannonPlugin } from './CannonPlugin.js';

export class CannonOverlay extends Overlay {
  client;
  config;
  plugin;
  textComponent = new TextComponent();

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "CannonConfig", ctor: () => CannonConfig }, { type: "CannonPlugin", ctor: () => CannonPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_MED);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonOverlay.__clinitDone) return;
    CannonOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((((!this.plugin.isCannonPlaced()) || (this.plugin.getCannonPosition() == null)) || (this.plugin.getCannonWorld() != this.client.getWorld())) || this.plugin.isCannonDecayed()))
    {
      return null;
    }
    let cannonLocation = this.plugin.getCannonPosition().toWorldPoint().dx(1).dy(1);
    let cannonPoint = LocalPoint.fromWorld(this.client, cannonLocation);
    if ((cannonPoint == null))
    {
      return null;
    }
    let localLocation = this.client.getLocalPlayer().getLocalLocation();
    if ((localLocation.distanceTo(cannonPoint) <= MAX_OVERLAY_DISTANCE))
    {
      let cannonLoc = Perspective.getCanvasTextLocation(this.client, graphics, cannonPoint, String.valueOf(this.plugin.getCballsLeft()), 150);
      if ((cannonLoc != null))
      {
        this.textComponent.setText(String.valueOf(this.plugin.getCballsLeft()));
        this.textComponent.setPosition(new java.awt.Point(cannonLoc.getX(), cannonLoc.getY()));
        this.textComponent.setColor(this.plugin.getStateColor());
        this.textComponent.render(graphics);
      }
      if (this.config.showDoubleHitSpot())
      {
        let color = this.config.highlightDoubleHitColor();
        this.drawDoubleHitSpots(graphics, cannonPoint, color);
      }
    }
    return null;
  }

  drawDoubleHitSpots(graphics, startTile, color) {
    for (let x = (-3); (x <= 3); (x++))
    {
      for (let y = (-3); (y <= 3); (y++))
      {
        if (((((y != 1) && (x != 1)) && (y != (-1))) && (x != (-1))))
        {
          continue;
        }
        if (((((y >= (-1)) && (y <= 1)) && (x >= (-1))) && (x <= 1)))
        {
          continue;
        }
        let xPos = (startTile.getX() - (x * LOCAL_TILE_SIZE));
        let yPos = (startTile.getY() - (y * LOCAL_TILE_SIZE));
        let marker = new LocalPoint(xPos, yPos);
        let poly = Perspective.getCanvasTilePoly(this.client, marker);
        if ((poly == null))
        {
          continue;
        }
        OverlayUtil.renderPolygon(graphics, poly, color);
      }
    }
  }

}

