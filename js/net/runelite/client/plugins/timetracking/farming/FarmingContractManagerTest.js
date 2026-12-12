import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { FarmingPatch } from './FarmingPatch.js';
import { PatchPrediction } from './PatchPrediction.js';
import { Produce } from './Produce.js';
import { Guice } from '../../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../../api/Client.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { Notifier } from '../../../Notifier.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { SummaryState } from '../SummaryState.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { ClientToolbar } from '../../../ui/ClientToolbar.js';
import { InfoBoxManager } from '../../../ui/overlay/infobox/InfoBoxManager.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { any } from '../../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { FarmingContractManager } from './FarmingContractManager.js';
import { FarmingTracker } from './FarmingTracker.js';
import { FarmingWorld } from './FarmingWorld.js';

export class FarmingContractManagerTest {
  farmingGuildPatches = new HashMap();
  farmingContractManager;
  farmingWorld;
  config;
  client;
  farmingTracker;
  configManager;
  notifier;
  itemManager;
  infoBoxManager;
  executor;
  clientToolbar;

  static __fieldAnns = {
    farmingContractManager: { type: "FarmingContractManager", anns: ["Inject"], ctor: () => FarmingContractManager },
    farmingWorld: { type: "FarmingWorld", anns: ["Inject"], ctor: () => FarmingWorld },
    config: { type: "TimeTrackingConfig", anns: ["Mock","Bind"] },
    client: { type: "Client", anns: ["Mock","Bind"] },
    farmingTracker: { type: "FarmingTracker", anns: ["Mock","Bind"], ctor: () => FarmingTracker },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Mock","Bind"], ctor: () => InfoBoxManager },
    executor: { type: "ScheduledExecutorService", anns: ["Mock","Bind"] },
    clientToolbar: { type: "ClientToolbar", anns: ["Mock","Bind"], ctor: () => ClientToolbar },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FarmingContractManagerTest.__clinitDone) return;
    FarmingContractManagerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    for (const p of this.farmingWorld.getFarmingGuildRegion().getPatches())
    {
      this.farmingGuildPatches.put(p.getVarbit(), p);
    }
    when(this.farmingTracker.predictPatch(any((FarmingPatch).class))).thenReturn(new PatchPrediction(null, null, 0, 0, 0));
  }

  cabbageContractOnionHarvestableAndCabbageHarvestable() {
    let unixNow = Instant.now().getEpochSecond();
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.COMPLETED, this.farmingContractManager.getSummary());
  }

  cabbageContractOnionHarvestableAndPotatoHarvestable() {
    let unixNow = Instant.now().getEpochSecond();
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.POTATO, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.OCCUPIED, this.farmingContractManager.getSummary());
  }

  cabbageContractOnionHarvestableAndEmptyPatch() {
    let unixNow = Instant.now().getEpochSecond();
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.EMPTY, this.farmingContractManager.getSummary());
  }

  cabbageContractOnionHarvestableAndCabbageGrowing() {
    let unixNow = Instant.now().getEpochSecond();
    let expectedTime = (unixNow + 60);
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expectedTime, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.GROWING, this.farmingContractManager.getContractCropState());
    assertEquals(expectedTime, this.farmingContractManager.getCompletionTime());
  }

  cabbageContractOnionHarvestableAndCabbageDiseased() {
    let unixNow = Instant.now().getEpochSecond();
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DISEASED, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DISEASED, this.farmingContractManager.getContractCropState());
  }

  cabbageContractOnionHarvestableAndCabbageDead() {
    let unixNow = Instant.now().getEpochSecond();
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.ONION, CropState.HARVESTABLE, unixNow, 3, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DEAD, this.farmingContractManager.getContractCropState());
  }

  cabbageContractCabbageGrowingAndCabbageDead() {
    let unixNow = Instant.now().getEpochSecond();
    let expected = (unixNow + 60);
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expected, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
  }

  cabbageContractCabbageHarvestableAndCabbageDead() {
    let unixNow = Instant.now().getEpochSecond();
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DEAD, 0, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.COMPLETED, this.farmingContractManager.getSummary());
  }

  cabbageContractTwoCabbagesGrowing() {
    let unixNow = Instant.now().getEpochSecond();
    let expected1 = (unixNow + 60);
    let expected2 = (unixNow + 120);
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expected1, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expected2, 1, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.GROWING, this.farmingContractManager.getContractCropState());
    assertEquals(expected1, this.farmingContractManager.getCompletionTime());
  }

  cabbageContractCabbageGrowingAndCabbageDiseased() {
    let unixNow = Instant.now().getEpochSecond();
    let expectedTime = (unixNow + 60);
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DISEASED, 0, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expectedTime, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.GROWING, this.farmingContractManager.getContractCropState());
    assertEquals(expectedTime, this.farmingContractManager.getCompletionTime());
  }

  cabbageContractCabbageDiseasedAndCabbageGrowing() {
    let unixNow = Instant.now().getEpochSecond();
    let expectedTime = (unixNow + 60);
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.GROWING, expectedTime, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DISEASED, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.GROWING, this.farmingContractManager.getContractCropState());
    assertEquals(expectedTime, this.farmingContractManager.getCompletionTime());
  }

  cabbageContractCabbageDeadAndCabbageDiseased() {
    let patch1 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    let patch2 = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_D);
    assertNotNull(patch1);
    assertNotNull(patch2);
    when(this.farmingTracker.predictPatch(patch1)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DISEASED, 0, 2, 3));
    when(this.farmingTracker.predictPatch(patch2)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DISEASED, this.farmingContractManager.getContractCropState());
  }

  cabbageContractCabbageHarvestableAndEmptyPatch() {
    let unixNow = Instant.now().getEpochSecond();
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.COMPLETED, this.farmingContractManager.getSummary());
  }

  cabbageContractCabbageDiseasedAndEmptyPatch() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DISEASED, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DISEASED, this.farmingContractManager.getContractCropState());
  }

  cabbageContractCabbageDeadAndEmptyPatch() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_C);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.CABBAGE, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.CABBAGE);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DEAD, this.farmingContractManager.getContractCropState());
  }

  redberriesContractRedberriesHarvestable() {
    let unixNow = Instant.now().getEpochSecond();
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.REDBERRIES, CropState.HARVESTABLE, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.OCCUPIED, this.farmingContractManager.getSummary());
  }

  redberriesContractRedberriesGrown() {
    let unixNow = Instant.now().getEpochSecond();
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.REDBERRIES, CropState.GROWING, unixNow, 3, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.COMPLETED, this.farmingContractManager.getSummary());
  }

  redberriesContractRedberriesGrowing() {
    let unixNow = Instant.now().getEpochSecond();
    let expectedCompletion = (unixNow + 60);
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.REDBERRIES, CropState.GROWING, expectedCompletion, 2, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.GROWING, this.farmingContractManager.getContractCropState());
    assertEquals(expectedCompletion, this.farmingContractManager.getCompletionTime());
  }

  redberriesContractRedberriesDiseased() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.REDBERRIES, CropState.DISEASED, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DISEASED, this.farmingContractManager.getContractCropState());
  }

  redberriesContractRedberriesDead() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.REDBERRIES, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DEAD, this.farmingContractManager.getContractCropState());
  }

  redberriesContractCadavaDead() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_B);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.CADAVABERRIES, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.REDBERRIES);
    assertEquals(SummaryState.OCCUPIED, this.farmingContractManager.getSummary());
  }

  guamContractGuamDead() {
    let patch = this.farmingGuildPatches.get_(VarbitID.FARMING_TRANSMIT_E);
    assertNotNull(patch);
    when(this.farmingTracker.predictPatch(patch)).thenReturn(new PatchPrediction(Produce.GUAM, CropState.DEAD, 0, 2, 3));
    this.farmingContractManager.setContract(Produce.GUAM);
    assertEquals(SummaryState.IN_PROGRESS, this.farmingContractManager.getSummary());
    assertEquals(CropState.DEAD, this.farmingContractManager.getContractCropState());
  }

}

