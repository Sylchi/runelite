import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Rectangle } from '../../../../../../tools/runtime/java/awt/Rectangle.js';
import { Client } from '../../../api/Client.js';
import { Point } from '../../../api/Point.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Overlay } from '../../ui/overlay/Overlay.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { RunEnergyConfig } from './RunEnergyConfig.js';
import { RunEnergyPlugin } from './RunEnergyPlugin.js';

export class RunEnergyOverlay extends Overlay {
  plugin;
  client;
  config;
  tooltipManager;

  static __ctorParams = {
    4: [{ type: "RunEnergyPlugin", ctor: () => RunEnergyPlugin }, { type: "Client" }, { type: "RunEnergyConfig", ctor: () => RunEnergyConfig }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(plugin, client, config, tooltipManager) {
    super(...arguments);
    (this.plugin = plugin);
    (this.client = client);
    (this.config = config);
    (this.tooltipManager = tooltipManager);
    setPosition(OverlayPosition.DYNAMIC);
    setLayer(OverlayLayer.ABOVE_WIDGETS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunEnergyOverlay.__clinitDone) return;
    RunEnergyOverlay.__clinitDone = true;
  }

  render(graphics) {
    let runOrb = this.client.getWidget(InterfaceID.Orbs.RUNBUTTON);
    if (((runOrb == null) || runOrb.isHidden()))
    {
      (runOrb = this.client.getWidget(InterfaceID.OrbsNomap.RUNBUTTON));
    }
    if (((runOrb == null) || runOrb.isHidden()))
    {
      return null;
    }
    let bounds = runOrb.getBounds();
    if ((bounds.getX() <= 0))
    {
      return null;
    }
    let mousePosition = this.client.getMouseCanvasPosition();
    if (bounds.contains(mousePosition.getX(), mousePosition.getY()))
    {
      let sb = new StringBuilder();
      sb.append("Weight: ").append(this.client.getWeight()).append(" kg</br>");
      if (this.config.replaceOrbText())
      {
        sb.append("Run Energy: ").append((Math.trunc(this.client.getEnergy() / 100))).append(37);
      }
      else
      {
        sb.append("Run Time Remaining: ").append(this.plugin.getEstimatedRunTimeRemaining(false));
      }
      if ((((this.client.getVarbitValue(VarbitID.STAMINA_ACTIVE) == 0) && this.plugin.isRingOfEnduranceEquipped()) && (this.plugin.getRingOfEnduranceCharges() == null)))
      {
        sb.append("</br>Check your Ring of endurance to get the time remaining.");
      }
      let secondsUntil100 = this.plugin.getEstimatedRecoverTimeRemaining();
      if ((secondsUntil100 > 0))
      {
        let minutes = ((Math.floor((secondsUntil100 / 60))) | 0);
        let seconds = ((Math.floor((secondsUntil100 - (minutes * 60)))) | 0);
        sb.append("</br>").append("100% Energy In: ").append(minutes).append(58).append(StringUtils.leftPad(Integer.toString(seconds), 2, "0"));
      }
      this.tooltipManager.add(new Tooltip(sb.toString()));
    }
    return null;
  }

}

