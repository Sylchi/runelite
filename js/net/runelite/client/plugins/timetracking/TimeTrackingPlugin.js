import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TimeTrackingConfig } from './TimeTrackingConfig.js';
import { TimeTrackingPanel } from './TimeTrackingPanel.js';
import { BufferedImage } from '../../../../../../tools/runtime/java/awt/image/BufferedImage.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { CommandExecuted } from '../../../api/events/CommandExecuted.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { WidgetClosed } from '../../../api/events/WidgetClosed.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { WidgetModalMode } from '../../../api/widgets/WidgetModalMode.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { RuneScapeProfileChanged } from '../../events/RuneScapeProfileChanged.js';
import { Plugin } from '../Plugin.js';
import { CONFIG_GROUP } from './TimeTrackingConfig.js';
import { PREFER_SOONEST } from './TimeTrackingConfig.js';
import { STOPWATCHES } from './TimeTrackingConfig.js';
import { TIMERS } from './TimeTrackingConfig.js';
import { ClockManager } from './clocks/ClockManager.js';
import { CompostTracker } from './farming/CompostTracker.js';
import { FarmingContractManager } from './farming/FarmingContractManager.js';
import { FarmingTracker } from './farming/FarmingTracker.js';
import { PaymentTracker } from './farming/PaymentTracker.js';
import { BirdHouseTracker } from './hunter/BirdHouseTracker.js';
import { ClientToolbar } from '../../ui/ClientToolbar.js';
import { NavigationButton } from '../../ui/NavigationButton.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { ImageUtil } from '../../util/ImageUtil.js';

export class TimeTrackingPlugin extends Plugin {
  clientToolbar;
  client;
  eventBus;
  compostTracker;
  paymentTracker;
  farmingTracker;
  birdHouseTracker;
  farmingContractManager;
  clockManager;
  infoBoxManager;
  executorService;
  configManager;
  panelUpdateFuture;
  notifierFuture;
  panel;
  navButton;
  lastTickLocation;
  lastTickPostLogin;
  lastModalCloseTick = 0;

  static __fieldAnns = {
    clientToolbar: { type: "ClientToolbar", anns: ["Inject"], ctor: () => ClientToolbar },
    client: { type: "Client", anns: ["Inject"] },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    compostTracker: { type: "CompostTracker", anns: ["Inject"], ctor: () => CompostTracker },
    paymentTracker: { type: "PaymentTracker", anns: ["Inject"], ctor: () => PaymentTracker },
    farmingTracker: { type: "FarmingTracker", anns: ["Inject"], ctor: () => FarmingTracker },
    birdHouseTracker: { type: "BirdHouseTracker", anns: ["Inject"], ctor: () => BirdHouseTracker },
    farmingContractManager: { type: "FarmingContractManager", anns: ["Inject"], ctor: () => FarmingContractManager },
    clockManager: { type: "ClockManager", anns: ["Inject"], ctor: () => ClockManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    executorService: { type: "ScheduledExecutorService", anns: ["Inject"] },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeTrackingPlugin.__clinitDone) return;
    TimeTrackingPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((TimeTrackingConfig).class);
  }

  startUp() {
    this.clockManager.loadTimers();
    this.clockManager.loadStopwatches();
    this.birdHouseTracker.loadFromConfig();
    this.farmingTracker.loadCompletionTimes();
    this.eventBus.register(this.compostTracker);
    this.eventBus.register(this.paymentTracker);
    let icon = ImageUtil.loadImageResource(getClass(), "watch.png");
    (this.panel = injector.getInstance((TimeTrackingPanel).class));
    (this.navButton = NavigationButton.builder().tooltip("Time Tracking").icon(icon).panel(this.panel).priority(4).build());
    this.clientToolbar.addNavigation(this.navButton);
    (this.panelUpdateFuture = this.executorService.scheduleAtFixedRate(__mref(this, "updatePanel"), 200, 200, TimeUnit.MILLISECONDS));
    (this.notifierFuture = this.executorService.scheduleAtFixedRate(__mref(this, "checkCompletion"), 10, 10, TimeUnit.SECONDS));
  }

