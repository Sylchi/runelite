import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingRegion } from './FarmingRegion.js';
import { PatchImplementation } from './PatchImplementation.js';
import { PatchPrediction } from './PatchPrediction.js';
import { Produce } from './Produce.js';
import { Guice } from '../../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { EnumSet } from '../../../../../../../tools/runtime/java/util/EnumSet.js';
import { Client } from '../../../../api/Client.js';
import { GameState } from '../../../../api/GameState.js';
import { Player } from '../../../../api/Player.js';
import { WorldType } from '../../../../api/WorldType.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { Notifier } from '../../../Notifier.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { RuneScapeProfile } from '../../../config/RuneScapeProfile.js';
import { RuneScapeProfileType } from '../../../config/RuneScapeProfileType.js';
import { ItemManager } from '../../../game/ItemManager.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { mock } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { FarmingTracker } from './FarmingTracker.js';
import { FarmingWorld } from './FarmingWorld.js';

export class FarmingTrackerTest {
  farmingTracker;
  client;
  itemManager;
  configManager;
  config;
  farmingWorld;
  notifier;

  static __fieldAnns = {
    farmingTracker: { type: "FarmingTracker", anns: ["Inject"], ctor: () => FarmingTracker },
    client: { type: "Client", anns: ["Mock","Bind"] },
    itemManager: { type: "ItemManager", anns: ["Mock","Bind"], ctor: () => ItemManager },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    config: { type: "TimeTrackingConfig", anns: ["Mock","Bind"] },
    farmingWorld: { type: "FarmingWorld", anns: ["Mock","Bind"], ctor: () => FarmingWorld },
    notifier: { type: "Notifier", anns: ["Mock","Bind"], ctor: () => Notifier },
  };

  static __clinitDone = false;
  static __clinit() {
    if (FarmingTrackerTest.__clinitDone) return;
    FarmingTrackerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    when(this.client.getGameState()).thenReturn(GameState.LOGGED_IN);
    when(this.client.getWorldType()).thenReturn(EnumSet.noneOf((WorldType).class));
    let player = mock((Player).class);
    when(player.getName()).thenReturn("Adam");
    when(this.client.getLocalPlayer()).thenReturn(player);
  }

  testEmptyNotification() {
    let runeScapeProfile = new RuneScapeProfile("Adam", RuneScapeProfileType.STANDARD, (-1), null);
    let patchPrediction = new PatchPrediction(Produce.EMPTY_COMPOST_BIN, CropState.EMPTY, 0, 0, 0);
    let region = new FarmingRegion("Ardougne", 10548, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST));
    let patch = region.getPatches()[4];
    patch.setRegion(region);
    this.farmingTracker.sendNotification(runeScapeProfile, patchPrediction, patch);
  }

  testHarvestableNotification() {
    let runeScapeProfile = new RuneScapeProfile("Adam", RuneScapeProfileType.STANDARD, (-1), null);
    let patchPrediction = new PatchPrediction(Produce.RANARR, CropState.HARVESTABLE, 0, 0, 0);
    let region = new FarmingRegion("Ardougne", 10548, false, new FarmingPatch("North", VarbitID.FARMING_TRANSMIT_A, PatchImplementation.ALLOTMENT), new FarmingPatch("South", VarbitID.FARMING_TRANSMIT_B, PatchImplementation.ALLOTMENT), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_C, PatchImplementation.FLOWER), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_D, PatchImplementation.HERB), new FarmingPatch("", VarbitID.FARMING_TRANSMIT_E, PatchImplementation.COMPOST));
    let patch = region.getPatches()[3];
    patch.setRegion(region);
    this.farmingTracker.sendNotification(runeScapeProfile, patchPrediction, patch);
    verify(this.notifier).notify("Your Ranarr is ready to harvest in Ardougne.");
  }

}

