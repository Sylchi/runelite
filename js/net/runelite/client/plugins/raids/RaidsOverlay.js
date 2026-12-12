import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RaidRoom } from './RaidRoom.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Dimension } from '../../../../../../tools/runtime/java/awt/Dimension.js';
import { FontMetrics } from '../../../../../../tools/runtime/java/awt/FontMetrics.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { FriendsChatManager } from '../../../api/FriendsChatManager.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { WorldService } from '../../game/WorldService.js';
import { Room } from './solver/Room.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { ComponentConstants } from '../../ui/overlay/components/ComponentConstants.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { RaidsConfig } from './RaidsConfig.js';
import { RaidsPlugin } from './RaidsPlugin.js';

export class RaidsOverlay extends OverlayPanel {
  static __f_OLM_PLANE_done = false;
  static get OLM_PLANE() {
    if (!RaidsOverlay.__f_OLM_PLANE_done) { RaidsOverlay.__f_OLM_PLANE_done = true; RaidsOverlay.__f_OLM_PLANE = 0; }
    return RaidsOverlay.__f_OLM_PLANE;
  }
  static set OLM_PLANE(v) { RaidsOverlay.__f_OLM_PLANE = v; RaidsOverlay.__f_OLM_PLANE_done = true; }
  static __f_SCREENSHOT_ACTION_done = false;
  static get SCREENSHOT_ACTION() {
    if (!RaidsOverlay.__f_SCREENSHOT_ACTION_done) { RaidsOverlay.__f_SCREENSHOT_ACTION_done = true; RaidsOverlay.__f_SCREENSHOT_ACTION = "Screenshot"; }
    return RaidsOverlay.__f_SCREENSHOT_ACTION;
  }
  static set SCREENSHOT_ACTION(v) { RaidsOverlay.__f_SCREENSHOT_ACTION = v; RaidsOverlay.__f_SCREENSHOT_ACTION_done = true; }
  client;
  plugin;
  config;
  worldService;
  scoutOverlayShown = false;

  static __fieldAnns = {
    scoutOverlayShown: { type: "boolean", anns: ["Getter"] },
  };

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "RaidsPlugin", ctor: () => RaidsPlugin }, { type: "RaidsConfig", ctor: () => RaidsConfig }, { type: "WorldService", ctor: () => WorldService }],
  };

  constructor(client, plugin, config, worldService) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    setPriority(PRIORITY_LOW);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.worldService = worldService);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Raids overlay");
    addMenuEntry(RUNELITE_OVERLAY, RaidsOverlay.SCREENSHOT_ACTION, "Raids overlay", (e) => plugin.screenshotScoutOverlay());
  }

  static __clinitDone = false;
  static __clinit() {
    if (RaidsOverlay.__clinitDone) return;
    RaidsOverlay.__clinitDone = true;
  }

  render(graphics) {
    (this.scoutOverlayShown = this.shouldShowOverlay());
    if ((!this.scoutOverlayShown))
    {
      return null;
    }
    let color = Color.WHITE;
    let layout = this.plugin.getRaid().getLayout().toCodeString();
    if ((this.config.enableLayoutWhitelist() && (!this.plugin.getLayoutWhitelist().contains(layout.toLowerCase()))))
    {
      (color = Color.RED);
    }
    panelComponent.getChildren().add(TitleComponent.builder().text(layout).color(color).build());
    if (this.config.fcDisplay())
    {
      (color = Color.RED);
      let friendsChatManager = this.client.getFriendsChatManager();
      let metrics = graphics.getFontMetrics();
      let worldString = ("W" + this.client.getWorld());
      let worldResult = this.worldService.getWorlds();
      if ((worldResult != null))
      {
        let world = worldResult.findWorld(this.client.getWorld());
        let region = world.getRegion();
        if ((region != null))
        {
          let countryCode = region.getAlpha2();
          (worldString += ((" (" + countryCode) + ")"));
        }
      }
      let owner = "Join a FC";
      if ((friendsChatManager != null))
      {
        (owner = friendsChatManager.getOwner());
        (color = Color.ORANGE);
      }
      panelComponent.setPreferredSize(new Dimension(Math.max(ComponentConstants.STANDARD_WIDTH, ((metrics.stringWidth(worldString) + metrics.stringWidth(owner)) + 14)), 0));
      panelComponent.getChildren().add(LineComponent.builder().left(worldString).right(owner).leftColor(Color.ORANGE).rightColor(color).build());
    }
    for (const layoutRoom of this.plugin.getRaid().getLayout().getRooms())
    {
      let position = layoutRoom.getPosition();
      let room = this.plugin.getRaid().getRoom(position);
      if ((room == null))
      {
        continue;
      }
      (color = Color.WHITE);
      switch (room.getType()) {
        case (typeof COMBAT === 'undefined' ? null : COMBAT):
        case (typeof PUZZLE === 'undefined' ? null : PUZZLE):
      }
    }
    return super.render(graphics);
  }

  shouldShowOverlay() {
    if ((((this.plugin.getRaid() == null) || (this.plugin.getRaid().getLayout() == null)) || (!this.config.scoutOverlay())))
    {
      return false;
    }
    if (this.plugin.isInRaidChambers())
    {
      if ((this.client.getVarbitValue(VarbitID.RAIDS_CLIENT_PROGRESS) > 0))
      {
        if ((this.client.getPlane() == RaidsOverlay.OLM_PLANE))
        {
          return false;
        }
        return this.config.scoutOverlayInRaid();
      }
      else
      {
        return true;
      }
    }
    return ((this.plugin.getRaidPartyID() != (-1)) && this.config.scoutOverlayAtBank());
  }

}

