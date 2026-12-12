import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OverviewItemPanel } from './OverviewItemPanel.js';
import { Tab } from './Tab.js';
import { TabContentPanel } from './TabContentPanel.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { GridLayout } from '../../../../../../tools/runtime/java/awt/GridLayout.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Stream } from '../../../../../../tools/runtime/java/util/stream/Stream.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ClockManager } from './clocks/ClockManager.js';
import { CropState } from './farming/CropState.js';
import { FarmingContractManager } from './farming/FarmingContractManager.js';
import { FarmingTracker } from './farming/FarmingTracker.js';
import { BirdHouseTracker } from './hunter/BirdHouseTracker.js';
import { ColorScheme } from '../../ui/ColorScheme.js';
import { SummaryState } from './SummaryState.js';
import { TimeTrackingConfig } from './TimeTrackingConfig.js';
import { TimeTrackingPanel } from './TimeTrackingPanel.js';

export class OverviewTabPanel extends TabContentPanel {
  config;
  farmingTracker;
  birdHouseTracker;
  clockManager;
  farmingContractManager;
  timerOverview;
  stopwatchOverview;
  farmingOverviews;
  birdHouseOverview;
  farmingContractOverview;

  static __ctorParams = {
    7: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "TimeTrackingConfig", ctor: () => TimeTrackingConfig }, { type: "TimeTrackingPanel", ctor: () => TimeTrackingPanel }, { type: "FarmingTracker", ctor: () => FarmingTracker }, { type: "BirdHouseTracker", ctor: () => BirdHouseTracker }, { type: "ClockManager", ctor: () => ClockManager }, { type: "FarmingContractManager", ctor: () => FarmingContractManager }],
  };

  constructor(itemManager, config, pluginPanel, farmingTracker, birdHouseTracker, clockManager, farmingContractManager) {
    super(...arguments);
    (this.config = config);
    (this.farmingTracker = farmingTracker);
    (this.birdHouseTracker = birdHouseTracker);
    (this.clockManager = clockManager);
    (this.farmingContractManager = farmingContractManager);
    setLayout(new GridLayout(0, 1, 0, 8));
    setBackground(ColorScheme.DARK_GRAY_COLOR);
    (this.timerOverview = new OverviewItemPanel(itemManager, pluginPanel, Tab.CLOCK, "Timers"));
    add(this.timerOverview);
    (this.stopwatchOverview = new OverviewItemPanel(itemManager, pluginPanel, Tab.CLOCK, "Stopwatches"));
    add(this.stopwatchOverview);
    (this.birdHouseOverview = new OverviewItemPanel(itemManager, pluginPanel, Tab.BIRD_HOUSE, "Bird Houses"));
    add(this.birdHouseOverview);
    (this.farmingOverviews = Stream.of_(Tab.FARMING_TABS).filter((v) => (v != Tab.OVERVIEW)).collect(ImmutableMap.toImmutableMap(Function.identity(), (t) => {
      let p = new OverviewItemPanel(itemManager, pluginPanel, t, t.getName());
      add(p);
      return p;
})));
    (this.farmingContractOverview = new OverviewItemPanel(itemManager, () => pluginPanel.switchTab(farmingContractManager.getContractTab()), __mref(farmingContractManager, "hasContract"), ItemID.SEEDBOX, "Farming Contract"));
    add(this.farmingContractOverview);
  }

  static __clinitDone = false;
  static __clinit() {
    if (OverviewTabPanel.__clinitDone) return;
    OverviewTabPanel.__clinitDone = true;
  }

  getUpdateInterval() {
    return 50;
  }

  update() {
    let timers = this.clockManager.getActiveTimerCount();
    let stopwatches = this.clockManager.getActiveStopwatchCount();
    if ((timers == 0))
    {
      this.timerOverview.updateStatus("No active timers", Color.GRAY);
    }
    else
    {
      this.timerOverview.updateStatus(((timers + " active timer") + ((timers == 1) ? "" : "s")), ColorScheme.PROGRESS_COMPLETE_COLOR);
    }
    if ((stopwatches == 0))
    {
      this.stopwatchOverview.updateStatus("No active stopwatches", Color.GRAY);
    }
    else
    {
      this.stopwatchOverview.updateStatus(((stopwatches + " active stopwatch") + ((stopwatches == 1) ? "" : "es")), ColorScheme.PROGRESS_COMPLETE_COLOR);
    }
    this.farmingOverviews.forEach((patchType, panel) => this.updateItemPanel(panel, this.farmingTracker.getSummary(patchType), this.farmingTracker.getCompletionTime(patchType)));
    this.updateItemPanel(this.birdHouseOverview, this.birdHouseTracker.getSummary(), this.birdHouseTracker.getCompletionTime());
    this.updateContractPanel();
  }

  updateItemPanel(panel, summary, completionTime) {
    switch (summary) {
      case (typeof COMPLETED === 'undefined' ? null : COMPLETED):
      case (typeof IN_PROGRESS === 'undefined' ? null : IN_PROGRESS):
      case (typeof EMPTY === 'undefined' ? null : EMPTY):
      case (typeof UNKNOWN === 'undefined' ? null : UNKNOWN):
      default:
    }
  }

  updateContractPanel() {
    switch (this.farmingContractManager.getSummary()) {
      case (typeof COMPLETED === 'undefined' ? null : COMPLETED):
      case (typeof IN_PROGRESS === 'undefined' ? null : IN_PROGRESS):
      case (typeof UNKNOWN === 'undefined' ? null : UNKNOWN):
      default:
      case (typeof EMPTY === 'undefined' ? null : EMPTY):
      case (typeof OCCUPIED === 'undefined' ? null : OCCUPIED):
    }
  }

}

