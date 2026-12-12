import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { BirdHouseData } from './BirdHouseData.js';
import { BirdHouseSpace } from './BirdHouseSpace.js';
import { BirdHouseState } from './BirdHouseState.js';
import { BirdHouseTabPanel } from './BirdHouseTabPanel.js';
import { ImmutableSet } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { ConcurrentHashMap } from '../../../../../../../tools/runtime/java/util/concurrent/ConcurrentHashMap.js';
import { Client } from '../../../../api/Client.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { Notifier } from '../../../Notifier.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { SummaryState } from '../SummaryState.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { Boolean } from '../../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class BirdHouseTracker {
  static __f_BIRD_HOUSE_DURATION_done = false;
  static get BIRD_HOUSE_DURATION() {
    if (!BirdHouseTracker.__f_BIRD_HOUSE_DURATION_done) { BirdHouseTracker.__f_BIRD_HOUSE_DURATION_done = true; BirdHouseTracker.__f_BIRD_HOUSE_DURATION = ((Duration.ofMinutes(50).getSeconds()) | 0); }
    return BirdHouseTracker.__f_BIRD_HOUSE_DURATION;
  }
  static set BIRD_HOUSE_DURATION(v) { BirdHouseTracker.__f_BIRD_HOUSE_DURATION = v; BirdHouseTracker.__f_BIRD_HOUSE_DURATION_done = true; }
  static __f_FOSSIL_ISLAND_REGIONS_done = false;
  static get FOSSIL_ISLAND_REGIONS() {
    if (!BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS_done) { BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS_done = true; BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS = ImmutableSet.of_(14650, 14651, 14652, 14906, 14907, 15162, 15163); }
    return BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS;
  }
  static set FOSSIL_ISLAND_REGIONS(v) { BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS = v; BirdHouseTracker.__f_FOSSIL_ISLAND_REGIONS_done = true; }
  client;
  itemManager;
  configManager;
  config;
  notifier;
  birdHouseData = new ConcurrentHashMap();
  summary = SummaryState.UNKNOWN;
  completionTime = (-1);

  static __fieldAnns = {
    birdHouseData: { type: "ConcurrentMap", anns: ["Getter(AccessLevel.PACKAGE)"] },
    summary: { type: "SummaryState", anns: ["Getter"], ctor: () => SummaryState },
    completionTime: { type: "long", anns: ["Getter"] },
  };

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ItemManager", ctor: () => ItemManager }, { type: "ConfigManager", ctor: () => ConfigManager }, { type: "TimeTrackingConfig" }, { type: "Notifier", ctor: () => Notifier }],
  };

  constructor(client, itemManager, configManager, config, notifier) {
    (this.client = client);
    (this.itemManager = itemManager);
    (this.configManager = configManager);
    (this.config = config);
    (this.notifier = notifier);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BirdHouseTracker.__clinitDone) return;
    BirdHouseTracker.__clinitDone = true;
  }

  createBirdHouseTabPanel() {
    return new BirdHouseTabPanel(this.configManager, this.itemManager, this, this.config);
  }

  loadFromConfig() {
    this.birdHouseData.clear();
    for (const space of BirdHouseSpace.values())
    {
      let key = ((TimeTrackingConfig.BIRD_HOUSE + ".") + space.getVarp());
      let storedValue = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, key);
      if ((storedValue != null))
      {
        let parts = storedValue.split(":");
        if ((parts.length == 2))
        {
          try {
            let varp = Integer.parseInt(parts[0]);
            let timestamp = Long.parseLong(parts[1]);
            this.birdHouseData.put(space, new BirdHouseData(space, varp, timestamp));
          }
          catch (e)
          {
          }
        }
      }
    }
    this.updateCompletionTime();
  }

  updateData(location) {
    let changed = false;
    if ((BirdHouseTracker.FOSSIL_ISLAND_REGIONS.contains(location.getRegionID()) && (location.getPlane() == 0)))
    {
      let newData = new HashMap();
      let currentTime = Instant.now().getEpochSecond();
      let removalCount = 0;
      for (const space of BirdHouseSpace.values())
      {
        let varp = this.client.getVarpValue(space.getVarp());
        let oldData = this.birdHouseData.get_(space);
        let oldVarp = ((oldData == null) ? (-1) : oldData.getVarp());
        if ((varp != oldVarp))
        {
          newData.put(space, new BirdHouseData(space, varp, currentTime));
          (changed = true);
        }
        if (((varp <= 0) && (oldVarp > 0)))
        {
          (removalCount++);
        }
      }
      if ((removalCount > 2))
      {
        return false;
      }
      if (changed)
      {
        this.birdHouseData.putAll(newData);
        this.updateCompletionTime();
        this.saveToConfig(newData);
      }
    }
    return changed;
  }

  checkCompletion() {
    if (((this.summary == SummaryState.IN_PROGRESS) && (this.completionTime < Instant.now().getEpochSecond())))
    {
      (this.summary = SummaryState.COMPLETED);
      (this.completionTime = 0);
      if (__eq(Boolean.TRUE, this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.BIRDHOUSE_NOTIFY, (boolean_).class)))
      {
        this.notifier.notify("Your bird houses are ready to be dismantled.");
      }
      return true;
    }
    return false;
  }

  updateCompletionTime() {
    if (__isEmpty(this.birdHouseData))
    {
      (this.summary = SummaryState.UNKNOWN);
      (this.completionTime = (-1));
      return;
    }
    let allEmpty = true;
    let maxCompletionTime = 0;
    for (const data of this.birdHouseData.values())
    {
      let state = BirdHouseState.fromVarpValue(data.getVarp());
      if ((state != BirdHouseState.EMPTY))
      {
        (allEmpty = false);
      }
      if ((state == BirdHouseState.SEEDED))
      {
        (maxCompletionTime = Math.max(maxCompletionTime, (data.getTimestamp() + BirdHouseTracker.BIRD_HOUSE_DURATION)));
      }
    }
    if (allEmpty)
    {
      (this.summary = SummaryState.EMPTY);
      (this.completionTime = 0);
    }
    else
    if ((maxCompletionTime <= Instant.now().getEpochSecond()))
    {
      (this.summary = SummaryState.COMPLETED);
      (this.completionTime = 0);
    }
    else
    {
      (this.summary = SummaryState.IN_PROGRESS);
      (this.completionTime = maxCompletionTime);
    }
  }

  saveToConfig(updatedData) {
    for (const data of updatedData.values())
    {
      let key = ((TimeTrackingConfig.BIRD_HOUSE + ".") + data.getSpace().getVarp());
      this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, key, ((data.getVarp() + ":") + data.getTimestamp()));
    }
  }

}

