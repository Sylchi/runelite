import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FishingConfig } from './FishingConfig.js';
import { FishingSession } from './FishingSession.js';
import { MinnowSpot } from './MinnowSpot.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { Actor } from '../../../api/Actor.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { ItemContainer } from '../../../api/ItemContainer.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { LocalPoint } from '../../../api/coords/LocalPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { WidgetLoaded } from '../../../api/events/WidgetLoaded.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { FishingSpot } from '../../game/FishingSpot.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { FishingOverlay } from './FishingOverlay.js';
import { FishingSpotMinimapOverlay } from './FishingSpotMinimapOverlay.js';
import { FishingSpotOverlay } from './FishingSpotOverlay.js';

export class FishingPlugin extends Plugin {
  static __f_TRAWLER_SHIP_REGION_NORMAL_done = false;
  static get TRAWLER_SHIP_REGION_NORMAL() {
    if (!FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL_done) { FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL_done = true; FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL = 7499; }
    return FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL;
  }
  static set TRAWLER_SHIP_REGION_NORMAL(v) { FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL = v; FishingPlugin.__f_TRAWLER_SHIP_REGION_NORMAL_done = true; }
  static __f_TRAWLER_SHIP_REGION_SINKING_done = false;
  static get TRAWLER_SHIP_REGION_SINKING() {
    if (!FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING_done) { FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING_done = true; FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING = 8011; }
    return FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING;
  }
  static set TRAWLER_SHIP_REGION_SINKING(v) { FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING = v; FishingPlugin.__f_TRAWLER_SHIP_REGION_SINKING_done = true; }
  static __f_TRAWLER_TIME_LIMIT_IN_SECONDS_done = false;
  static get TRAWLER_TIME_LIMIT_IN_SECONDS() {
    if (!FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS_done) { FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS_done = true; FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS = 314; }
    return FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS;
  }
  static set TRAWLER_TIME_LIMIT_IN_SECONDS(v) { FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS = v; FishingPlugin.__f_TRAWLER_TIME_LIMIT_IN_SECONDS_done = true; }
  static __f_FISHING_CATCH_REGEX_done = false;
  static get FISHING_CATCH_REGEX() {
    if (!FishingPlugin.__f_FISHING_CATCH_REGEX_done) { FishingPlugin.__f_FISHING_CATCH_REGEX_done = true; FishingPlugin.__f_FISHING_CATCH_REGEX = Pattern.compile("You catch (?:a|an|some) |Your cormorant returns with its catch.|You catch .* Karambwanji"); }
    return FishingPlugin.__f_FISHING_CATCH_REGEX;
  }
  static set FISHING_CATCH_REGEX(v) { FishingPlugin.__f_FISHING_CATCH_REGEX = v; FishingPlugin.__f_FISHING_CATCH_REGEX_done = true; }
  trawlerStartTime;
  session = new FishingSession();
  minnowSpots = new HashMap();
  fishingSpots = new ArrayList();
  currentSpot;
  client;
  notifier;
  overlayManager;
  config;
  overlay;
  spotOverlay;
  fishingSpotMinimapOverlay;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    session: { type: "FishingSession", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => FishingSession },
    minnowSpots: { type: "Map", anns: ["Getter(AccessLevel.PACKAGE)"] },
    fishingSpots: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    currentSpot: { type: "FishingSpot", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => FishingSpot },
    client: { type: "Client", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    config: { type: "FishingConfig", anns: ["Inject"] },
    overlay: { type: "FishingOverlay", anns: ["Inject"], ctor: () => FishingOverlay },
    spotOverlay: { type: "FishingSpotOverlay", anns: ["Inject"], ctor: () => FishingSpotOverlay },
    fishingSpotMinimapOverlay: { type: "FishingSpotMinimapOverlay", anns: ["Inject"], ctor: () => FishingSpotMinimapOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FishingPlugin.__clinitDone) return;
    FishingPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((FishingConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.overlayManager.add(this.spotOverlay);
    this.overlayManager.add(this.fishingSpotMinimapOverlay);
  }

  shutDown() {
    this.spotOverlay.setHidden(true);
    this.fishingSpotMinimapOverlay.setHidden(true);
    this.overlayManager.remove(this.overlay);
    this.overlayManager.remove(this.spotOverlay);
    this.overlayManager.remove(this.fishingSpotMinimapOverlay);
    this.fishingSpots.clear();
    this.minnowSpots.clear();
    (this.currentSpot = null);
    (this.trawlerStartTime = null);
  }

  onGameStateChanged(gameStateChanged) {
    let gameState = gameStateChanged.getGameState();
    if ((((gameState == GameState.CONNECTION_LOST) || (gameState == GameState.LOGIN_SCREEN)) || (gameState == GameState.HOPPING)))
    {
      this.fishingSpots.clear();
      this.minnowSpots.clear();
    }
  }

  reset() {
    this.session.setLastFishCaught(null);
  }

  onItemContainerChanged(event) {
    if (((event.getItemContainer() != this.client.getItemContainer(InventoryID.INV)) && (event.getItemContainer() != this.client.getItemContainer(InventoryID.WORN))))
    {
      return;
    }
    let showOverlays = (((this.session.getLastFishCaught() != null) || this.canPlayerFish(this.client.getItemContainer(InventoryID.INV))) || this.canPlayerFish(this.client.getItemContainer(InventoryID.WORN)));
    if ((!showOverlays))
    {
      (this.currentSpot = null);
    }
    this.spotOverlay.setHidden((!showOverlays));
    this.fishingSpotMinimapOverlay.setHidden((!showOverlays));
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.SPAM))
    {
      return;
    }
    let message = event.getMessage();
    if (FishingPlugin.FISHING_CATCH_REGEX.matcher(message).find())
    {
      this.session.setLastFishCaught(Instant.now());
      this.spotOverlay.setHidden(false);
      this.fishingSpotMinimapOverlay.setHidden(false);
    }
    if (__eq(message, "A flying fish jumps up and eats some of your minnows!"))
    {
      this.notifier.notify(this.config.flyingFishNotification(), "A flying fish is eating your minnows!");
    }
  }

