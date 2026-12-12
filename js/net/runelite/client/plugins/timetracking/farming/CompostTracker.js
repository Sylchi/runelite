import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CompostState } from './CompostState.js';
import { PatchImplementation } from './PatchImplementation.js';
import { ImmutableSet } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../../tools/runtime/java/time/Instant.js';
import { Arrays } from '../../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../../tools/runtime/java/util/HashMap.js';
import { Pattern } from '../../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../../api/ChatMessageType.js';
import { Client } from '../../../../api/Client.js';
import { GameObject } from '../../../../api/GameObject.js';
import { ObjectComposition } from '../../../../api/ObjectComposition.js';
import { Tile } from '../../../../api/Tile.js';
import { LocalPoint } from '../../../../api/coords/LocalPoint.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../../api/events/GameStateChanged.js';
import { MenuOptionClicked } from '../../../../api/events/MenuOptionClicked.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { Widget } from '../../../../api/widgets/Widget.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { TimeTrackingConfig } from '../TimeTrackingConfig.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';
import { FarmingPatch } from './FarmingPatch.js';
import { FarmingWorld } from './FarmingWorld.js';

export class CompostTracker {
  static __f_COMPOST_ACTION_TIMEOUT_done = false;
  static get COMPOST_ACTION_TIMEOUT() {
    if (!CompostTracker.__f_COMPOST_ACTION_TIMEOUT_done) { CompostTracker.__f_COMPOST_ACTION_TIMEOUT_done = true; CompostTracker.__f_COMPOST_ACTION_TIMEOUT = Duration.ofSeconds(30); }
    return CompostTracker.__f_COMPOST_ACTION_TIMEOUT;
  }
  static set COMPOST_ACTION_TIMEOUT(v) { CompostTracker.__f_COMPOST_ACTION_TIMEOUT = v; CompostTracker.__f_COMPOST_ACTION_TIMEOUT_done = true; }
  static __f_COMPOST_USED_ON_PATCH_done = false;
  static get COMPOST_USED_ON_PATCH() {
    if (!CompostTracker.__f_COMPOST_USED_ON_PATCH_done) { CompostTracker.__f_COMPOST_USED_ON_PATCH_done = true; CompostTracker.__f_COMPOST_USED_ON_PATCH = Pattern.compile("You treat the .+ with (?<compostType>ultra|super|)compost\\."); }
    return CompostTracker.__f_COMPOST_USED_ON_PATCH;
  }
  static set COMPOST_USED_ON_PATCH(v) { CompostTracker.__f_COMPOST_USED_ON_PATCH = v; CompostTracker.__f_COMPOST_USED_ON_PATCH_done = true; }
  static __f_FERTILE_SOIL_CAST_done = false;
  static get FERTILE_SOIL_CAST() {
    if (!CompostTracker.__f_FERTILE_SOIL_CAST_done) { CompostTracker.__f_FERTILE_SOIL_CAST_done = true; CompostTracker.__f_FERTILE_SOIL_CAST = Pattern.compile("^The .+ has been treated with (?<compostType>ultra|super|)compost"); }
    return CompostTracker.__f_FERTILE_SOIL_CAST;
  }
  static set FERTILE_SOIL_CAST(v) { CompostTracker.__f_FERTILE_SOIL_CAST = v; CompostTracker.__f_FERTILE_SOIL_CAST_done = true; }
  static __f_ALREADY_TREATED_done = false;
  static get ALREADY_TREATED() {
    if (!CompostTracker.__f_ALREADY_TREATED_done) { CompostTracker.__f_ALREADY_TREATED_done = true; CompostTracker.__f_ALREADY_TREATED = Pattern.compile("This .+ has already been (treated|fertilised) with (?<compostType>ultra|super|)compost(?: - the spell can't make it any more fertile)?\\."); }
    return CompostTracker.__f_ALREADY_TREATED;
  }
  static set ALREADY_TREATED(v) { CompostTracker.__f_ALREADY_TREATED = v; CompostTracker.__f_ALREADY_TREATED_done = true; }
  static __f_INSPECT_PATCH_done = false;
  static get INSPECT_PATCH() {
    if (!CompostTracker.__f_INSPECT_PATCH_done) { CompostTracker.__f_INSPECT_PATCH_done = true; CompostTracker.__f_INSPECT_PATCH = Pattern.compile("This is an? .+\\. The soil has been treated with (?<compostType>ultra|super|)compost\\..*"); }
    return CompostTracker.__f_INSPECT_PATCH;
  }
  static set INSPECT_PATCH(v) { CompostTracker.__f_INSPECT_PATCH = v; CompostTracker.__f_INSPECT_PATCH_done = true; }
  static __f_COMPOST_ITEMS_done = false;
  static get COMPOST_ITEMS() {
    if (!CompostTracker.__f_COMPOST_ITEMS_done) { CompostTracker.__f_COMPOST_ITEMS_done = true; CompostTracker.__f_COMPOST_ITEMS = ImmutableSet.of_(ItemID.BUCKET_COMPOST, ItemID.BUCKET_SUPERCOMPOST, ItemID.BUCKET_ULTRACOMPOST, ItemID.BOTTOMLESS_COMPOST_BUCKET_FILLED); }
    return CompostTracker.__f_COMPOST_ITEMS;
  }
  static set COMPOST_ITEMS(v) { CompostTracker.__f_COMPOST_ITEMS = v; CompostTracker.__f_COMPOST_ITEMS_done = true; }
  client;
  farmingWorld;
  configManager;
  pendingCompostActions = new HashMap();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    pendingCompostActions: { type: "Map", anns: ["VisibleForTesting"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CompostTracker.__clinitDone) return;
    CompostTracker.__clinitDone = true;
  }

