import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WoodcuttingPlugin } from './WoodcuttingPlugin.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { WoodcuttingConfig } from './WoodcuttingConfig.js';
import { WoodcuttingSession } from './WoodcuttingSession.js';

export class WoodcuttingOverlay extends OverlayPanel {
  static __f_WOODCUTTING_RESET_done = false;
  static get WOODCUTTING_RESET() {
    if (!WoodcuttingOverlay.__f_WOODCUTTING_RESET_done) { WoodcuttingOverlay.__f_WOODCUTTING_RESET_done = true; WoodcuttingOverlay.__f_WOODCUTTING_RESET = "Reset"; }
    return WoodcuttingOverlay.__f_WOODCUTTING_RESET;
  }
  static set WOODCUTTING_RESET(v) { WoodcuttingOverlay.__f_WOODCUTTING_RESET = v; WoodcuttingOverlay.__f_WOODCUTTING_RESET_done = true; }
  static __f_BUFF_BAR_DISPLAYED_done = false;
  static get BUFF_BAR_DISPLAYED() {
    if (!WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED_done) { WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED_done = true; WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED = 96; }
    return WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED;
  }
  static set BUFF_BAR_DISPLAYED(v) { WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED = v; WoodcuttingOverlay.__f_BUFF_BAR_DISPLAYED_done = true; }
  client;
  plugin;
  config;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "WoodcuttingPlugin", ctor: () => WoodcuttingPlugin }, { type: "WoodcuttingConfig", ctor: () => WoodcuttingConfig }],
  };

  constructor(client, plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Woodcutting overlay");
    addMenuEntry(RUNELITE_OVERLAY, WoodcuttingOverlay.WOODCUTTING_RESET, "Woodcutting overlay", (e) => plugin.resetSession());
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingOverlay.__clinitDone) return;
    WoodcuttingOverlay.__clinitDone = true;
  }

  render(graphics) {
    let session = this.plugin.getSession();
    if ((((session == null) || (!session.isActive())) || (!this.config.showWoodcuttingStats())))
    {
      return null;
    }
    if ((WoodcuttingPlugin.WOODCUTTING_ANIMS.contains(this.client.getLocalPlayer().getAnimation()) || (this.client.getVarpValue(VarPlayerID.GROUP_GATHERING_ACTIVE_BUFF) == WoodcuttingOverlay.BUFF_BAR_DISPLAYED)))
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("Woodcutting").color(Color.GREEN).build());
    }
    else
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("NOT woodcutting").color(Color.RED).build());
    }
    let logsCut = session.getLogsCut();
    if ((logsCut > 0))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Logs cut:").right(Integer.toString(logsCut)).build());
      let logsPerHr = session.getLogsPerHr();
      if ((logsPerHr > 0))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Logs/hr:").right(Integer.toString(logsPerHr)).build());
      }
    }
    let bark = session.getBark();
    if ((bark > 0))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Bark:").right(Integer.toString(bark)).build());
      let barkPerHr = session.getBarkPerHr();
      if ((barkPerHr > 0))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Bark/hr:").right(Integer.toString(barkPerHr)).build());
      }
    }
    return super.render(graphics);
  }

}

