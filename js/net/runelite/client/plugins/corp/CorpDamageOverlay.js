import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { OverlayLayer } from '../../ui/overlay/OverlayLayer.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentConstants } from '../../ui/overlay/components/ComponentConstants.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CorpConfig } from './CorpConfig.js';
import { CorpPlugin } from './CorpPlugin.js';

export class CorpDamageOverlay extends OverlayPanel {
  client;
  corpPlugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "CorpPlugin", ctor: () => CorpPlugin }, { type: "CorpConfig", ctor: () => CorpConfig }],
  };

  constructor(client, corpPlugin, config) {
    super(this.corpPlugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setLayer(OverlayLayer.UNDER_WIDGETS);
    setPriority(PRIORITY_LOW);
    (this.client = client);
    (this.corpPlugin = corpPlugin);
    (this.config = config);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Corp overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (CorpDamageOverlay.__clinitDone) return;
    CorpDamageOverlay.__clinitDone = true;
  }

  render(graphics) {
    let damageWidget = this.client.getWidget(InterfaceID.CORP_BEAST, 0);
    if ((damageWidget != null))
    {
      damageWidget.setHidden(true);
    }
    let corp = this.corpPlugin.getCorp();
    if ((corp == null))
    {
      return null;
    }
    let myDamage = this.client.getVarbitValue(VarbitID.CORP_BEAST_DAMAGE);
    let totalDamage = this.corpPlugin.getTotalDamage();
    let players = this.corpPlugin.getPlayers().size();
    let damageForKill = ((players != 0) ? (Math.trunc(totalDamage / players)) : 0);
    let core = this.corpPlugin.getCore();
    if ((core != null))
    {
      let corePoint = core.getWorldLocation();
      let myPoint = this.client.getLocalPlayer().getWorldLocation();
      let text = null;
      if ((core.getInteracting() == this.client.getLocalPlayer()))
      {
        (text = "The core is targeting you!");
      }
      else
      if ((corePoint.distanceTo(myPoint) <= 1))
      {
        (text = "Stay away from the core!");
      }
      if ((text != null))
      {
        let fontMetrics = graphics.getFontMetrics();
        let textWidth = Math.max(ComponentConstants.STANDARD_WIDTH, fontMetrics.stringWidth(text));
        panelComponent.setPreferredSize(new Dimension(textWidth, 0));
        panelComponent.getChildren().add(LineComponent.builder().left(text).leftColor(Color.RED).build());
      }
    }
    if (this.config.showDamage())
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Your damage").right(Integer.toString(myDamage)).rightColor((((damageForKill > 0) && (myDamage >= damageForKill)) ? Color.GREEN : Color.RED)).build());
      panelComponent.getChildren().add(LineComponent.builder().left("Total damage").right(Integer.toString(totalDamage)).build());
    }
    return super.render(graphics);
  }

}

