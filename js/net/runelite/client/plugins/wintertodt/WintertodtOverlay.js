import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WintertodtActivity } from './WintertodtActivity.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WintertodtConfig } from './WintertodtConfig.js';
import { WintertodtPlugin } from './WintertodtPlugin.js';

export class WintertodtOverlay extends OverlayPanel {
  plugin;
  wintertodtConfig;

  static __ctorParams = {
    2: [{ type: "WintertodtPlugin", ctor: () => WintertodtPlugin }, { type: "WintertodtConfig", ctor: () => WintertodtConfig }],
  };

  constructor(plugin, wintertodtConfig) {
    super(this.plugin);
    (this.plugin = plugin);
    (this.wintertodtConfig = wintertodtConfig);
    setPosition(OverlayPosition.BOTTOM_LEFT);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Wintertodt overlay");
  }

  static __clinitDone = false;
  static __clinit() {
    if (WintertodtOverlay.__clinitDone) return;
    WintertodtOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.plugin.isInWintertodt()) || (!this.wintertodtConfig.showOverlay())))
    {
      return null;
    }
    panelComponent.getChildren().add(TitleComponent.builder().text(this.plugin.getCurrentActivity().getActionString()).color(((this.plugin.getCurrentActivity() == WintertodtActivity.IDLE) ? Color.RED : Color.GREEN)).build());
    let inventoryString = ((this.plugin.getNumLogs() > 0) ? (((this.plugin.getInventoryScore() + " (") + this.plugin.getTotalPotentialinventoryScore()) + ") pts") : (this.plugin.getInventoryScore() + " pts"));
    panelComponent.getChildren().add(LineComponent.builder().left("Inventory:").leftColor(Color.WHITE).right(inventoryString).rightColor(((this.plugin.getInventoryScore() > 0) ? Color.GREEN : Color.RED)).build());
    let kindlingString = ((this.plugin.getNumLogs() > 0) ? (((this.plugin.getNumKindling() + " (") + (this.plugin.getNumLogs() + this.plugin.getNumKindling())) + ")") : Integer.toString(this.plugin.getNumKindling()));
    panelComponent.getChildren().add(LineComponent.builder().left("Kindling:").leftColor(Color.WHITE).right(kindlingString).rightColor((((this.plugin.getNumKindling() + this.plugin.getNumLogs()) > 0) ? Color.GREEN : Color.RED)).build());
    return super.render(graphics);
  }

}

