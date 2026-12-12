import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { AgilityConfig } from './AgilityConfig.js';
import { AgilityPlugin } from './AgilityPlugin.js';
import { AgilitySession } from './AgilitySession.js';

export class LapCounterOverlay extends OverlayPanel {
  static __f_AGILITY_RESET_done = false;
  static get AGILITY_RESET() {
    if (!LapCounterOverlay.__f_AGILITY_RESET_done) { LapCounterOverlay.__f_AGILITY_RESET_done = true; LapCounterOverlay.__f_AGILITY_RESET = "Reset"; }
    return LapCounterOverlay.__f_AGILITY_RESET;
  }
  static set AGILITY_RESET(v) { LapCounterOverlay.__f_AGILITY_RESET = v; LapCounterOverlay.__f_AGILITY_RESET_done = true; }
  plugin;
  config;

  static __ctorParams = {
    2: [{ type: "AgilityPlugin", ctor: () => AgilityPlugin }, { type: "AgilityConfig", ctor: () => AgilityConfig }],
  };

  constructor(plugin, config) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_LOW);
    (this.plugin = plugin);
    (this.config = config);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Agility overlay");
    addMenuEntry(RUNELITE_OVERLAY, LapCounterOverlay.AGILITY_RESET, "Agility overlay", (e) => plugin.setSession(null));
  }

  static __clinitDone = false;
  static __clinit() {
    if (LapCounterOverlay.__clinitDone) return;
    LapCounterOverlay.__clinitDone = true;
  }

  render(graphics) {
    let session = this.plugin.getSession();
    if (((((!this.config.showLapCount()) || (session == null)) || (session.getLastLapCompleted() == null)) || (session.getCourse() == null)))
    {
      return null;
    }
    let lapTimeout = Duration.ofMinutes(this.config.lapTimeout());
    let sinceLap = Duration.between(session.getLastLapCompleted(), Instant.now());
    if ((__cmp(sinceLap, lapTimeout) >= 0))
    {
      session.setLastLapCompleted(null);
      return null;
    }
    panelComponent.getChildren().add(LineComponent.builder().left("Total Laps:").right(Integer.toString(session.getTotalLaps())).build());
    if ((this.config.lapsToLevel() && (session.getLapsTillGoal() > 0)))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Laps until goal:").right(Integer.toString(session.getLapsTillGoal())).build());
    }
    if ((this.config.lapsPerHour() && (session.getLapsPerHour() > 0)))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Laps per hour:").right(Integer.toString(session.getLapsPerHour())).build());
    }
    return super.render(graphics);
  }

}

