import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SortOrder } from './SortOrder.js';
import { Tab } from './Tab.js';
import { TimeFormatMode } from './TimeFormatMode.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class TimeTrackingConfig extends Config {
  CONFIG_GROUP = "timetracking";
  FARM_TICK_OFFSET = "farmTickOffset";
  FARM_TICK_OFFSET_PRECISION = "farmTickOffsetPrecision";
  AUTOWEED = "autoweed";
  BIRD_HOUSE = "birdhouse";
  TIMERS = "timers";
  STOPWATCHES = "stopwatches";
  PREFER_SOONEST = "preferSoonest";
  NOTIFY = "notify";
  BIRDHOUSE_NOTIFY = "birdHouseNotification";
  COMPOST = "compost";
  PROTECTED = "protected";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TimeTrackingConfig.__clinitDone) return;
    TimeTrackingConfig.__clinitDone = true;
  }

  timeFormatMode() {
    return TimeFormatMode.ABSOLUTE_24H;
  }

  timerNotification() {
    return Notification.OFF;
  }

  farmingContractInfoBox() {
    return true;
  }

  defaultTimerMinutes() {
    return 5;
  }

  sortOrder() {
    return SortOrder.NONE;
  }

  timerWarningThreshold() {
    return 10;
  }

  preferSoonest() {
    return false;
  }

  activeTab() {
    return Tab.CLOCK;
  }

  setActiveTab(t) {
  }

}

export const CONFIG_GROUP = TimeTrackingConfig.CONFIG_GROUP;
export const PREFER_SOONEST = TimeTrackingConfig.PREFER_SOONEST;
export const STOPWATCHES = TimeTrackingConfig.STOPWATCHES;
export const TIMERS = TimeTrackingConfig.TIMERS;

