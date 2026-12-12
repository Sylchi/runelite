import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { Player } from '../../../api/Player.js';
import { PartyService } from '../../party/PartyService.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { ComponentConstants } from '../../ui/overlay/components/ComponentConstants.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Tooltip } from '../../ui/overlay/tooltip/Tooltip.js';
import { TooltipManager } from '../../ui/overlay/tooltip/TooltipManager.js';
import { QuantityFormatter } from '../../util/QuantityFormatter.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { DpsConfig } from './DpsConfig.js';
import { DpsCounterPlugin } from './DpsCounterPlugin.js';
import { DpsMember } from './DpsMember.js';

export class DpsOverlay extends OverlayPanel {
  static __f_DPS_FORMAT_done = false;
  static get DPS_FORMAT() {
    if (!DpsOverlay.__f_DPS_FORMAT_done) { DpsOverlay.__f_DPS_FORMAT_done = true; DpsOverlay.__f_DPS_FORMAT = new DecimalFormat("#0.0"); }
    return DpsOverlay.__f_DPS_FORMAT;
  }
  static set DPS_FORMAT(v) { DpsOverlay.__f_DPS_FORMAT = v; DpsOverlay.__f_DPS_FORMAT_done = true; }
  static __f_PANEL_WIDTH_OFFSET_done = false;
  static get PANEL_WIDTH_OFFSET() {
    if (!DpsOverlay.__f_PANEL_WIDTH_OFFSET_done) { DpsOverlay.__f_PANEL_WIDTH_OFFSET_done = true; DpsOverlay.__f_PANEL_WIDTH_OFFSET = 10; }
    return DpsOverlay.__f_PANEL_WIDTH_OFFSET;
  }
  static set PANEL_WIDTH_OFFSET(v) { DpsOverlay.__f_PANEL_WIDTH_OFFSET = v; DpsOverlay.__f_PANEL_WIDTH_OFFSET_done = true; }
  dpsCounterPlugin;
  dpsConfig;
  partyService;
  client;
  tooltipManager;

  static __ctorParams = {
    5: [{ type: "DpsCounterPlugin", ctor: () => DpsCounterPlugin }, { type: "DpsConfig", ctor: () => DpsConfig }, { type: "PartyService", ctor: () => PartyService }, { type: "Client" }, { type: "TooltipManager", ctor: () => TooltipManager }],
  };

  constructor(dpsCounterPlugin, dpsConfig, partyService, client, tooltipManager) {
    super(this.dpsCounterPlugin);
    (this.dpsCounterPlugin = dpsCounterPlugin);
    (this.dpsConfig = dpsConfig);
    (this.partyService = partyService);
    (this.client = client);
    (this.tooltipManager = tooltipManager);
    addMenuEntry(RUNELITE_OVERLAY, "Reset", "DPS counter", (e) => dpsCounterPlugin.reset());
    this.setPaused(false);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DpsOverlay.__clinitDone) return;
    DpsOverlay.__clinitDone = true;
  }

  onMouseOver() {
    let total = this.dpsCounterPlugin.getTotal();
    let elapsed = total.elapsed();
    let s = elapsed.getSeconds();
    let format;
    if ((s >= 3600))
    {
      (format = String.format("%d:%02d:%02d", (Math.trunc(s / 3600)), (Math.trunc((s % 3600) / 60)), (s % 60)));
    }
    else
    {
      (format = String.format("%d:%02d", (Math.trunc(s / 60)), (s % 60)));
    }
    this.tooltipManager.add(new Tooltip(("Elapsed time: " + format)));
  }

  render(graphics) {
    let dpsMembers = this.dpsCounterPlugin.getMembers();
    if (__isEmpty(dpsMembers))
    {
      return null;
    }
    let inParty = this.partyService.isInParty();
    let showDamage = this.dpsConfig.showDamage();
    let total = this.dpsCounterPlugin.getTotal();
    let paused = total.isPaused();
    let title = (((inParty ? "Party " : "") + (showDamage ? "Damage" : "DPS")) + (paused ? " (paused)" : ""));
    panelComponent.getChildren().add(TitleComponent.builder().text(title).build());
    let maxWidth = ComponentConstants.STANDARD_WIDTH;
    let fontMetrics = graphics.getFontMetrics();
    for (const dpsMember of dpsMembers.values())
    {
      let left = dpsMember.getName();
      let right = (showDamage ? QuantityFormatter.formatNumber(dpsMember.getDamage()) : DpsOverlay.DPS_FORMAT.format(dpsMember.getDps()));
      (maxWidth = Math.max(maxWidth, (fontMetrics.stringWidth(left) + fontMetrics.stringWidth(right))));
      panelComponent.getChildren().add(LineComponent.builder().left(left).right(right).build());
    }
    panelComponent.setPreferredSize(new Dimension((maxWidth + DpsOverlay.PANEL_WIDTH_OFFSET), 0));
    if ((!inParty))
    {
      let player = this.client.getLocalPlayer();
      if ((player.getName() != null))
      {
        let self = dpsMembers.get_(player.getName());
        if (((self != null) && (total.getDamage() > self.getDamage())))
        {
          panelComponent.getChildren().add(LineComponent.builder().left(total.getName()).right((showDamage ? Integer.toString(total.getDamage()) : DpsOverlay.DPS_FORMAT.format(total.getDps()))).build());
        }
      }
    }
    return super.render(graphics);
  }

  setPaused(paused) {
    removeMenuEntry(RUNELITE_OVERLAY, "Pause", "DPS counter");
    removeMenuEntry(RUNELITE_OVERLAY, "Unpause", "DPS counter");
    if (paused)
    {
      addMenuEntry(RUNELITE_OVERLAY, "Unpause", "DPS counter", (e) => this.dpsCounterPlugin.unpause());
    }
    else
    {
      addMenuEntry(RUNELITE_OVERLAY, "Pause", "DPS counter", (e) => this.dpsCounterPlugin.pause());
    }
  }

}

