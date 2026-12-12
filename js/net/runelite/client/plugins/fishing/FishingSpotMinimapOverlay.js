import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { NPC } from '../../../api/NPC.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { FishingSpot } from '../../game/FishingSpot.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { FishingConfig } from './FishingConfig.js';
import { FishingPlugin } from './FishingPlugin.js';

export class FishingSpotMinimapOverlay extends Overlay {
  plugin;
  config;
  hidden;

  static __fieldAnns = {
    hidden: { type: "boolean", anns: ["Setter(AccessLevel.PACKAGE)"] },
  };

  static __ctorParams = {
    2: [{ type: "FishingPlugin", ctor: () => FishingPlugin }, { type: "FishingConfig", ctor: () => FishingConfig }],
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
    if (FishingSpotMinimapOverlay.__clinitDone) return;
    FishingSpotMinimapOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (this.hidden)
    {
      return null;
    }
    for (const npc of this.plugin.getFishingSpots())
    {
      let spot = FishingSpot.findSpot(npc.getId());
      if ((spot == null))
      {
        continue;
      }
      if (((this.config.onlyCurrentSpot() && (this.plugin.getCurrentSpot() != null)) && (this.plugin.getCurrentSpot() != spot)))
      {
        continue;
      }
      let color = ((npc.getGraphic() == SpotanimID.MINNOW_FISHING_FLYINGFISH) ? this.config.getMinnowsOverlayColor() : ((npc.getId() == NpcID.TEMPOROSS_HARPOONFISH_FISHINGSPOT_SPECIAL) ? this.config.getHarpoonfishOverlayColor() : this.config.getOverlayColor()));
      let minimapLocation = npc.getMinimapLocation();
      if ((minimapLocation != null))
      {
        OverlayUtil.renderMinimapLocation(graphics, minimapLocation, color.darker());
      }
    }
    return null;
  }

}

