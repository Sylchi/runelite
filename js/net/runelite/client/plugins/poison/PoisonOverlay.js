import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { PoisonPlugin } from './PoisonPlugin.js';

export class PoisonOverlay extends Overlay {
  plugin;
  client;
  tooltipManager;

  static __ctorParams = {
    3: [{ type: "PoisonPlugin", ctor: () => PoisonPlugin }, { type: "Client" }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(plugin, client, tooltipManager) {
    super(...arguments);
    (this.plugin = plugin);
    (this.client = client);
    (this.tooltipManager = tooltipManager);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PoisonOverlay.__clinitDone) return;
    PoisonOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.plugin.getLastDamage() <= 0))
    {
      return null;
    }
    let healthOrb = this.client.getWidget(InterfaceID.Orbs.ORB_HEALTH);
    if (((healthOrb == null) || healthOrb.isHidden()))
    {
      (healthOrb = this.client.getWidget(InterfaceID.OrbsNomap.ORB_HEALTH));
    }
    if (((healthOrb == null) || healthOrb.isHidden()))
    {
      return null;
    }
    let bounds = healthOrb.getBounds();
    if ((bounds.getX() <= 0))
    {
      return null;
    }
    let mousePosition = this.client.getMouseCanvasPosition();
    if (bounds.contains(mousePosition.getX(), mousePosition.getY()))
    {
      this.tooltipManager.add(new Tooltip(this.plugin.createTooltip()));
    }
    return null;
  }

}