  onInteractingChanged(event) {
    if ((event.getSource() != this.client.getLocalPlayer()))
    {
      return;
    }
    let target = event.getTarget();
    if ((!(target instanceof NPC)))
    {
      return;
    }
    let npc = target;
    let spot = FishingSpot.findSpot(npc.getId());
    if ((spot == null))
    {
      return;
    }
    (this.currentSpot = spot);
  }

  canPlayerFish(itemContainer) {
    if ((itemContainer == null))
    {
      return false;
    }
    for (const item of itemContainer.getItems())
    {
      switch (item.getId()) {
        case ItemID.DRAGON_HARPOON:
        case ItemID.TRAILBLAZER_HARPOON_NO_INFERNAL:
        case ItemID.INFERNAL_HARPOON:
        case ItemID.TRAILBLAZER_HARPOON:
        case ItemID.TRAILBLAZER_RELOADED_HARPOON:
        case ItemID.INFERNAL_HARPOON_EMPTY:
        case ItemID.TRAILBLAZER_HARPOON_EMPTY:
        case ItemID.TRAILBLAZER_RELOADED_HARPOON_EMPTY:
        case ItemID.HARPOON:
        case ItemID.HUNTING_BARBED_HARPOON:
        case ItemID.BIG_NET:
        case ItemID.NET:
        case ItemID.EVIL_BOB_NET:
        case ItemID.FISHING_ROD:
        case ItemID.FLY_FISHING_ROD:
        case ItemID.FISHINGROD_PEARL_BRUT:
        case ItemID.FISHINGROD_PEARL:
        case ItemID.FISHINGROD_PEARL_FLY:
        case ItemID.BRUT_FISHING_ROD:
        case ItemID.OILY_FISHING_ROD:
        case ItemID.LOBSTER_POT:
        case ItemID.TBWT_KARAMBWAN_VESSEL:
        case ItemID.TBWT_KARAMBWAN_VESSEL_LOADED_WITH_KARAMBWANJI:
        case ItemID.AERIAL_FISHING_GLOVES_NO_BIRD:
        case ItemID.AERIAL_FISHING_GLOVES_BIRD:
        case ItemID.LEAGUE_TRAILBLAZER_HARPOON:
        case ItemID.CRYSTAL_HARPOON:
        case ItemID.GAUNTLET_HARPOON:
        case ItemID.CRYSTAL_HARPOON_INACTIVE:
      }
    }
    return false;
  }