  shutDown() {
    (this.lastTickLocation = null);
    (this.lastTickPostLogin = false);
    this.eventBus.unregister(this.paymentTracker);
    this.eventBus.unregister(this.compostTracker);
    if ((this.panelUpdateFuture != null))
    {
      this.panelUpdateFuture.cancel(true);
      (this.panelUpdateFuture = null);
    }
    this.notifierFuture.cancel(true);
    this.clientToolbar.removeNavigation(this.navButton);
    this.infoBoxManager.removeInfoBox(this.farmingContractManager.getInfoBox());
    this.farmingContractManager.setInfoBox(null);
  }

  onConfigChanged(e) {
    if ((!__eq(e.getGroup(), CONFIG_GROUP)))
    {
      return;
    }
    if ((__isEmpty(this.clockManager.getTimers()) && __eq(e.getKey(), TIMERS)))
    {
      this.clockManager.loadTimers();
    }
    else
    if ((__isEmpty(this.clockManager.getStopwatches()) && __eq(e.getKey(), STOPWATCHES)))
    {
      this.clockManager.loadStopwatches();
    }
    else
    if (__eq(e.getKey(), PREFER_SOONEST))
    {
      this.farmingTracker.loadCompletionTimes();
    }
  }

  onCommandExecuted(commandExecuted) {
    if (__eqIgnoreCase(commandExecuted.getCommand(), "resetfarmtick"))
    {
      this.configManager.unsetRSProfileConfiguration(CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION);
      this.configManager.unsetRSProfileConfiguration(CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET);
    }
  }

  onGameTick(t) {
    let motd = this.client.getWidget(InterfaceID.WelcomeScreen.MOTW);
    if (((motd != null) && (!motd.isHidden())))
    {
      (this.lastTickPostLogin = true);
      return;
    }
    if (this.lastTickPostLogin)
    {
      (this.lastTickPostLogin = false);
      return;
    }
    let loc = this.lastTickLocation;
    let player = this.client.getLocalPlayer();
    (this.lastTickLocation = ((player == null) ? null : player.getWorldLocation()));
    if ((((loc == null) || (this.lastTickLocation == null)) || (loc.getRegionID() != this.lastTickLocation.getRegionID())))
    {
      return;
    }
    let birdHouseDataChanged = this.birdHouseTracker.updateData(loc);
    let farmingDataChanged = this.farmingTracker.updateData(loc, (this.client.getTickCount() - this.lastModalCloseTick));
    let farmingContractDataChanged = this.farmingContractManager.updateData(loc);
    if (((birdHouseDataChanged || farmingDataChanged) || farmingContractDataChanged))
    {
      this.panel.update();
    }
  }

  onRuneScapeProfileChanged(e) {
    this.farmingTracker.loadCompletionTimes();
    this.birdHouseTracker.loadFromConfig();
    this.farmingContractManager.loadContractFromConfig();
    this.panel.update();
  }

  onWidgetClosed(ev) {
    if ((ev.getModalMode() != WidgetModalMode.NON_MODAL))
    {
      (this.lastModalCloseTick = this.client.getTickCount());
    }
  }

  checkCompletion() {
    let birdHouseDataChanged = this.birdHouseTracker.checkCompletion();
    if (birdHouseDataChanged)
    {
      this.panel.update();
    }
    this.farmingTracker.checkCompletion();
  }

  updatePanel() {
    let unitTime = (Math.trunc(Instant.now().toEpochMilli() / 200));
    let clockDataChanged = false;
    let timerOrderChanged = false;
    if (((unitTime % 5) == 0))
    {
      (clockDataChanged = this.clockManager.checkCompletion());
      (timerOrderChanged = this.clockManager.checkTimerOrder());
      this.clockManager.checkForWarnings();
    }
    if (((((unitTime % this.panel.getUpdateInterval()) == 0) || clockDataChanged) || timerOrderChanged))
    {
      this.panel.update();
    }
  }

}

