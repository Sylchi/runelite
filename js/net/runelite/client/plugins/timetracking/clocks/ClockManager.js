import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ClockTabPanel } from './ClockTabPanel.js';
import { Stopwatch } from './Stopwatch.js';
import { Timer } from './Timer.js';
import { Strings } from '../../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Comparator } from '../../../../../../../tools/runtime/java/util/Comparator.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Notifier } from '../../../Notifier.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { SortOrder } from '../SortOrder.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ClockManager {
  configManager;
  config;
  notifier;
  gson;
  timers = new CopyOnWriteArrayList();
  stopwatches = new ArrayList();
  clockTabPanel = new ClockTabPanel(this);

  static __fieldAnns = {
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    config: { type: "TimeTrackingConfig", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    gson: { type: "Gson", anns: ["Inject"] },
    timers: { type: "List", anns: ["Getter"], ctor: () => List },
    stopwatches: { type: "List", anns: ["Getter"], ctor: () => List },
    clockTabPanel: { type: "ClockTabPanel", anns: ["Getter"], ctor: () => ClockTabPanel },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ClockManager.__clinitDone) return;
    ClockManager.__clinitDone = true;
  }

  addTimer() {
    this.timers.add(new Timer(("Timer " + (this.timers.size() + 1)), (this.config.defaultTimerMinutes() * 60)));
    this.saveTimers();
    SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
  }

  addStopwatch() {
    this.stopwatches.add(new Stopwatch(("Stopwatch " + (this.stopwatches.size() + 1))));
    this.saveStopwatches();
    SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
  }

  removeTimer(timer) {
    this.timers.remove(timer);
    this.saveTimers();
    SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
  }

  removeStopwatch(stopwatch) {
    this.stopwatches.remove(stopwatch);
    this.saveStopwatches();
    SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
  }

  getActiveTimerCount() {
    return this.timers.stream().filter(__mref(Timer, "isActive")).count();
  }

  getActiveStopwatchCount() {
    return this.stopwatches.stream().filter(__mref(Stopwatch, "isActive")).count();
  }

  checkCompletion() {
    let changed = false;
    for (const timer of this.timers)
    {
      if ((timer.isActive() && (timer.getDisplayTime() == 0)))
      {
        timer.pause();
        (changed = true);
        this.notifier.notify(this.config.timerNotification(), (("[" + timer.getName()) + "] has finished counting down."));
        if (timer.isLoop())
        {
          timer.start();
        }
      }
    }
    if (changed)
    {
      this.saveTimers();
      SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
    }
    return changed;
  }

  checkTimerOrder() {
    let sortOrder = this.config.sortOrder();
    if ((sortOrder != SortOrder.NONE))
    {
      let comparator = Comparator.comparingLong(__mref(Timer, "getDisplayTime"));
      if ((sortOrder == SortOrder.DESC))
      {
        (comparator = comparator.reversed());
      }
      if ((!Comparators.isInOrder(this.timers, comparator)))
      {
        this.timers.sort(comparator);
        SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
        return true;
      }
    }
    return false;
  }

  checkForWarnings() {
    for (const timer of this.timers)
    {
      timer.setWarning((timer.getDisplayTime() <= this.config.timerWarningThreshold()));
    }
  }

  loadTimers() {
    let timersJson = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.TIMERS);
    if ((!Strings.isNullOrEmpty(timersJson)))
    {
      let timers = this.gson.fromJson(timersJson, new TypeToken().getType());
      this.timers.clear();
      this.timers.addAll(timers);
      SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
    }
  }

  loadStopwatches() {
    let stopwatchesJson = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.STOPWATCHES);
    if ((!Strings.isNullOrEmpty(stopwatchesJson)))
    {
      let stopwatches = this.gson.fromJson(stopwatchesJson, new TypeToken().getType());
      this.stopwatches.clear();
      this.stopwatches.addAll(stopwatches);
      SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
    }
  }

  clear() {
    this.timers.clear();
    this.stopwatches.clear();
    SwingUtilities.invokeLater(__mref(this.clockTabPanel, "rebuild"));
  }

  saveToConfig() {
    this.saveTimers();
    this.saveStopwatches();
  }

  saveTimers() {
    let json = this.gson.toJson(this.timers);
    this.configManager.setConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.TIMERS, json);
  }

  saveStopwatches() {
    let json = this.gson.toJson(this.stopwatches);
    this.configManager.setConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.STOPWATCHES, json);
  }

}

