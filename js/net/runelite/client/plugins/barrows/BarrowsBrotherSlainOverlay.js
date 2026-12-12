import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BarrowsBrothers } from './BarrowsBrothers.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { FontManager } from '../../ui/FontManager.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BarrowsPlugin } from './BarrowsPlugin.js';

export class BarrowsBrotherSlainOverlay extends OverlayPanel {
  static __f_REWARD_POTENTIAL_FORMATTER_done = false;
  static get REWARD_POTENTIAL_FORMATTER() {
    if (!BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER_done) { BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER_done = true; BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER = new DecimalFormat("##0.00%"); }
    return BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER;
  }
  static set REWARD_POTENTIAL_FORMATTER(v) { BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER = v; BarrowsBrotherSlainOverlay.__f_REWARD_POTENTIAL_FORMATTER_done = true; }
  client;

  static __ctorParams = {
    2: [{ type: "BarrowsPlugin", ctor: () => BarrowsPlugin }, { type: "Client" }],
  };

  constructor(plugin, client) {
    super(plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_LOW);
    (this.client = client);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Barrows overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (BarrowsBrotherSlainOverlay.__clinitDone) return;
    BarrowsBrotherSlainOverlay.__clinitDone = true;
  }

  render(graphics) {
    let barrowsBrothers = this.client.getWidget(InterfaceID.BarrowsOverlay.BROTHERS);
    if ((barrowsBrothers == null))
    {
      return null;
    }
    for (const brother of BarrowsBrothers.values())
    {
      let brotherSlain = (this.client.getVarbitValue(brother.getKilledVarbit()) > 0);
      let slain = (brotherSlain ? "✓" : "✗");
      panelComponent.getChildren().add(LineComponent.builder().left(brother.getName()).right(slain).rightFont(FontManager.getDefaultFont()).rightColor((brotherSlain ? Color.GREEN : Color.RED)).build());
    }
    let rewardPotential = rewardPotential();
    panelComponent.getChildren().add(LineComponent.builder().left("Potential").right(BarrowsBrotherSlainOverlay.REWARD_POTENTIAL_FORMATTER.format((Math.trunc(rewardPotential / 1012)))).rightColor((((rewardPotential >= 756) && (rewardPotential < 881)) ? Color.GREEN : ((rewardPotential < 631) ? Color.WHITE : Color.YELLOW))).build());
    return super.render(graphics);
  }

  rewardPotential() {
    let brothers = this.client.getVarbitValue(VarbitID.BARROWS_KILLED_AHRIM);
    this.client.getVarbitValue(VarbitID.BARROWS_KILLED_DHAROK);
    this.client.getVarbitValue(VarbitID.BARROWS_KILLED_GUTHAN);
    this.client.getVarbitValue(VarbitID.BARROWS_KILLED_KARIL);
    this.client.getVarbitValue(VarbitID.BARROWS_KILLED_TORAG);
    this.client.getVarbitValue(VarbitID.BARROWS_KILLED_VERAC);
    return (this.client.getVarbitValue(VarbitID.BARROWS_KILLED_MONSTER) + (brothers * 2));
  }

}

