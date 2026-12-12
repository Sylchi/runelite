import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { ZalcanoPlugin } from './ZalcanoPlugin.js';

export class ZalcanoPanel extends OverlayPanel {
  plugin;

  static __ctorParams = {
    1: [{ type: "ZalcanoPlugin", ctor: () => ZalcanoPlugin }],
  };

  constructor(plugin) {
    super(this.plugin);
    setPosition(OverlayPosition.ABOVE_CHATBOX_RIGHT);
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ZalcanoPanel.__clinitDone) return;
    ZalcanoPanel.__clinitDone = true;
  }

  render(g) {
    if ((!this.plugin.isInCavern()))
    {
      return null;
    }
    panelComponent.getChildren().add(LineComponent.builder().left("Health damage:").leftColor(ZalcanoPanel.colorFromCount(this.plugin.getHealthDamage())).right(Integer.toString(this.plugin.getHealthDamage())).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Shield damage:").leftColor(ZalcanoPanel.colorFromCount(this.plugin.getShieldDamage())).right(Integer.toString(this.plugin.getShieldDamage())).build());
    return super.render(g);
  }

  static colorFromCount(damage) {
    ZalcanoPanel.__clinit();
    if ((damage >= 50))
    {
      return Color.GREEN;
    }
    if ((damage >= 30))
    {
      return Color.YELLOW;
    }
    return Color.RED;
  }

}

