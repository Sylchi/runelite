import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MiningAnimation } from './MiningAnimation.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { Skill } from '../../../api/Skill.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { MiningConfig } from './MiningConfig.js';
import { MiningPlugin } from './MiningPlugin.js';
import { MiningSession } from './MiningSession.js';

export class MiningOverlay extends OverlayPanel {
  static __f_MINING_RESET_done = false;
  static get MINING_RESET() {
    if (!MiningOverlay.__f_MINING_RESET_done) { MiningOverlay.__f_MINING_RESET_done = true; MiningOverlay.__f_MINING_RESET = "Reset"; }
    return MiningOverlay.__f_MINING_RESET;
  }
  static set MINING_RESET(v) { MiningOverlay.__f_MINING_RESET = v; MiningOverlay.__f_MINING_RESET_done = true; }
  client;
  plugin;
  config;
  xpTrackerService;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "MiningPlugin", ctor: () => MiningPlugin }, { type: "MiningConfig", ctor: () => MiningConfig }, { type: "XpTrackerService" }],
  };

  constructor(client, plugin, config, xpTrackerService) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.xpTrackerService = xpTrackerService);
    addMenuEntry(MenuAction.RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Mining overlay");
    addMenuEntry(MenuAction.RUNELITE_OVERLAY, MiningOverlay.MINING_RESET, "Mining overlay", (e) => plugin.setSession(null));
  }

  static __clinitDone = false;
  static __clinit() {
    if (MiningOverlay.__clinitDone) return;
    MiningOverlay.__clinitDone = true;
  }

  render(graphics) {
    let session = this.plugin.getSession();
    if ((((session == null) || (session.getLastMined() == null)) || (!this.config.showMiningStats())))
    {
      return null;
    }
    let currentAnim = this.client.getLocalPlayer().getAnimation();
    if ((this.plugin.isMining() && ((MiningAnimation.MINING_ANIMATIONS.contains(currentAnim) || (currentAnim == AnimationID.ARCEUUS_CHISEL_ESSENCE)) || (MiningAnimation.WAll_ANIMATIONS.contains(this.plugin.getLastActionAnimationId()) && this.plugin.getLastAnimationChange().isAfter(Instant.now().minusMillis(1800))))))
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("Mining").color(Color.GREEN).build());
    }
    else
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("NOT mining").color(Color.RED).build());
    }
    let actions = this.xpTrackerService.getActions(Skill.MINING);
    if ((actions > 0))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Total mined:").right(Integer.toString(actions)).build());
      if ((actions > 2))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Mined/hr:").right(Integer.toString(this.xpTrackerService.getActionsHr(Skill.MINING))).build());
      }
    }
    return super.render(graphics);
  }

}

