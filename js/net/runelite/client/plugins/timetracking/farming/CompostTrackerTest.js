import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CompostState } from './CompostState.js';
import { CompostTracker } from './CompostTracker.js';
import { Guice } from '../../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { GameObject } from '../../../../api/GameObject.js';
import { MenuAction } from '../../../../api/MenuAction.js';
import { ObjectComposition } from '../../../../api/ObjectComposition.js';
import { Player } from '../../../../api/Player.js';
import { Scene } from '../../../../api/Scene.js';
import { Tile } from '../../../../api/Tile.js';
import { WorldView } from '../../../../api/WorldView.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { assertThat } from '../../../../../../../tools/runtime/org/hamcrest/MatcherAssert.js';
import { is } from '../../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { ErrorCollector } from '../../../../../../../tools/runtime/org/junit/rules/ErrorCollector.js';
import { any } from '../../../../../../../tools/runtime/org/mockito/ArgumentMatchers.js';
import { mock } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verify } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { verifyNoInteractions } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingRegion } from './FarmingRegion.js';
import { FarmingWorld } from './FarmingWorld.js';

export class CompostTrackerTest {
  compostTracker;
  client;
  farmingWorld;
  configManager;
  farmingRegion;
  farmingPatch;
  patchObject;
  player;
  scene;
  tile;
  patchDef;
  collector = new ErrorCollector();
  static __f_PATCH_ID_done = false;
  static get PATCH_ID() {
    if (!CompostTrackerTest.__f_PATCH_ID_done) { CompostTrackerTest.__f_PATCH_ID_done = true; CompostTrackerTest.__f_PATCH_ID = 12345; }
    return CompostTrackerTest.__f_PATCH_ID;
  }
  static set PATCH_ID(v) { CompostTrackerTest.__f_PATCH_ID = v; CompostTrackerTest.__f_PATCH_ID_done = true; }
  static __f_PATCH_VARBIT_done = false;
  static get PATCH_VARBIT() {
    if (!CompostTrackerTest.__f_PATCH_VARBIT_done) { CompostTrackerTest.__f_PATCH_VARBIT_done = true; CompostTrackerTest.__f_PATCH_VARBIT = 54321; }
    return CompostTrackerTest.__f_PATCH_VARBIT;
  }
  static set PATCH_VARBIT(v) { CompostTrackerTest.__f_PATCH_VARBIT = v; CompostTrackerTest.__f_PATCH_VARBIT_done = true; }
  static __f_worldPoint_done = false;
  static get worldPoint() {
    if (!CompostTrackerTest.__f_worldPoint_done) { CompostTrackerTest.__f_worldPoint_done = true; CompostTrackerTest.__f_worldPoint = new WorldPoint(1, 2, 0); }
    return CompostTrackerTest.__f_worldPoint;
  }
  static set worldPoint(v) { CompostTrackerTest.__f_worldPoint = v; CompostTrackerTest.__f_worldPoint_done = true; }

