import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { FarmingContractInfoBox } from './FarmingContractInfoBox.js';
import { Produce } from './Produce.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Client } from '../../../../api/Client.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { SummaryState } from '../SummaryState.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { TimeTrackingPlugin } from '../TimeTrackingPlugin.js';
import { InfoBoxManager } from '../../../ui/overlay/infobox/InfoBoxManager.js';
import { Integer } from '../../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../../../tools/runtime/java/lang/Math.js';
import { NumberFormatException } from '../../../../../../../tools/runtime/java/lang/NumberFormatException.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingTracker } from './FarmingTracker.js';
import { FarmingWorld } from './FarmingWorld.js';
import { PatchImplementation } from './PatchImplementation.js';
import { PatchPrediction } from './PatchPrediction.js';

export class FarmingContractManager {
  static __f_FARMING_GUILD_REGION_ID_done = false;
  static get FARMING_GUILD_REGION_ID() {
    if (!FarmingContractManager.__f_FARMING_GUILD_REGION_ID_done) { FarmingContractManager.__f_FARMING_GUILD_REGION_ID_done = true; FarmingContractManager.__f_FARMING_GUILD_REGION_ID = 4922; }
    return FarmingContractManager.__f_FARMING_GUILD_REGION_ID;
  }
  static set FARMING_GUILD_REGION_ID(v) { FarmingContractManager.__f_FARMING_GUILD_REGION_ID = v; FarmingContractManager.__f_FARMING_GUILD_REGION_ID_done = true; }
  static __f_CONFIG_KEY_CONTRACT_done = false;
  static get CONFIG_KEY_CONTRACT() {
    if (!FarmingContractManager.__f_CONFIG_KEY_CONTRACT_done) { FarmingContractManager.__f_CONFIG_KEY_CONTRACT_done = true; FarmingContractManager.__f_CONFIG_KEY_CONTRACT = "contract"; }
    return FarmingContractManager.__f_CONFIG_KEY_CONTRACT;
  }
  static set CONFIG_KEY_CONTRACT(v) { FarmingContractManager.__f_CONFIG_KEY_CONTRACT = v; FarmingContractManager.__f_CONFIG_KEY_CONTRACT_done = true; }
  summary = SummaryState.UNKNOWN;
  contractCropState;
  client;
  itemManager;
  config;
  plugin;
  farmingWorld;
  farmingTracker;
  infoBoxManager;
  configManager;
  contract = null;
  infoBox;
  completionTime;

  static __fieldAnns = {
    summary: { type: "SummaryState", anns: ["Getter"], ctor: () => SummaryState },
    contractCropState: { type: "CropState", anns: ["Getter"], ctor: () => CropState },
    client: { type: "Client", anns: ["Inject"] },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    config: { type: "TimeTrackingConfig", anns: ["Inject"] },
    plugin: { type: "TimeTrackingPlugin", anns: ["Inject"], ctor: () => TimeTrackingPlugin },
    farmingWorld: { type: "FarmingWorld", anns: ["Inject"], ctor: () => FarmingWorld },
    farmingTracker: { type: "FarmingTracker", anns: ["Inject"], ctor: () => FarmingTracker },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    configManager: { type: "ConfigManager", anns: ["Inject"], ctor: () => ConfigManager },
    contract: { type: "Produce", anns: ["Getter"], ctor: () => Produce },
    infoBox: { type: "FarmingContractInfoBox", anns: ["Getter","Setter"], ctor: () => FarmingContractInfoBox },
    completionTime: { type: "long", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FarmingContractManager.__clinitDone) return;
    FarmingContractManager.__clinitDone = true;
  }

  setContract(contract) {
    (this.contract = contract);
    this.setStoredContract(contract);
    this.handleContractState();
  }

  hasContract() {
    return (this.contract != null);
  }

  getContractTab() {
    return (this.hasContract() ? this.contract.getPatchImplementation().getTab() : null);
  }

  getContractName() {
    return (this.hasContract() ? this.contract.getName() : null);
  }

  shouldHighlightFarmingTabPanel(patch) {
    let patchPrediction = this.farmingTracker.predictPatch(patch);
    if ((((((this.contract != null) && (patch.getRegion().getRegionID() == FarmingContractManager.FARMING_GUILD_REGION_ID)) && (this.contract.getPatchImplementation() == patch.getImplementation())) && (patchPrediction != null)) && (((this.summary == SummaryState.EMPTY) && ((patchPrediction.getProduce() == null) || (patchPrediction.getProduce() == Produce.WEEDS))) || __eq(patchPrediction.getProduce(), this.contract))))
    {
      return true;
    }
    return false;
  }

  loadContractFromConfig() {
    (this.contract = this.getStoredContract());
    this.handleContractState();
  }