  static configKey(fp) {
    CompostTracker.__clinit();
    return ((fp.configKey() + ".") + TimeTrackingConfig.COMPOST);
  }

  setCompostState(fp, state) {
    CompostTracker.log.debug("Storing compost state [{}] for patch [{}]", state, fp);
    if ((state == null))
    {
      this.configManager.unsetRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, CompostTracker.configKey(fp));
    }
    else
    {
      this.configManager.setRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, CompostTracker.configKey(fp), state);
    }
  }

  getCompostState(fp) {
    return this.configManager.getRSProfileConfiguration(TimeTrackingConfig.CONFIG_GROUP, CompostTracker.configKey(fp), (CompostState).class);
  }

  onMenuOptionClicked(e) {
    if ((!this.isCompostAction(e)))
    {
      return;
    }
    let patchDef = this.client.getObjectDefinition(e.getId());
    let actionLocation = WorldPoint.fromScene(this.client, e.getParam0(), e.getParam1(), this.client.getPlane());
    let targetPatch = this.farmingWorld.getRegionsForLocation(actionLocation).stream().flatMap((fr) => Arrays.stream(fr.getPatches())).filter((fp) => (fp.getVarbit() == patchDef.getVarbitId())).filter((fp) => ((fp.getImplementation() != PatchImplementation.COMPOST) && (fp.getImplementation() != PatchImplementation.BIG_COMPOST))).findFirst().orElse(null);
    if ((targetPatch == null))
    {
      return;
    }
    CompostTracker.log.debug("Storing pending compost action for patch [{}]", targetPatch);
    let pc = new PendingCompost(Instant.now().plus(CompostTracker.COMPOST_ACTION_TIMEOUT), actionLocation, targetPatch);
    this.pendingCompostActions.put(targetPatch, pc);
  }

  isCompostAction(e) {
    switch (e.getMenuAction()) {
      case (typeof WIDGET_TARGET_ON_GAME_OBJECT === 'undefined' ? null : WIDGET_TARGET_ON_GAME_OBJECT):
      case (typeof GAME_OBJECT_FIRST_OPTION === 'undefined' ? null : GAME_OBJECT_FIRST_OPTION):
      case (typeof GAME_OBJECT_SECOND_OPTION === 'undefined' ? null : GAME_OBJECT_SECOND_OPTION):
      case (typeof GAME_OBJECT_THIRD_OPTION === 'undefined' ? null : GAME_OBJECT_THIRD_OPTION):
      case (typeof GAME_OBJECT_FOURTH_OPTION === 'undefined' ? null : GAME_OBJECT_FOURTH_OPTION):
      case (typeof GAME_OBJECT_FIFTH_OPTION === 'undefined' ? null : GAME_OBJECT_FIFTH_OPTION):
      default:
    }
  }

  onChatMessage(e) {
    if (((e.getType() != ChatMessageType.GAMEMESSAGE) && (e.getType() != ChatMessageType.SPAM)))
    {
      return;
    }
    let compostUsed = CompostTracker.determineCompostUsed(e.getMessage());
    if ((compostUsed == null))
    {
      return;
    }
    this.expirePendingActions();
    this.pendingCompostActions.values().stream().filter(__mref(this, "playerIsBesidePatch")).findFirst().ifPresent((pc) => {
      this.setCompostState(pc.getFarmingPatch(), compostUsed);
      this.pendingCompostActions.remove(pc.getFarmingPatch());
});
  }

  onGameStateChanged(e) {
    switch (e.getGameState()) {
      case (typeof LOGGED_IN === 'undefined' ? null : LOGGED_IN):
      case (typeof LOADING === 'undefined' ? null : LOADING):
      default:
    }
  }

  playerIsBesidePatch(pendingCompost) {
    let localPatchLocation = LocalPoint.fromWorld(this.client, pendingCompost.getPatchLocation());
    if ((localPatchLocation == null))
    {
      return false;
    }
    let patchVarb = pendingCompost.getFarmingPatch().getVarbit();
    let patchTile = this.client.getScene().getTiles()[this.client.getPlane()][localPatchLocation.getSceneX()][localPatchLocation.getSceneY()];
    let patchObject = null;
    for (const go of patchTile.getGameObjects())
    {
      if (((go != null) && (this.client.getObjectDefinition(go.getId()).getVarbitId() == patchVarb)))
      {
        (patchObject = go);
        break;
      }
    }
    (patchObject != null);
    let playerPos = this.client.getLocalPlayer().getWorldLocation();
    let playerX = playerPos.getX();
    let playerY = playerPos.getY();
    let patchBase = pendingCompost.getPatchLocation();
    let minX = patchBase.getX();
    let minY = patchBase.getY();
    let maxX = ((minX + patchObject.sizeX()) - 1);
    let maxY = ((minY + patchObject.sizeY()) - 1);
    return ((((playerX >= (minX - 1)) && (playerX <= (maxX + 1))) && (playerY >= (minY - 1))) && (playerY <= (maxY + 1)));
  }

  expirePendingActions() {
    this.pendingCompostActions.values().removeIf((e) => Instant.now().isAfter(e.getTimeout()));
  }

  static determineCompostUsed(chatMessage) {
    CompostTracker.__clinit();
    if ((!chatMessage.contains("compost")))
    {
      return null;
    }
    let matcher;
    if (((((matcher = CompostTracker.COMPOST_USED_ON_PATCH.matcher(chatMessage)).matches() || (matcher = CompostTracker.FERTILE_SOIL_CAST.matcher(chatMessage)).find()) || (matcher = CompostTracker.ALREADY_TREATED.matcher(chatMessage)).matches()) || (matcher = CompostTracker.INSPECT_PATCH.matcher(chatMessage)).matches()))
    {
      let compostGroup = matcher.group("compostType");
      switch (compostGroup) {
        case "ultra":
        case "super":
        default:
      }
    }
    return null;
  }

}


export class PendingCompost {
  timeout;
  patchLocation;
  farmingPatch;

  static __clinitDone = false;
  static __clinit() {
    if (PendingCompost.__clinitDone) return;
    PendingCompost.__clinitDone = true;
  }

}

