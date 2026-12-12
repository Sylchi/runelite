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
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CookingPlugin } from './CookingPlugin.js';
import { CookingSession } from './CookingSession.js';

export class CookingOverlay extends OverlayPanel {
  static __f_COOK_TIMEOUT_done = false;
  static get COOK_TIMEOUT() {
    if (!CookingOverlay.__f_COOK_TIMEOUT_done) { CookingOverlay.__f_COOK_TIMEOUT_done = true; CookingOverlay.__f_COOK_TIMEOUT = 3; }
    return CookingOverlay.__f_COOK_TIMEOUT;
  }
  static set COOK_TIMEOUT(v) { CookingOverlay.__f_COOK_TIMEOUT = v; CookingOverlay.__f_COOK_TIMEOUT_done = true; }
  static __f_FORMAT_done = false;
  static get FORMAT() {
    if (!CookingOverlay.__f_FORMAT_done) { CookingOverlay.__f_FORMAT_done = true; CookingOverlay.__f_FORMAT = new DecimalFormat("#.#"); }
    return CookingOverlay.__f_FORMAT;
  }
  static set FORMAT(v) { CookingOverlay.__f_FORMAT = v; CookingOverlay.__f_FORMAT_done = true; }
  static __f_COOKING_RESET_done = false;
  static get COOKING_RESET() {
    if (!CookingOverlay.__f_COOKING_RESET_done) { CookingOverlay.__f_COOKING_RESET_done = true; CookingOverlay.__f_COOKING_RESET = "Reset"; }
    return CookingOverlay.__f_COOKING_RESET;
  }
  static set COOKING_RESET(v) { CookingOverlay.__f_COOKING_RESET = v; CookingOverlay.__f_COOKING_RESET_done = true; }
  client;
  plugin;
  xpTrackerService;

  static __ctorParams = {
    3: [{ type: "Client" }, { type: "CookingPlugin", ctor: () => CookingPlugin }, { type: "XpTrackerService" }],
  };

  constructor(client, plugin, xpTrackerService) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.plugin = plugin);
    (this.xpTrackerService = xpTrackerService);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Cooking overlay");
    addMenuEntry(RUNELITE_OVERLAY, CookingOverlay.COOKING_RESET, "Cooking overlay", (e) => plugin.setSession(null));
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookingOverlay.__clinitDone) return;
    CookingOverlay.__clinitDone = true;
  }

  render(graphics) {
    let session = this.plugin.getSession();
    if ((session == null))
    {
      return null;
    }
    if ((this.isCooking() || (Duration.between(session.getLastCookingAction(), Instant.now()).getSeconds() < CookingOverlay.COOK_TIMEOUT)))
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("Cooking").color(Color.GREEN).build());
    }
    else
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("NOT cooking").color(Color.RED).build());
    }
    panelComponent.getChildren().add(LineComponent.builder().left("Cooked:").right((session.getCookAmount() + ((session.getCookAmount() >= 1) ? ((" (" + this.xpTrackerService.getActionsHr(Skill.COOKING)) + "/hr)") : ""))).build());
    panelComponent.getChildren().add(LineComponent.builder().left("Burnt:").right((session.getBurnAmount() + ((session.getBurnAmount() >= 1) ? ((" (" + CookingOverlay.FORMAT.format(session.getBurntPercentage())) + "%)") : ""))).build());
    return super.render(graphics);
  }

  isCooking() {
    switch (this.client.getLocalPlayer().getAnimation()) {
      case AnimationID.HUMAN_FIRECOOKING:
      case AnimationID.HUMAN_COOKING:
      default:
    }
  }

}

