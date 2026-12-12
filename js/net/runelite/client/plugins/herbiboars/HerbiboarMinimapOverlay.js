import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Point } from '../../../api/Point.js';
import { TileObject } from '../../../api/TileObject.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { HerbiboarConfig } from './HerbiboarConfig.js';
import { HerbiboarPlugin } from './HerbiboarPlugin.js';
import { TrailToSpot } from './TrailToSpot.js';

export class HerbiboarMinimapOverlay extends Overlay {
  plugin;
  config;

  static __ctorParams = {
    2: [{ type: "HerbiboarPlugin", ctor: () => HerbiboarPlugin }, { type: "HerbiboarConfig", ctor: () => HerbiboarConfig }],
  };

  constructor(plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarMinimapOverlay.__clinitDone) return;
    HerbiboarMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.config.isTrailShown()) || (!this.plugin.isInHerbiboarArea())))
    {
      return null;
    }
    let nextTrail = this.plugin.getNextTrail();
    let finishId = this.plugin.getFinishId();
    let shownTrailIds = this.plugin.getShownTrails();
    for (const tileObject of this.plugin.getTrails().values())
    {
      let id = tileObject.getId();
      let minimapLocation = tileObject.getMinimapLocation();
      if ((minimapLocation == null))
      {
        continue;
      }
      if ((shownTrailIds.contains(id) && ((finishId > 0) || ((nextTrail != null) && (!nextTrail.getFootprintIds().contains(id))))))
      {
        OverlayUtil.renderMinimapLocation(graphics, minimapLocation, this.config.getTrailColor());
      }
    }
    return null;
  }

}

