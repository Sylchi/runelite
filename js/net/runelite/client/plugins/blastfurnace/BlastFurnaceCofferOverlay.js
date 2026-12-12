import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { BlastFurnaceConfig } from './BlastFurnaceConfig.js';
import { BlastFurnacePlugin } from './BlastFurnacePlugin.js';

export class BlastFurnaceCofferOverlay extends OverlayPanel {
  static __f_COST_PER_HOUR_done = false;
  static get COST_PER_HOUR() {
    if (!BlastFurnaceCofferOverlay.__f_COST_PER_HOUR_done) { BlastFurnaceCofferOverlay.__f_COST_PER_HOUR_done = true; BlastFurnaceCofferOverlay.__f_COST_PER_HOUR = 72000; }
    return BlastFurnaceCofferOverlay.__f_COST_PER_HOUR;
  }
  static set COST_PER_HOUR(v) { BlastFurnaceCofferOverlay.__f_COST_PER_HOUR = v; BlastFurnaceCofferOverlay.__f_COST_PER_HOUR_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "BlastFurnacePlugin", ctor: () => BlastFurnacePlugin }, { type: "BlastFurnaceConfig", ctor: () => BlastFurnaceConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Coffer overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastFurnaceCofferOverlay.__clinitDone) return;
    BlastFurnaceCofferOverlay.__clinitDone = true;
  }

  render(graphics) {
    if ((this.plugin.getConveyorBelt() == null))
    {
      return null;
    }
    let sack = this.client.getWidget(InterfaceID.BlastFurnaceHud.DISPLAY);
    if ((sack != null))
    {
      let coffer = this.client.getVarbitValue(VarbitID.BLAST_FURNACE_COFFER);
      sack.setHidden(true);
      panelComponent.getChildren().add(LineComponent.builder().left("Coffer:").right((QuantityFormatter.quantityToStackSize(coffer) + " gp")).build());
      if (this.config.showCofferTime())
      {
        let millis = ((((Math.trunc(coffer / BlastFurnaceCofferOverlay.COST_PER_HOUR)) * 60) * 60) * 1000);
        panelComponent.getChildren().add(LineComponent.builder().left("Time:").right(formatDuration(millis, "H'h' m'm' s's'", true)).build());
      }
    }
    return super.render(graphics);
  }

}

