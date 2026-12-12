import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Autoweed } from './Autoweed.js';
import { CropState } from './CropState.js';
import { FarmingTabPanel } from './FarmingTabPanel.js';
import { PatchPrediction } from './PatchPrediction.js';
import { Produce } from './Produce.js';
import { ProfilePatch } from './ProfilePatch.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Collection } from '../../../../../../../tools/runtime/java/util/Collection.js';
import { EnumMap } from '../../../../../../../tools/runtime/java/util/EnumMap.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Locale } from '../../../../../../../tools/runtime/java/util/Locale.js';
import { Client } from '../../../../api/Client.js';
import { GameState } from '../../../../api/GameState.js';
import { WidgetNode } from '../../../../api/WidgetNode.js';
import { WorldType } from '../../../../api/WorldType.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { WidgetModalMode } from '../../../../api/widgets/WidgetModalMode.js';
import { Notifier } from '../../../Notifier.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { RuneScapeProfile } from '../../../config/RuneScapeProfile.js';
import { RuneScapeProfileType } from '../../../config/RuneScapeProfileType.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { SummaryState } from '../SummaryState.js';
import { Tab } from '../Tab.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { Text } from '../../../util/Text.js';
import { Boolean } from '../../../../../../../tools/runtime/java/lang/Boolean.js';
import { IllegalStateException } from '../../../../../../../tools/runtime/java/lang/IllegalStateException.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { CompostTracker } from './CompostTracker.js';
import { FarmingContractManager } from './FarmingContractManager.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingRegion } from './FarmingRegion.js';
import { FarmingWorld } from './FarmingWorld.js';
import { PatchState } from './PatchState.js';
import { PaymentTracker } from './PaymentTracker.js';

