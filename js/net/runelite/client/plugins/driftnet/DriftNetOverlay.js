import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { GameObject } from '../../../api/GameObject.js';
import { NPC } from '../../../api/NPC.js';
import { Point } from '../../../api/Point.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { OverlayUtil } from '../../ui/overlay/OverlayUtil.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DriftNet } from './DriftNet.js';
import { DriftNetConfig } from './DriftNetConfig.js';
import { DriftNetPlugin } from './DriftNetPlugin.js';

export class DriftNetOverlay extends Overlay {
  config;
  plugin;

  static __ctorParams = {
    2: [{ type: "DriftNetConfig", ctor: () => DriftNetConfig }, { type: "DriftNetPlugin", ctor: () => DriftNetPlugin }],
  };

  constructor(config, plugin) {
    super(...arguments);
    (this.config = config);
    (this.plugin = plugin);
    setPosition(OverlayPosition.DYNAMIC);
    setPriority(PRIORITY_LOW);
    setLayer(OverlayLayer.ABOVE_SCENE);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DriftNetOverlay.__clinitDone) return;
    DriftNetOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((!this.plugin.isInDriftNetArea()))
    {
      return null;
    }
    if (this.config.highlightUntaggedFish())
    {
      this.renderFish(graphics);
    }
    if (this.config.showNetStatus())
    {
      this.renderNets(graphics);
    }
    if (this.config.tagAnnetteWhenNoNets())
    {
      this.renderAnnette(graphics);
    }
    return null;
  }

  renderFish(graphics) {
    for (const fish of this.plugin.getFish())
    {
      if ((!this.plugin.getTaggedFish().containsKey(fish)))
      {
        OverlayUtil.renderActorOverlay(graphics, fish, "", this.config.untaggedFishColor());
      }
    }
  }

  renderNets(graphics) {
    for (const net of this.plugin.getNETS())
    {
      let polygon = net.getNet().getConvexHull();
      if ((polygon != null))
      {
        OverlayUtil.renderPolygon(graphics, polygon, net.getStatus().getColor());
      }
      let text = net.getFormattedCountText();
      let textLocation = net.getNet().getCanvasTextLocation(graphics, text, 0);
      if ((textLocation != null))
      {
        OverlayUtil.renderTextLocation(graphics, textLocation, text, this.config.countColor());
      }
    }
  }

  renderAnnette(graphics) {
    let annette = this.plugin.getAnnette();
    if (((annette != null) && (!this.plugin.isDriftNetsInInventory())))
    {
      OverlayUtil.renderPolygon(graphics, annette.getConvexHull(), this.config.annetteTagColor());
    }
  }

}