  updateData(loc) {
    let oldSummary = this.summary;
    this.handleContractState();
    this.handleContractVarbit();
    if ((loc.getRegionID() == FarmingContractManager.FARMING_GUILD_REGION_ID))
    {
      this.handleInfoBox();
    }
    else
    {
      if ((this.infoBox != null))
      {
        this.infoBoxManager.removeInfoBox(this.infoBox);
        (this.infoBox = null);
      }
    }
    return (oldSummary != this.summary);
  }

  handleInfoBox() {
    if ((this.contract != ((this.infoBox == null) ? null : this.infoBox.getContract())))
    {
      if ((this.infoBox != null))
      {
        this.infoBoxManager.removeInfoBox(this.infoBox);
        (this.infoBox = null);
      }
      if ((this.contract != null))
      {
        (this.infoBox = new FarmingContractInfoBox(this.itemManager.getImage(this.contract.getItemID()), this.plugin, this.contract, this.config, this));
        this.infoBoxManager.addInfoBox(this.infoBox);
      }
    }
  }

  handleContractVarbit() {
    let contractComplete = this.client.getVarbitValue(VarbitID.FARMGUILD_CONTRACT_COMPLETE);
    if ((contractComplete > 0))
    {
      if ((this.contract != null))
      {
        this.setContract(null);
      }
      return;
    }
    let contractVarbitValue = this.client.getVarbitValue(VarbitID.FARMGUILD_CONTRACT_TYPE);
    let farmingContract = Produce.getByContractVarbitValue(contractVarbitValue);
    if ((farmingContract == this.contract))
    {
      return;
    }
    if (((contractVarbitValue != 0) && (farmingContract == null)))
    {
      return;
    }
    this.setContract(farmingContract);
  }

  handleContractState() {
    if ((this.contract == null))
    {
      (this.summary = SummaryState.UNKNOWN);
      return;
    }
    let patchImplementation = this.contract.getPatchImplementation();
    let hasEmptyPatch = false;
    let hasDiseasedPatch = false;
    let hasDeadPatch = false;
    (this.completionTime = Long.MAX_VALUE);
    (this.contractCropState = null);
    for (const patch of this.farmingWorld.getFarmingGuildRegion().getPatches())
    {
      if ((patch.getImplementation() != patchImplementation))
      {
        continue;
      }
      let prediction = this.farmingTracker.predictPatch(patch);
      if ((prediction == null))
      {
        continue;
      }
      let produce = prediction.getProduce();
      let state = prediction.getCropState();
      if ((this.completionTime == Long.MAX_VALUE))
      {
        if (((produce == null) || (produce == Produce.WEEDS)))
        {
          if ((!(hasDiseasedPatch || hasDeadPatch)))
          {
            (this.summary = SummaryState.EMPTY);
          }
          (hasEmptyPatch = true);
          continue;
        }
        if (((this.contract.getPatchImplementation().isHealthCheckRequired() && (state == CropState.HARVESTABLE)) && (!((hasEmptyPatch || hasDiseasedPatch) || hasDeadPatch))))
        {
          (this.summary = SummaryState.OCCUPIED);
          continue;
        }
      }
      if (((produce != this.contract) && (produce != Produce.ANYHERB)))
      {
        if (((!((hasEmptyPatch || hasDiseasedPatch) || hasDeadPatch)) && (this.completionTime == Long.MAX_VALUE)))
        {
          (this.summary = SummaryState.OCCUPIED);
        }
      }
      else
      {
        if (((state == CropState.DEAD) && (hasDiseasedPatch || (this.completionTime != Long.MAX_VALUE))))
        {
          continue;
        }
        if (((state == CropState.DISEASED) && (this.completionTime != Long.MAX_VALUE)))
        {
          continue;
        }
        (this.contractCropState = state);
        if ((this.contractCropState == CropState.DISEASED))
        {
          (hasDiseasedPatch = true);
          (this.summary = SummaryState.IN_PROGRESS);
        }
        else
        if ((this.contractCropState == CropState.DEAD))
        {
          (hasDeadPatch = true);
          (this.summary = SummaryState.IN_PROGRESS);
        }
        else
        {
          let estimatedTime = Math.min(prediction.getDoneEstimate(), this.completionTime);
          if ((estimatedTime <= Instant.now().getEpochSecond()))
          {
            (this.summary = SummaryState.COMPLETED);
            (this.completionTime = 0);
            break;
          }
          else
          {
            (this.summary = SummaryState.IN_PROGRESS);
            (this.completionTime = estimatedTime);
          }
        }
      }
    }
  }

  getStoredContract() {
    try {
      return Produce.getByItemID(Integer.parseInt(this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, FarmingContractManager.CONFIG_KEY_CONTRACT)));
    }
    catch (ignored)
    {
      return null;
    }
  }

  setStoredContract(contract) {
    if ((contract != null))
    {
      this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, FarmingContractManager.CONFIG_KEY_CONTRACT, String.valueOf(contract.getItemID()));
    }
    else
    {
      this.configManager.unsetRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, FarmingContractManager.CONFIG_KEY_CONTRACT);
    }
  }

}