export class FarmingTracker {
  client;
  itemManager;
  configManager;
  config;
  farmingWorld;
  notifier;
  compostTracker;
  paymentTracker;
  summaries = new EnumMap((Tab).class);
  completionTimes = new EnumMap((Tab).class);
  wasNotified = new HashMap();
  newRegionLoaded;
  lastRegions;
  firstNotifyCheck = true;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (FarmingTracker.__clinitDone) return;
    FarmingTracker.__clinitDone = true;
  }

  createTabPanel(tab, farmingContractManager) {
    return new FarmingTabPanel(this, this.compostTracker, this.paymentTracker, this.itemManager, this.configManager, this.config, this.farmingWorld.getTabs().get_(tab), farmingContractManager);
  }

  updateData(location, timeSinceModalClose) {
    let changed = false;
    for (const widgetNode of this.client.getComponentTable())
    {
      if ((widgetNode.getModalMode() != WidgetModalMode.NON_MODAL))
      {
        return false;
      }
    }
    {
      let autoweed = Integer.toString(this.client.getVarbitValue(VarbitID.FARMING_BLOCKWEEDS));
      if ((!__eq(autoweed, this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.AUTOWEED))))
      {
        this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.AUTOWEED, autoweed);
        (changed = true);
      }
    }
    let newRegions = this.farmingWorld.getRegionsForLocation(location);
    if ((!__eq(newRegions, this.lastRegions)))
    {
      (this.newRegionLoaded = true);
      FarmingTracker.log.debug("New region loaded. {} at {} ticks", newRegions.toString(), this.client.getTickCount());
    }
    for (const region of newRegions)
    {
      let unixNow = Instant.now().getEpochSecond();
      for (const patch of region.getPatches())
      {
        let varbit = patch.getVarbit();
        let key = patch.configKey();
        let strVarbit = Integer.toString(this.client.getVarbitValue(varbit));
        let storedValue = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, key);
        let currentPatchState = patch.getImplementation().forVarbitValue(this.client.getVarbitValue(varbit));
        if ((currentPatchState == null))
        {
          continue;
        }
        if ((storedValue != null))
        {
          let parts = storedValue.split(":");
          if ((parts.length == 2))
          {
            if (__eq(parts[0], strVarbit))
            {
              let unixTime = 0;
              try {
                (unixTime = Long.parseLong(parts[1]));
              }
              catch (e)
              {
              }
              if ((((unixTime + (5 * 60)) > unixNow) && ((unixNow + 30) > unixTime)))
              {
                continue;
              }
            }
            else
            if (((!this.newRegionLoaded) && (timeSinceModalClose > 1)))
            {
              let previousPatchState = patch.getImplementation().forVarbitValue(Integer.parseInt(parts[0]));
              if ((previousPatchState == null))
              {
                continue;
              }
              let patchTickRate = previousPatchState.getTickRate();
              if (this.isLeaguesWorld())
              {
                (patchTickRate = (Math.trunc(patchTickRate / 5)));
              }
              if (this.isObservedGrowthTick(previousPatchState, currentPatchState))
              {
                let storedOffsetPrecision = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION, (int_).class);
                let storedOffsetMins = this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET, (int_).class);
                let offsetMins = ((Math.abs((((Math.trunc(Instant.now().getEpochSecond() / 60)) % patchTickRate) - patchTickRate))) | 0);
                FarmingTracker.log.debug("Observed an exact growth tick. Offset is: {} from a {} minute tick", offsetMins, patchTickRate);
                if ((((storedOffsetMins != null) && (storedOffsetMins != 0)) && (offsetMins != (storedOffsetMins % patchTickRate))))
                {
                  let playerLocation = this.client.getLocalPlayer().getWorldLocation();
                  FarmingTracker.log.error("Offset error! Observed new offset of {}, previous observed offset was {} ({}) Player Loc:{}", offsetMins, storedOffsetMins, (storedOffsetMins % patchTickRate), playerLocation);
                }
                if (((storedOffsetPrecision == null) || (patchTickRate >= storedOffsetPrecision)))
                {
                  FarmingTracker.log.debug("Found a longer growth tick {}, saving new offset", patchTickRate);
                  this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION, patchTickRate);
                  this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, TimeTrackingConfig.FARM_TICK_OFFSET, offsetMins);
                }
              }
              if (((currentPatchState.getTickRate() != 0) && (!(((previousPatchState.getCropState() == CropState.GROWING) && (currentPatchState.getCropState() == CropState.HARVESTABLE)) && currentPatchState.getProduce().getPatchImplementation().isHealthCheckRequired()))))
              {
                this.wasNotified.put(new ProfilePatch(patch, this.configManager.getRSProfileKey()), false);
              }
            }
            else
            {
              FarmingTracker.log.debug("ignoring growth tick for offset calculation; newRegionLoaded={} timeSinceModalClose={}", this.newRegionLoaded, timeSinceModalClose);
            }
          }
        }
        if ((((currentPatchState.getCropState() == CropState.DEAD) || (currentPatchState.getCropState() == CropState.HARVESTABLE)) || (currentPatchState.getCropState() == CropState.EMPTY)))
        {
          this.compostTracker.setCompostState(patch, null);
          this.paymentTracker.setProtectedState(patch, false);
        }
        let value_ = ((strVarbit + ":") + unixNow);
        this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, key, value_);
        (changed = true);
      }
    }
    (this.newRegionLoaded = false);
    (this.lastRegions = newRegions);
    if (changed)
    {
      this.updateCompletionTime();
    }
    return changed;
  }

  isObservedGrowthTick(previous, current) {
    let patchTickRate = previous.getTickRate();
    let previousCropState = previous.getCropState();
    let currentCropState = current.getCropState();
    let previousProduce = previous.getProduce();
    if (this.isLeaguesWorld())
    {
      (patchTickRate = (Math.trunc(patchTickRate / 5)));
    }
    if (((((previousProduce == Produce.WEEDS) || (current.getProduce() == Produce.WEEDS)) || (current.getProduce() != previousProduce)) || (patchTickRate <= 0)))
    {
      return false;
    }
    if ((previousCropState == CropState.GROWING))
    {
      if ((((currentCropState == CropState.GROWING) && ((current.getStage() - previous.getStage()) == 1)) || (currentCropState == CropState.DISEASED)))
      {
        FarmingTracker.log.debug("Found GROWING -> GROWING or GROWING -> DISEASED");
        return true;
      }
      if (((currentCropState == CropState.HARVESTABLE) && (!previousProduce.getPatchImplementation().isHealthCheckRequired())))
      {
        FarmingTracker.log.debug("Found GROWING -> HARVESTABLE");
        return true;
      }
    }
    if (((previousCropState == CropState.DISEASED) && (currentCropState == CropState.DEAD)))
    {
      FarmingTracker.log.debug("Found DISEASED -> DEAD");
      return true;
    }
    return false;
  }

  predictPatch(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof FarmingPatch) return this.predictPatch$1(...__args);
    }
    if (__args.length === 2) {
      if (__args[0] instanceof FarmingPatch && typeof __args[1] === 'string') return this.predictPatch$2(...__args);
    }
  }

  predictPatch$1(patch) {
    return this.predictPatch(patch, this.configManager.getRSProfileKey());
  }

  predictPatch$2(patch, profile) {
    let unixNow = Instant.now().getEpochSecond();
    let autoweed = __eq(Integer.toString(Autoweed.ON.ordinal()), this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile, TimeTrackingConfig.AUTOWEED));
    let key = patch.configKey();
    let storedValue = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile, key);
    if ((storedValue == null))
    {
      return null;
    }
    let unixTime = 0;
    let value_ = 0;
    {
      let parts = storedValue.split(":");
      if ((parts.length == 2))
      {
        try {
          (value_ = Integer.parseInt(parts[0]));
          (unixTime = Long.parseLong(parts[1]));
        }
        catch (e)
        {
        }
      }
    }
    if ((unixTime <= 0))
    {
      return null;
    }
    let state = patch.getImplementation().forVarbitValue(value_);
    if ((state == null))
    {
      return null;
    }
    let stage = state.getStage();
    let stages = state.getStages();
    let tickrate = state.getTickRate();
    if (this.isLeaguesWorld())
    {
      (tickrate = (Math.trunc(tickrate / 5)));
    }
    if ((autoweed && (state.getProduce() == Produce.WEEDS)))
    {
      (stage = 0);
      (stages = 1);
      (tickrate = 0);
    }
    let doneEstimate = 0;
    if ((tickrate > 0))
    {
      let tickNow = this.getTickTime(tickrate, 0, unixNow, profile);
      let tickTime = this.getTickTime(tickrate, 0, unixTime, profile);
      let delta = (Math.trunc((((tickNow - tickTime)) | 0) / (tickrate * 60)));
      (doneEstimate = this.getTickTime(tickrate, ((stages - 1) - stage), tickTime, profile));
      (stage += delta);
      if ((stage >= stages))
      {
        (stage = (stages - 1));
      }
    }
    return new PatchPrediction(state.getProduce(), state.getCropState(), doneEstimate, stage, stages);
  }

  getTickTime(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number') return this.getTickTime$2(...__args);
    }
    if (__args.length === 4) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'number' && typeof __args[2] === 'number' && typeof __args[3] === 'string') return this.getTickTime$4(...__args);
    }
  }

  getTickTime$2(tickRate, ticks) {
    return this.getTickTime(tickRate, ticks, Instant.now().getEpochSecond(), this.configManager.getRSProfileKey());
  }

  getTickTime$4(tickRate, ticks, requestedTime, profile) {
    let offsetPrecisionMins = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile, TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION, (int_).class);
    let offsetTimeMins = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile, TimeTrackingConfig.FARM_TICK_OFFSET, (int_).class);
    let calculatedOffsetTime = 0;
    if ((((offsetPrecisionMins != null) && (offsetTimeMins != null)) && ((offsetPrecisionMins >= tickRate) || (offsetPrecisionMins >= 40))))
    {
      (calculatedOffsetTime = ((offsetTimeMins % tickRate) * 60));
    }
    let unixNow = (requestedTime + calculatedOffsetTime);
    let timeOfCurrentTick = (unixNow - (unixNow % (tickRate * 60)));
    let timeOfGoalTick = (timeOfCurrentTick + ((ticks * tickRate) * 60));
    return (timeOfGoalTick - calculatedOffsetTime);
  }

  loadCompletionTimes() {
    this.summaries.clear();
    this.completionTimes.clear();
    (this.lastRegions = null);
    this.updateCompletionTime();
  }

  getSummary(patchType) {
    let summary = this.summaries.get_(patchType);
    return ((summary == null) ? SummaryState.UNKNOWN : summary);
  }

  getCompletionTime(patchType) {
    let completionTime = this.completionTimes.get_(patchType);
    return ((completionTime == null) ? (-1) : completionTime);
  }

  updateCompletionTime() {
    for (const tab of this.farmingWorld.getTabs().entrySet())
    {
      let extremumCompletionTime = (this.config.preferSoonest() ? Long.MAX_VALUE : 0);
      let allUnknown = true;
      let allEmpty = true;
      for (const patch of tab.getValue())
      {
        let prediction = this.predictPatch(patch);
        if (((prediction == null) || (prediction.getProduce().getItemID() < 0)))
        {
          continue;
        }
        (allUnknown = false);
        if (((((prediction.getProduce() != Produce.WEEDS) && (prediction.getProduce() != Produce.SCARECROW)) && (prediction.getCropState() != CropState.EMPTY)) && (prediction.getCropState() != CropState.FILLING)))
        {
          (allEmpty = false);
          if (this.config.preferSoonest())
          {
            (extremumCompletionTime = Math.min(extremumCompletionTime, prediction.getDoneEstimate()));
          }
          else
          {
            (extremumCompletionTime = Math.max(extremumCompletionTime, prediction.getDoneEstimate()));
          }
        }
      }
      let state;
      let completionTime;
      if (allUnknown)
      {
        (state = SummaryState.UNKNOWN);
        (completionTime = (-1));
      }
      else
      if (allEmpty)
      {
        (state = SummaryState.EMPTY);
        (completionTime = (-1));
      }
      else
      if ((extremumCompletionTime <= Instant.now().getEpochSecond()))
      {
        (state = SummaryState.COMPLETED);
        (completionTime = 0);
      }
      else
      {
        (state = SummaryState.IN_PROGRESS);
        (completionTime = extremumCompletionTime);
      }
      this.summaries.put(tab.getKey(), state);
      this.completionTimes.put(tab.getKey(), completionTime);
    }
  }

  checkCompletion() {
    let rsProfiles = this.configManager.getRSProfiles();
    let unixNow = Instant.now().getEpochSecond();
    for (const profile of rsProfiles)
    {
      let offsetPrecisionMins = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile.getKey(), TimeTrackingConfig.FARM_TICK_OFFSET_PRECISION, (int_).class);
      let offsetTimeMins = this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile.getKey(), TimeTrackingConfig.FARM_TICK_OFFSET, (int_).class);
      for (const tab of this.farmingWorld.getTabs().entrySet())
      {
        for (const patch of tab.getValue())
        {
          let profilePatch = new ProfilePatch(patch, profile.getKey());
          let patchNotified = this.wasNotified.getOrDefault(profilePatch, false);
          let configKey = patch.notifyConfigKey();
          let shouldNotify = __eq(Boolean.TRUE, this.configManager.getConfiguration(TimeTrackingConfig.CONFIG_GROUP, profile.getKey(), configKey, (Boolean).class));
          let prediction = this.predictPatch(patch, profile.getKey());
          if ((prediction == null))
          {
            continue;
          }
          let tickRate = prediction.getProduce().getTickrate();
          if (this.isLeaguesWorld())
          {
            (tickRate = (Math.trunc(tickRate / 5)));
          }
          if (((((((((offsetPrecisionMins == null) || (offsetTimeMins == null)) || ((offsetPrecisionMins < tickRate) && (offsetPrecisionMins < 40))) || (prediction.getProduce() == Produce.WEEDS)) || (unixNow <= prediction.getDoneEstimate())) || patchNotified) || (prediction.getCropState() == CropState.FILLING)) || (prediction.getCropState() == CropState.EMPTY)))
          {
            continue;
          }
          this.wasNotified.put(profilePatch, true);
          if (((!this.firstNotifyCheck) && shouldNotify))
          {
            this.sendNotification(profile, prediction, patch);
          }
        }
      }
    }
    (this.firstNotifyCheck = false);
  }

  isLeaguesWorld() {
    let worldTypes = this.client.getWorldType();
    return (worldTypes.contains(WorldType.SEASONAL) && (!worldTypes.contains(WorldType.DEADMAN)));
  }

  sendNotification(profile, prediction, patch) {
    let profileType = profile.getType();
    let stringBuilder = new StringBuilder();
    if (((this.client.getGameState() == GameState.LOGGED_IN) && __eq(profile.getDisplayName(), this.client.getLocalPlayer().getName())))
    {
      if ((profileType != RuneScapeProfileType.getCurrent(this.client)))
      {
        stringBuilder.append(40).append(Text.titleCase(profile.getType())).append(") ");
      }
    }
    else
    {
      if (((profileType != RuneScapeProfileType.getCurrent(this.client)) || (this.client.getGameState() == GameState.LOGIN_SCREEN)))
      {
        if (((this.client.getGameState() == GameState.LOGIN_SCREEN) && (profileType == RuneScapeProfileType.STANDARD)))
        {
          stringBuilder.append(40).append(profile.getDisplayName()).append(") ");
        }
        else
        {
          stringBuilder.append(40).append(profile.getDisplayName()).append(" - ").append(Text.titleCase(profile.getType())).append(") ");
        }
      }
      else
      {
        stringBuilder.append(40).append(profile.getDisplayName()).append(") ");
      }
    }
    stringBuilder.append("Your ").append(prediction.getProduce().getName());
    switch (prediction.getCropState()) {
      case (typeof HARVESTABLE === 'undefined' ? null : HARVESTABLE):
      case (typeof GROWING === 'undefined' ? null : GROWING):
      case (typeof DISEASED === 'undefined' ? null : DISEASED):
      case (typeof DEAD === 'undefined' ? null : DEAD):
      default:
    }
    stringBuilder.append((patch.getRegion().isDefinite() ? "the " : "")).append(patch.getRegion().getName()).append(46);
    this.notifier.notify(stringBuilder.toString());
  }

}

