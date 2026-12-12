import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Graphics2D } from '../../../../../../tools/runtime/java/awt/Graphics2D.js';
import { Client } from '../../../api/Client.js';
import { RUNELITE_OVERLAY } from '../../../api/MenuAction.js';
import { RUNELITE_OVERLAY_CONFIG } from '../../../api/MenuAction.js';
import { Skill } from '../../../api/Skill.js';
import { AnimationID } from '../../../api/gameval/AnimationID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { XpTrackerService } from '../xptracker/XpTrackerService.js';
import { OPTION_CONFIGURE } from '../../ui/overlay/OverlayManager.js';
import { OverlayPanel } from '../../ui/overlay/OverlayPanel.js';
import { OverlayPosition } from '../../ui/overlay/OverlayPosition.js';
import { LineComponent } from '../../ui/overlay/components/LineComponent.js';
import { TitleComponent } from '../../ui/overlay/components/TitleComponent.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FishingConfig } from './FishingConfig.js';
import { FishingPlugin } from './FishingPlugin.js';

export class FishingOverlay extends OverlayPanel {
  static __f_FISHING_SPOT_done = false;
  static get FISHING_SPOT() {
    if (!FishingOverlay.__f_FISHING_SPOT_done) { FishingOverlay.__f_FISHING_SPOT_done = true; FishingOverlay.__f_FISHING_SPOT = "Fishing spot"; }
    return FishingOverlay.__f_FISHING_SPOT;
  }
  static set FISHING_SPOT(v) { FishingOverlay.__f_FISHING_SPOT = v; FishingOverlay.__f_FISHING_SPOT_done = true; }
  static __f_FISHING_RESET_done = false;
  static get FISHING_RESET() {
    if (!FishingOverlay.__f_FISHING_RESET_done) { FishingOverlay.__f_FISHING_RESET_done = true; FishingOverlay.__f_FISHING_RESET = "Reset"; }
    return FishingOverlay.__f_FISHING_RESET;
  }
  static set FISHING_RESET(v) { FishingOverlay.__f_FISHING_RESET = v; FishingOverlay.__f_FISHING_RESET_done = true; }
  static __f_FISHING_ANIMATIONS_done = false;
  static get FISHING_ANIMATIONS() {
    if (!FishingOverlay.__f_FISHING_ANIMATIONS_done) { FishingOverlay.__f_FISHING_ANIMATIONS_done = true; FishingOverlay.__f_FISHING_ANIMATIONS = ImmutableSet.of_(AnimationID.HUMAN_HARPOON_BARBED, AnimationID.BRUT_PLAYER_HAND_FISHING_END_BLANK, AnimationID.BRUT_PLAYER_HAND_FISHING_END_SHARK_2, AnimationID.BRUT_PLAYER_HAND_FISHING_END_SHARK_1, AnimationID.BRUT_PLAYER_HAND_FISHING_END_SWORDFISH_1, AnimationID.BRUT_PLAYER_HAND_FISHING_END_SWORDFISH_2, AnimationID.BRUT_PLAYER_HAND_FISHING_END_TUNA_1, AnimationID.BRUT_PLAYER_HAND_FISHING_END_TUNA_2, AnimationID.BRUT_PLAYER_HAND_FISHING_START, AnimationID.BRUT_PLAYER_HAND_FISHING_READY, AnimationID.HUMAN_LARGENET, AnimationID.HUMAN_LOBSTER, AnimationID.HUMAN_HARPOON_CRYSTAL, AnimationID.HUMAN_HARPOON_DRAGON, AnimationID.HUMAN_HARPOON_TRAILBLAZER_NO_INFERNAL, AnimationID.HUMAN_HARPOON, AnimationID.HUMAN_HARPOON_INFERNAL, AnimationID.HUMAN_HARPOON_TRAILBLAZER, AnimationID.HUMAN_HARPOON_TRAILBLAZER_RELOADED, AnimationID.HUMAN_HARPOON_LEAGUE_TRAILBLAZER, AnimationID.HUMAN_HARPOON_TRAILBLAZER_RELOADED_NO_INFERNAL, AnimationID.HUMAN_OCTOPUS_POT, AnimationID.HUMAN_SMALLNET, AnimationID.HUMAN_FISHING_CASTING, AnimationID.HUMAN_FISH_ONSPOT, AnimationID.HUMAN_FISHING_CASTING_PEARL, AnimationID.HUMAN_FISHING_CASTING_PEARL_FLY, AnimationID.HUMAN_FISHING_CASTING_PEARL_BRUT, AnimationID.HUMAN_FISH_ONSPOT_PEARL, AnimationID.HUMAN_FISH_ONSPOT_PEARL_FLY, AnimationID.HUMAN_FISH_ONSPOT_PEARL_BRUT, AnimationID.HUMAN_FISHING_CASTING_PEARL_OILY, AnimationID.HUMAN_FISHING_ONSPOT_BRUT); }
    return FishingOverlay.__f_FISHING_ANIMATIONS;
  }
  static set FISHING_ANIMATIONS(v) { FishingOverlay.__f_FISHING_ANIMATIONS = v; FishingOverlay.__f_FISHING_ANIMATIONS_done = true; }
  client;
  plugin;
  config;
  xpTrackerService;

  static __ctorParams = {
    4: [{ type: "Client" }, { type: "FishingPlugin", ctor: () => FishingPlugin }, { type: "FishingConfig", ctor: () => FishingConfig }, { type: "XpTrackerService" }],
  };

  constructor(client, plugin, config, xpTrackerService) {
    super(this.plugin);
    setPosition(OverlayPosition.TOP_LEFT);
    (this.client = client);
    (this.plugin = plugin);
    (this.config = config);
    (this.xpTrackerService = xpTrackerService);
    addMenuEntry(RUNELITE_OVERLAY_CONFIG, OPTION_CONFIGURE, "Fishing overlay");
    addMenuEntry(RUNELITE_OVERLAY, FishingOverlay.FISHING_RESET, "Fishing overlay", (e) => plugin.reset());
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingOverlay.__clinitDone) return;
    FishingOverlay.__clinitDone = true;
  }

  render(graphics) {
    if (((!this.config.showFishingStats()) || (this.plugin.getSession().getLastFishCaught() == null)))
    {
      return null;
    }
    if (((((this.client.getLocalPlayer().getInteracting() != null) && this.client.getLocalPlayer().getInteracting().getName().contains(FishingOverlay.FISHING_SPOT)) && (this.client.getLocalPlayer().getInteracting().getGraphic() != SpotanimID.MINNOW_FISHING_FLYINGFISH)) && FishingOverlay.FISHING_ANIMATIONS.contains(this.client.getLocalPlayer().getAnimation())))
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("Fishing").color(Color.GREEN).build());
    }
    else
    {
      panelComponent.getChildren().add(TitleComponent.builder().text("NOT fishing").color(Color.RED).build());
    }
    let actions = this.xpTrackerService.getActions(Skill.FISHING);
    if ((actions > 0))
    {
      panelComponent.getChildren().add(LineComponent.builder().left("Caught fish:").right(Integer.toString(actions)).build());
      if ((actions > 2))
      {
        panelComponent.getChildren().add(LineComponent.builder().left("Fish/hr:").right(Integer.toString(this.xpTrackerService.getActionsHr(Skill.FISHING))).build());
      }
    }
    return super.render(graphics);
  }

}