  static __fieldAnns = {
    compostTracker: { type: "CompostTracker", anns: ["Inject"], ctor: () => CompostTracker },
    client: { type: "Client", anns: ["Mock","Bind"] },
    farmingWorld: { type: "FarmingWorld", anns: ["Mock","Bind"], ctor: () => FarmingWorld },
    configManager: { type: "ConfigManager", anns: ["Mock","Bind"], ctor: () => ConfigManager },
    farmingRegion: { type: "FarmingRegion", anns: ["Mock","Bind"], ctor: () => FarmingRegion },
    farmingPatch: { type: "FarmingPatch", anns: ["Mock","Bind"], ctor: () => FarmingPatch },
    patchObject: { type: "GameObject", anns: ["Mock","Bind"] },
    player: { type: "Player", anns: ["Mock","Bind"] },
    scene: { type: "Scene", anns: ["Mock","Bind"] },
    tile: { type: "Tile", anns: ["Mock","Bind"] },
    patchDef: { type: "ObjectComposition", anns: ["Mock","Bind"] },
    collector: { type: "ErrorCollector", anns: ["Rule"], ctor: () => ErrorCollector },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CompostTrackerTest.__clinitDone) return;
    CompostTrackerTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
    this.compostTracker.pendingCompostActions.clear();
    let wv = mock((WorldView).class);
    when(wv.getSizeX()).thenReturn(104);
    when(wv.getSizeY()).thenReturn(104);
    when(this.client.getTopLevelWorldView()).thenReturn(wv);
    when(this.client.findWorldViewFromWorldPoint(any((WorldPoint).class))).thenReturn(wv);
    when(this.client.getLocalPlayer()).thenReturn(this.player);
    when(this.player.getWorldLocation()).thenReturn(CompostTrackerTest.worldPoint);
    when(this.client.getScene()).thenReturn(this.scene);
    when(this.client.getObjectDefinition(CompostTrackerTest.PATCH_ID)).thenReturn(this.patchDef);
    when(this.scene.getTiles()).thenReturn([[null, [null, null, this.tile]]]);
    when(this.tile.getGameObjects()).thenReturn([this.patchObject]);
    when(this.farmingWorld.getRegionsForLocation(any())).thenReturn(Collections.singleton(this.farmingRegion));
    when(this.farmingRegion.getPatches()).thenReturn([this.farmingPatch]);
    when(this.farmingPatch.getVarbit()).thenReturn(CompostTrackerTest.PATCH_VARBIT);
    when(this.farmingPatch.configKey()).thenReturn("MOCK");
    when(this.patchObject.getId()).thenReturn(CompostTrackerTest.PATCH_ID);
    when(this.patchObject.sizeX()).thenReturn(1);
    when(this.patchObject.sizeY()).thenReturn(1);
    when(this.patchDef.getVarbitId()).thenReturn(CompostTrackerTest.PATCH_VARBIT);
  }

  setCompostState_storesNonNullChangesToConfig() {
    this.compostTracker.setCompostState(this.farmingPatch, CompostState.COMPOST);
    verify(this.configManager).setRSProfileConfiguration("timetracking", "MOCK.compost", CompostState.COMPOST);
  }

  setCompostState_storesNullChangesByClearingConfig() {
    this.compostTracker.setCompostState(this.farmingPatch, null);
    verify(this.configManager).unsetRSProfileConfiguration("timetracking", "MOCK.compost");
  }

  getCompostState_directlyReturnsFromConfig() {
    when(this.configManager.getRSProfileConfiguration("timetracking", "MOCK.compost", (CompostState).class)).thenReturn(CompostState.SUPERCOMPOST);
    assertThat(this.compostTracker.getCompostState(this.farmingPatch), is(CompostState.SUPERCOMPOST));
  }

  determineCompostUsed_returnsAppropriateCompostValues() {
    this.collector.checkThat(CompostTracker.determineCompostUsed("This is not a farming chat message."), is(null));
    this.collector.checkThat(CompostTracker.determineCompostUsed("Contains word compost but is not examine message."), is(null));
    this.collector.checkThat(CompostTracker.determineCompostUsed("This is an allotment. The soil has been treated with supercompost. The patch is empty and weeded."), is(CompostState.SUPERCOMPOST));
    this.collector.checkThat(CompostTracker.determineCompostUsed("This patch has already been fertilised with ultracompost - the spell can't make it any more fertile."), is(CompostState.ULTRACOMPOST));
    this.collector.checkThat(CompostTracker.determineCompostUsed("The herb patch has been treated with supercompost."), is(CompostState.SUPERCOMPOST));
    this.collector.checkThat(CompostTracker.determineCompostUsed("You treat the herb patch with ultracompost."), is(CompostState.ULTRACOMPOST));
    this.collector.checkThat(CompostTracker.determineCompostUsed("You treat the tree patch with compost."), is(CompostState.COMPOST));
    this.collector.checkThat(CompostTracker.determineCompostUsed("You treat the fruit tree patch with supercompost."), is(CompostState.SUPERCOMPOST));
  }

  onMenuOptionClicked_queuesPendingCompostForInspectActions() {
    let inspectPatchAction = mock((MenuOptionClicked).class);
    when(inspectPatchAction.getMenuAction()).thenReturn(MenuAction.GAME_OBJECT_SECOND_OPTION);
    when(inspectPatchAction.getMenuOption()).thenReturn("Inspect");
    when(inspectPatchAction.getId()).thenReturn(CompostTrackerTest.PATCH_ID);
    when(inspectPatchAction.getParam0()).thenReturn(1);
    when(inspectPatchAction.getParam1()).thenReturn(2);
    this.compostTracker.onMenuOptionClicked(inspectPatchAction);
    let actual = this.compostTracker.pendingCompostActions.get_(this.farmingPatch);
    assertThat(actual.getFarmingPatch(), is(this.farmingPatch));
    assertThat(actual.getPatchLocation(), is(new WorldPoint(1, 2, 0)));
  }

  onMenuOptionClicked_queuesPendingCompostForCompostActions() {
    let widget = mock((Widget).class);
    when(this.client.getSelectedWidget()).thenReturn(widget);
    when(widget.getItemId()).thenReturn(ItemID.BUCKET_ULTRACOMPOST);
    let inspectPatchAction = mock((MenuOptionClicked).class);
    when(inspectPatchAction.getMenuAction()).thenReturn(MenuAction.WIDGET_TARGET_ON_GAME_OBJECT);
    when(inspectPatchAction.getId()).thenReturn(CompostTrackerTest.PATCH_ID);
    when(inspectPatchAction.getParam0()).thenReturn(1);
    when(inspectPatchAction.getParam1()).thenReturn(2);
    this.compostTracker.onMenuOptionClicked(inspectPatchAction);
    let actual = this.compostTracker.pendingCompostActions.get_(this.farmingPatch);
    assertThat(actual.getFarmingPatch(), is(this.farmingPatch));
    assertThat(actual.getPatchLocation(), is(new WorldPoint(1, 2, 0)));
  }

  onMenuOptionClicked_queuesPendingCompostForFertileSoilSpellActions() {
    let widget = mock((Widget).class);
    when(this.client.getSelectedWidget()).thenReturn(widget);
    when(widget.getId()).thenReturn(InterfaceID.MagicSpellbook.FERTILE_SOIL);
    let inspectPatchAction = mock((MenuOptionClicked).class);
    when(inspectPatchAction.getMenuAction()).thenReturn(MenuAction.WIDGET_TARGET_ON_GAME_OBJECT);
    when(inspectPatchAction.getId()).thenReturn(CompostTrackerTest.PATCH_ID);
    when(inspectPatchAction.getParam0()).thenReturn(1);
    when(inspectPatchAction.getParam1()).thenReturn(2);
    this.compostTracker.onMenuOptionClicked(inspectPatchAction);
    let actual = this.compostTracker.pendingCompostActions.get_(this.farmingPatch);
    assertThat(actual.getFarmingPatch(), is(this.farmingPatch));
    assertThat(actual.getPatchLocation(), is(new WorldPoint(1, 2, 0)));
  }

  onChatMessage_ignoresInvalidTypes() {
    let chatEvent = mock((ChatMessage).class);
    when(chatEvent.getType()).thenReturn(ChatMessageType.PUBLICCHAT);
    this.compostTracker.onChatMessage(chatEvent);
    verifyNoInteractions(this.client);
    verifyNoInteractions(this.farmingWorld);
  }

  onChatMessage_handlesInspectMessages() {
    let chatEvent = mock((ChatMessage).class);
    when(chatEvent.getType()).thenReturn(ChatMessageType.SPAM);
    when(chatEvent.getMessage()).thenReturn("This is a tree patch. The soil has been treated with ultracompost. The patch is empty and weeded.");
    this.compostTracker.pendingCompostActions.put(this.farmingPatch, new CompostTracker.PendingCompost(Instant.MAX, CompostTrackerTest.worldPoint, this.farmingPatch));
    this.compostTracker.onChatMessage(chatEvent);
    verify(this.configManager).setRSProfileConfiguration("timetracking", "MOCK.compost", CompostState.ULTRACOMPOST);
  }

  onChatMessage_handlesBucketUseMessages() {
    let chatEvent = mock((ChatMessage).class);
    when(chatEvent.getType()).thenReturn(ChatMessageType.SPAM);
    when(chatEvent.getMessage()).thenReturn("You treat the herb patch with compost.");
    this.compostTracker.pendingCompostActions.put(this.farmingPatch, new CompostTracker.PendingCompost(Instant.MAX, CompostTrackerTest.worldPoint, this.farmingPatch));
    this.compostTracker.onChatMessage(chatEvent);
    verify(this.configManager).setRSProfileConfiguration("timetracking", "MOCK.compost", CompostState.COMPOST);
  }

  onChatMessage_handlesFertileSoilMessages() {
    let chatEvent = mock((ChatMessage).class);
    when(chatEvent.getType()).thenReturn(ChatMessageType.SPAM);
    when(chatEvent.getMessage()).thenReturn("The allotment has been treated with supercompost.");
    this.compostTracker.pendingCompostActions.put(this.farmingPatch, new CompostTracker.PendingCompost(Instant.MAX, CompostTrackerTest.worldPoint, this.farmingPatch));
    this.compostTracker.onChatMessage(chatEvent);
    verify(this.configManager).setRSProfileConfiguration("timetracking", "MOCK.compost", CompostState.SUPERCOMPOST);
  }

  onChatMessage_volcanicAsh() {
    let chatEvent = mock((ChatMessage).class);
    when(chatEvent.getType()).thenReturn(ChatMessageType.SPAM);
    when(chatEvent.getMessage()).thenReturn("The fruit tree patch has been treated with ultracompost consuming 2 of your volcanic ash.");
    this.compostTracker.pendingCompostActions.put(this.farmingPatch, new CompostTracker.PendingCompost(Instant.MAX, CompostTrackerTest.worldPoint, this.farmingPatch));
    this.compostTracker.onChatMessage(chatEvent);
    verify(this.configManager).setRSProfileConfiguration("timetracking", "MOCK.compost", CompostState.ULTRACOMPOST);
  }

}

