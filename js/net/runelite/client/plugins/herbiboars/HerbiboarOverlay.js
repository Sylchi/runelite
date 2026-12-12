import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { TileObject } from '../../../api/TileObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { ColorUtil } from '../../util/ColorUtil.js';
import { HerbiboarConfig } from './HerbiboarConfig.js';
import { HerbiboarPlugin } from './HerbiboarPlugin.js';
import { TrailToSpot } from './TrailToSpot.js';

export class HerbiboarOverlay extends Overlay {
  plugin;
  config;

  static __ctorParams = {
    2: [{ type: "HerbiboarPlugin", ctor: () => HerbiboarPlugin }, { type: "HerbiboarConfig", ctor: () => HerbiboarConfig }],
  };

  constructor(plugin, config) {
    super(...arguments);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_SCENE);
    (this.plugin = plugin);
    (this.config = config);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HerbiboarOverlay.__clinitDone) return;
    HerbiboarOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.isInHerbiboarArea()))
    {
      return null;
    }
    let currentGroup = this.plugin.getCurrentGroup();
    let nextTrail = this.plugin.getNextTrail();
    let finishId = this.plugin.getFinishId();
    if ((this.config.isStartShown() && ((currentGroup == null) && (finishId == 0))))
    {
      this.plugin.getStarts().values().forEach((obj) => OverlayUtil.renderTileOverlay(graphics, obj, "", this.config.getStartColor()));
    }
    if (this.config.isTrailShown())
    {
      let shownTrailIds = this.plugin.getShownTrails();
      this.plugin.getTrails().values().forEach((x) => {
        let id = x.getId();
        if ((shownTrailIds.contains(id) && ((finishId > 0) || ((nextTrail != null) && (!nextTrail.getFootprintIds().contains(id))))))
        {
          OverlayUtil.renderTileOverlay(graphics, x, "", this.config.getTrailColor());
        }
});
    }
    if ((this.config.isObjectShown() && (!((finishId > 0) || (currentGroup == null)))))
    {
      let correct = Iterables.getLast(this.plugin.getCurrentPath()).getLocation();
      let object = this.plugin.getTrailObjects().get_(correct);
      this.drawObjectLocation(graphics, object, this.config.getObjectColor());
    }
    if ((this.config.isTunnelShown() && (finishId > 0)))
    {
      let finishLoc = this.plugin.getEndLocations().get_((finishId - 1));
      let object = this.plugin.getTunnels().get_(finishLoc);
      this.drawObjectLocation(graphics, object, this.config.getTunnelColor());
    }
    return null;
  }

  drawObjectLocation(graphics, object, color) {
    if ((object == null))
    {
      return;
    }
    if (this.config.showClickBoxes())
    {
      let clickbox = object.getClickbox();
      if ((clickbox != null))
      {
        let clickBoxColor = ColorUtil.colorWithAlpha(color, (Math.trunc(color.getAlpha() / 12)));
        graphics.setColor(color);
        graphics.draw(clickbox);
        graphics.setColor(clickBoxColor);
        graphics.fill(clickbox);
      }
    }
    else
    {
      OverlayUtil.renderTileOverlay(graphics, object, "", color);
    }
  }

}

