import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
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
import { SmeltingPlugin } from './SmeltingPlugin.js';
import { SmeltingSession } from './SmeltingSession.js';

export class SmeltingOverlay extends OverlayPanel {
  static __f_SMELT_TIMEOUT_done = false;
  static get SMELT_TIMEOUT() {
    if (!SmeltingOverlay.__f_SMELT_TIMEOUT_done) { SmeltingOverlay.__f_SMELT_TIMEOUT_done = true; SmeltingOverlay.__f_SMELT_TIMEOUT = 7; }
    return SmeltingOverlay.__f_SMELT_TIMEOUT;
  }
  static set SMELT_TIMEOUT(v) { SmeltingOverlay.__f_SMELT_TIMEOUT = v; SmeltingOverlay.__f_SMELT_TIMEOUT_done = true; }
  static __f_SMELTING_RESET_done = false;
  static get SMELTING_RESET() {
    if (!SmeltingOverlay.__f_SMELTING_RESET_done) { SmeltingOverlay.__f_SMELTING_RESET_done = true; SmeltingOverlay.__f_SMELTING_RESET = "Reset"; }
    return SmeltingOverlay.__f_SMELTING_RESET;
  }
  static set SMELTING_RESET(v) { SmeltingOverlay.__f_SMELTING_RESET = v; SmeltingOverlay.__f_SMELTING_RESET_done = true; }
  client;
  plugin;
  xpTrackerService;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "SmeltingPlugin", ctor: () => SmeltingPlugin }, { type: "XpTrackerService" }],
  };

  constructor(client, plugin, xpTrackerService) {
    super(this.plugin);
    (this.client = client);
    (this.plugin = plugin);
    (this.xpTrackerService = xpTrackerService);
    setPosition(OverlayPosition.TOP_LEFT);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Smelting overlay");
    addMenuEntry(RUNELITE_OVERLAY, SmeltingOverlay.SMELTING_RESET, "Smelting overlay", (e) => plugin.setSession(null));
  }

  static __clinitDone = false;
  static __clinit() {
    if (SmeltingOverlay.__clinitDone) return;
    SmeltingOverlay.__clinitDone = true;
  }

  render(graphics) {
    let session = this.plugin.getSession();
    if ((session == null))
    {
      return null;
    }
    if ((this.isSmelting() || (Duration.between(session.getLastItemSmelted(), Instant.now()).getSeconds() < SmeltingOverlay.SMELT_TIMEOUT)))
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("Smelting").color(Color.GREEN).build());
    }
    else
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("NOT smelting").color(Color.RED).build());
    }
    let actions = this.xpTrackerService.getActions(Skill.SMITHING);
    if ((actions > 0))
    {
      if ((this.plugin.getSession().getBarsSmelted() > 0))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Bars:").right(Integer.toString(session.getBarsSmelted())).build());
      }
      if ((this.plugin.getSession().getCannonBallsSmelted() > 0))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Cannonballs:").right(Integer.toString(session.getCannonBallsSmelted())).build());
      }
      if ((actions > 2))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Actions/hr:").right(Integer.toString(this.xpTrackerService.getActionsHr(Skill.SMITHING))).build());
      }
    }
    return super.render(graphics);
  }

  isSmelting() {
    switch (this.client.getLocalPlayer().getAnimation()) {
      case AnimationID.HUMAN_FURNACE:
      case AnimationID.HUMAN_PICKUPFLOOR:
      default:
    }
  }

}

