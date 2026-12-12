import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PyramidPlunderConfig } from './PyramidPlunderConfig.js';
import { PyramidPlunderTimer } from './PyramidPlunderTimer.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { WallObject } from '../../../api/WallObject.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { WallObjectSpawned } from '../../../api/events/WallObjectSpawned.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { PyramidPlunderOverlay } from './PyramidPlunderOverlay.js';

export class PyramidPlunderPlugin extends Plugin {
  static __f_PYRAMID_PLUNDER_DURATION_done = false;
  static get PYRAMID_PLUNDER_DURATION() {
    if (!PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION_done) { PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION_done = true; PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION = Duration.of_(501, RSTimeUnit.GAME_TICKS); }
    return PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION;
  }
  static set PYRAMID_PLUNDER_DURATION(v) { PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION = v; PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_DURATION_done = true; }
  static __f_PYRAMID_PLUNDER_REGION_done = false;
  static get PYRAMID_PLUNDER_REGION() {
    if (!PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION_done) { PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION_done = true; PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION = 7749; }
    return PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION;
  }
  static set PYRAMID_PLUNDER_REGION(v) { PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION = v; PyramidPlunderPlugin.__f_PYRAMID_PLUNDER_REGION_done = true; }
  static __f_TOMB_DOOR_WALL_IDS_done = false;
  static get TOMB_DOOR_WALL_IDS() {
    if (!PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS_done) { PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS_done = true; PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS = ImmutableSet.of_(ObjectID.NTK_TOMB_DOOR1, ObjectID.NTK_TOMB_DOOR2, ObjectID.NTK_TOMB_DOOR3, ObjectID.NTK_TOMB_DOOR4); }
    return PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS;
  }
  static set TOMB_DOOR_WALL_IDS(v) { PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS = v; PyramidPlunderPlugin.__f_TOMB_DOOR_WALL_IDS_done = true; }
  static __f_TOMB_DOOR_CLOSED_ID_done = false;
  static get TOMB_DOOR_CLOSED_ID() {
    if (!PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID_done) { PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID_done = true; PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID = ObjectID.NTK_TOMB_DOOR_NOANIM; }
    return PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID;
  }
  static set TOMB_DOOR_CLOSED_ID(v) { PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID = v; PyramidPlunderPlugin.__f_TOMB_DOOR_CLOSED_ID_done = true; }
  static __f_SPEARTRAP_ID_done = false;
  static get SPEARTRAP_ID() {
    if (!PyramidPlunderPlugin.__f_SPEARTRAP_ID_done) { PyramidPlunderPlugin.__f_SPEARTRAP_ID_done = true; PyramidPlunderPlugin.__f_SPEARTRAP_ID = ObjectID.NTK_SPEARTRAP_INMOTION; }
    return PyramidPlunderPlugin.__f_SPEARTRAP_ID;
  }
  static set SPEARTRAP_ID(v) { PyramidPlunderPlugin.__f_SPEARTRAP_ID = v; PyramidPlunderPlugin.__f_SPEARTRAP_ID_done = true; }
  static __f_URN_IDS_done = false;
  static get URN_IDS() {
    if (!PyramidPlunderPlugin.__f_URN_IDS_done) { PyramidPlunderPlugin.__f_URN_IDS_done = true; PyramidPlunderPlugin.__f_URN_IDS = ImmutableSet.of_(ObjectID.NTK_URN_TYPE1_MULTI_1, ObjectID.NTK_URN_TYPE1_MULTI_2, ObjectID.NTK_URN_TYPE1_MULTI_3, ObjectID.NTK_URN_TYPE1_MULTI_4, ObjectID.NTK_URN_TYPE1_MULTI_5, ObjectID.NTK_URN_TYPE2_MULTI_6, ObjectID.NTK_URN_TYPE2_MULTI_7, ObjectID.NTK_URN_TYPE2_MULTI_8, ObjectID.NTK_URN_TYPE2_MULTI_9, ObjectID.NTK_URN_TYPE2_MULTI_10, ObjectID.NTK_URN_TYPE3_MULTI_11, ObjectID.NTK_URN_TYPE3_MULTI_12, ObjectID.NTK_URN_TYPE3_MULTI_13, ObjectID.NTK_URN_TYPE3_MULTI_14, ObjectID.NTK_URN_TYPE3_MULTI_15); }
    return PyramidPlunderPlugin.__f_URN_IDS;
  }
  static set URN_IDS(v) { PyramidPlunderPlugin.__f_URN_IDS = v; PyramidPlunderPlugin.__f_URN_IDS_done = true; }
  static __f_URN_CLOSED_IDS_done = false;
  static get URN_CLOSED_IDS() {
    if (!PyramidPlunderPlugin.__f_URN_CLOSED_IDS_done) { PyramidPlunderPlugin.__f_URN_CLOSED_IDS_done = true; PyramidPlunderPlugin.__f_URN_CLOSED_IDS = ImmutableSet.of_(ObjectID.NTK_URN1_CLOSED, ObjectID.NTK_URN2_CLOSED, ObjectID.NTK_URN3_CLOSED); }
    return PyramidPlunderPlugin.__f_URN_CLOSED_IDS;
  }
  static set URN_CLOSED_IDS(v) { PyramidPlunderPlugin.__f_URN_CLOSED_IDS = v; PyramidPlunderPlugin.__f_URN_CLOSED_IDS_done = true; }
  static __f_GRAND_GOLD_CHEST_ID_done = false;
  static get GRAND_GOLD_CHEST_ID() {
    if (!PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID_done) { PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID_done = true; PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID = ObjectID.NTK_GOLDEN_CHEST_MULTI; }
    return PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID;
  }
  static set GRAND_GOLD_CHEST_ID(v) { PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID = v; PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_ID_done = true; }
  static __f_GRAND_GOLD_CHEST_CLOSED_ID_done = false;
  static get GRAND_GOLD_CHEST_CLOSED_ID() {
    if (!PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID_done) { PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID_done = true; PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID = ObjectID.NTK_GOLDEN_CHEST_CLOSED; }
    return PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID;
  }
  static set GRAND_GOLD_CHEST_CLOSED_ID(v) { PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID = v; PyramidPlunderPlugin.__f_GRAND_GOLD_CHEST_CLOSED_ID_done = true; }
  static __f_SARCOPHAGUS_ID_done = false;
  static get SARCOPHAGUS_ID() {
    if (!PyramidPlunderPlugin.__f_SARCOPHAGUS_ID_done) { PyramidPlunderPlugin.__f_SARCOPHAGUS_ID_done = true; PyramidPlunderPlugin.__f_SARCOPHAGUS_ID = ObjectID.NTK_SARCOPHAGUS_MULTI; }
    return PyramidPlunderPlugin.__f_SARCOPHAGUS_ID;
  }
  static set SARCOPHAGUS_ID(v) { PyramidPlunderPlugin.__f_SARCOPHAGUS_ID = v; PyramidPlunderPlugin.__f_SARCOPHAGUS_ID_done = true; }
  static __f_SARCOPHAGUS_CLOSED_ID_done = false;
  static get SARCOPHAGUS_CLOSED_ID() {
    if (!PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID_done) { PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID_done = true; PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID = ObjectID.NTK_SARCOPHAGUS; }
    return PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID;
  }
  static set SARCOPHAGUS_CLOSED_ID(v) { PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID = v; PyramidPlunderPlugin.__f_SARCOPHAGUS_CLOSED_ID_done = true; }
  client;
  config;
  overlayManager;
  overlay;
  infoBoxManager;
  itemManager;
  clientThread;
  tilesToHighlight = new HashMap();
  objectsToHighlight = new ArrayList();
  timer;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "PyramidPlunderConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "PyramidPlunderOverlay", anns: ["Inject"], ctor: () => PyramidPlunderOverlay },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    tilesToHighlight: { type: "Map", anns: ["Getter"] },
    objectsToHighlight: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PyramidPlunderPlugin.__clinitDone) return;
    PyramidPlunderPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((PyramidPlunderConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.tilesToHighlight.clear();
    this.objectsToHighlight.clear();
    this.overlayManager.remove(this.overlay);
    (this.timer = null);
    this.infoBoxManager.removeIf(__mref((PyramidPlunderTimer).class, "isInstance"));
    this.clientThread.invoke(() => {
      let ppWidget = this.client.getWidget(InterfaceID.NtkOverlay.CONTENT);
      if ((ppWidget != null))
      {
        ppWidget.setHidden(false);
      }
});
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      this.tilesToHighlight.clear();
      this.objectsToHighlight.clear();
    }
  }

  onGameTick(tick) {
    if (this.isInPyramidPlunder())
    {
      if ((this.timer == null))
      {
        let ppTimer = this.client.getVarbitValue(VarbitID.NTK_PLAYER_TIMER_COUNT);
        let remaining = PyramidPlunderPlugin.PYRAMID_PLUNDER_DURATION.minus(ppTimer, RSTimeUnit.GAME_TICKS);
        (this.timer = new PyramidPlunderTimer(remaining, this.itemManager.getImage(ItemID.NTK_JEWELLED_SCEPTRE_3), this, this.config, this.client));
        this.infoBoxManager.addInfoBox(this.timer);
      }
    }
    else
    if ((this.timer != null))
    {
      this.infoBoxManager.removeInfoBox(this.timer);
      (this.timer = null);
    }
  }

  onWallObjectSpawned(event) {
    let object = event.getWallObject();
    if (PyramidPlunderPlugin.TOMB_DOOR_WALL_IDS.contains(object.getId()))
    {
      this.tilesToHighlight.put(object, event.getTile());
    }
  }

  onGameObjectSpawned(event) {
    let object = event.getGameObject();
    if ((PyramidPlunderPlugin.SPEARTRAP_ID == object.getId()))
    {
      this.tilesToHighlight.put(object, event.getTile());
    }
    else
    if (((PyramidPlunderPlugin.URN_IDS.contains(object.getId()) || (PyramidPlunderPlugin.GRAND_GOLD_CHEST_ID == object.getId())) || (PyramidPlunderPlugin.SARCOPHAGUS_ID == object.getId())))
    {
      this.objectsToHighlight.add(object);
    }
  }

  isInPyramidPlunder() {
    return (((this.client.getLocalPlayer() != null) && (PyramidPlunderPlugin.PYRAMID_PLUNDER_REGION == this.client.getLocalPlayer().getWorldLocation().getRegionID())) && (this.client.getVarbitValue(VarbitID.NTK_PLAYER_TIMER_COUNT) > 0));
  }

}

export const GRAND_GOLD_CHEST_CLOSED_ID = PyramidPlunderPlugin.GRAND_GOLD_CHEST_CLOSED_ID;
export const GRAND_GOLD_CHEST_ID = PyramidPlunderPlugin.GRAND_GOLD_CHEST_ID;
export const SARCOPHAGUS_CLOSED_ID = PyramidPlunderPlugin.SARCOPHAGUS_CLOSED_ID;
export const SARCOPHAGUS_ID = PyramidPlunderPlugin.SARCOPHAGUS_ID;
export const SPEARTRAP_ID = PyramidPlunderPlugin.SPEARTRAP_ID;
export const TOMB_DOOR_CLOSED_ID = PyramidPlunderPlugin.TOMB_DOOR_CLOSED_ID;
export const TOMB_DOOR_WALL_IDS = PyramidPlunderPlugin.TOMB_DOOR_WALL_IDS;
export const URN_CLOSED_IDS = PyramidPlunderPlugin.URN_CLOSED_IDS;
export const URN_IDS = PyramidPlunderPlugin.URN_IDS;