  onGameTick(event) {
    if ((this.session.getLastFishCaught() != null))
    {
      let statTimeout = Duration.ofMinutes(this.config.statTimeout());
      let sinceCaught = Duration.between(this.session.getLastFishCaught(), Instant.now());
      if ((__cmp(sinceCaught, statTimeout) >= 0))
      {
        (this.currentSpot = null);
        this.session.setLastFishCaught(null);
      }
    }
    this.inverseSortSpotDistanceFromPlayer();
    for (const npc of this.fishingSpots)
    {
      if (((FishingSpot.findSpot(npc.getId()) == FishingSpot.MINNOW) && this.config.showMinnowOverlay()))
      {
        let id = npc.getIndex();
        let minnowSpot = this.minnowSpots.get_(id);
        if (((minnowSpot == null) || (!__eq(minnowSpot.getLoc(), npc.getWorldLocation()))))
        {
          this.minnowSpots.put(id, new MinnowSpot(npc.getWorldLocation(), Instant.now()));
        }
      }
    }
    this.updateTrawlerTimer();
    this.updateTrawlerContribution();
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if ((FishingSpot.findSpot(npc.getId()) == null))
    {
      return;
    }
    this.fishingSpots.add(npc);
    this.inverseSortSpotDistanceFromPlayer();
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    this.fishingSpots.remove(npc);
    let minnowSpot = this.minnowSpots.remove(npc.getIndex());
    if ((minnowSpot != null))
    {
      FishingPlugin.log.debug("Minnow spot {} despawned", npc);
    }
  }

  onWidgetLoaded(event) {
    if ((event.getGroupId() == InterfaceID.TRAWLER_OVERLAY))
    {
      (this.trawlerStartTime = Instant.now());
      FishingPlugin.log.debug("Trawler session started");
    }
  }

  updateTrawlerContribution() {
    let player = this.client.getLocalPlayer();
    if ((player == null))
    {
      return;
    }
    let regionID = player.getWorldLocation().getRegionID();
    if (((regionID != FishingPlugin.TRAWLER_SHIP_REGION_NORMAL) && (regionID != FishingPlugin.TRAWLER_SHIP_REGION_SINKING)))
    {
      return;
    }
    if ((!this.config.trawlerContribution()))
    {
      return;
    }
    let trawlerContributionWidget = this.client.getWidget(InterfaceID.TrawlerOverlay.CATCH);
    if ((trawlerContributionWidget == null))
    {
      return;
    }
    let trawlerContribution = this.client.getVarbitValue(VarbitID.TRAWLER_ACTIVITY);
    trawlerContributionWidget.setText(("Contribution: " + trawlerContribution));
  }

  updateTrawlerTimer() {
    if ((this.trawlerStartTime == null))
    {
      return;
    }
    let regionID = this.client.getLocalPlayer().getWorldLocation().getRegionID();
    if (((regionID != FishingPlugin.TRAWLER_SHIP_REGION_NORMAL) && (regionID != FishingPlugin.TRAWLER_SHIP_REGION_SINKING)))
    {
      FishingPlugin.log.debug("Trawler session ended");
      (this.trawlerStartTime = null);
      return;
    }
    if ((!this.config.trawlerTimer()))
    {
      return;
    }
    let trawlerTimerWidget = this.client.getWidget(InterfaceID.TrawlerOverlay.TIME);
    if ((trawlerTimerWidget == null))
    {
      return;
    }
    let timeLeft = (FishingPlugin.TRAWLER_TIME_LIMIT_IN_SECONDS - Duration.between(this.trawlerStartTime, Instant.now()).getSeconds());
    if ((timeLeft < 0))
    {
      (timeLeft = 0);
    }
    let minutes = (Math.trunc(((timeLeft) | 0) / 60));
    let seconds = (((timeLeft) | 0) % 60);
    let trawlerText = new StringBuilder();
    trawlerText.append("Time Left: ");
    if ((minutes > 0))
    {
      trawlerText.append(minutes);
    }
    else
    {
      trawlerText.append(48);
    }
    trawlerText.append(58);
    if ((seconds < 10))
    {
      trawlerText.append(48);
    }
    trawlerText.append(seconds);
    trawlerTimerWidget.setText(trawlerText.toString());
  }

  inverseSortSpotDistanceFromPlayer() {
    if (__isEmpty(this.fishingSpots))
    {
      return;
    }
    let cameraPoint = new LocalPoint(this.client.getCameraX(), this.client.getCameraY());
    this.fishingSpots.sort(Comparator.comparingInt((NPC, npc) => (-npc.getLocalLocation().distanceTo(cameraPoint))).thenComparing(__mref(NPC, "getLocalLocation"), Comparator.comparingInt(__mref(LocalPoint, "getX")).thenComparingInt(__mref(LocalPoint, "getY"))).thenComparingInt(__mref(NPC, "getId")));
  }

}

