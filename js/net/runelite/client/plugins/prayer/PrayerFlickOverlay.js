import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PrayerFlickLocation } from './PrayerFlickLocation.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { PrayerConfig } from './PrayerConfig.js';
import { PrayerPlugin } from './PrayerPlugin.js';

export class PrayerFlickOverlay extends Overlay {
  client;
  config;
  plugin;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "PrayerConfig", ctor: () => PrayerConfig }, { type: "PrayerPlugin", ctor: () => PrayerPlugin }],
  };

  constructor(client, config, plugin) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.client = client);
    (this.config = config);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerFlickOverlay.__clinitDone) return;
    PrayerFlickOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((((!this.plugin.isPrayersActive()) && (!this.config.prayerFlickAlwaysOn())) || __eq(this.config.prayerFlickLocation(), PrayerFlickLocation.NONE)) || __eq(this.config.prayerFlickLocation(), PrayerFlickLocation.PRAYER_BAR)))
    {
      return null;
    }
    let xpOrb = this.client.getWidget(InterfaceID.Orbs.PRAYERBUTTON);
    if (((xpOrb == null) || xpOrb.isHidden()))
    {
      (xpOrb = this.client.getWidget(InterfaceID.OrbsNomap.PRAYERBUTTON));
    }
    if (((xpOrb == null) || xpOrb.isHidden()))
    {
      return null;
    }
    let bounds = xpOrb.getBounds().getBounds2D();
    if ((bounds.getX() <= 0))
    {
      return null;
    }
    let orbInnerHeight = ((bounds.getHeight()) | 0);
    let orbInnerWidth = orbInnerHeight;
    let orbInnerX = (((bounds.getX() + 24)) | 0);
    let orbInnerY = (((bounds.getY() - 1)) | 0);
    let t = this.plugin.getTickProgress();
    let xOffset = ((((((-Math.cos(t)) * orbInnerWidth) / 2)) | 0) + (Math.trunc(orbInnerWidth / 2)));
    let indicatorHeight = (((Math.sin(t) * orbInnerHeight)) | 0);
    let yOffset = ((Math.trunc(orbInnerHeight / 2)) - (Math.trunc(indicatorHeight / 2)));
    graphics.setColor(this.config.prayerFlickColor());
    graphics.fillRect((orbInnerX + xOffset), (orbInnerY + yOffset), 1, indicatorHeight);
    return null;
  }

}

