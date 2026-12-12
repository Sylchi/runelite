import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InteractHighlightConfig } from './InteractHighlightConfig.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { GroundObject } from '../../../api/GroundObject.js';
import { ItemLayer } from '../../../api/ItemLayer.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { Node } from '../../../api/Node.js';
import { Player } from '../../../api/Player.js';
import { Scene } from '../../../api/Scene.js';
import { Tile } from '../../../api/Tile.js';
import { TileItem } from '../../../api/TileItem.js';
import { TileObject } from '../../../api/TileObject.js';
import { WallObject } from '../../../api/WallObject.js';
import { WorldView } from '../../../api/WorldView.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { ItemDespawned } from '../../../api/events/ItemDespawned.js';
import { MenuOptionClicked } from '../../../api/events/MenuOptionClicked.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { PlayerDespawned } from '../../../api/events/PlayerDespawned.js';
import { PlayerSpawned } from '../../../api/events/PlayerSpawned.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { WidgetUtil } from '../../../api/widgets/WidgetUtil.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InteractHighlightOverlay } from './InteractHighlightOverlay.js';

export class InteractHighlightPlugin extends Plugin {
  overlayManager;
  interactHighlightOverlay;
  client;
  interactedObject;
  interactedItem;
  interactedActor;
  attacked;
  clickTick = 0;
  gameCycle = 0;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    interactHighlightOverlay: { type: "InteractHighlightOverlay", anns: ["Inject"], ctor: () => InteractHighlightOverlay },
    client: { type: "Client", anns: ["Inject"] },
    interactedObject: { type: "TileObject", anns: ["Getter(AccessLevel.PACKAGE)"] },
    interactedItem: { type: "TileItem", anns: ["Getter(AccessLevel.PACKAGE)"] },
    interactedActor: { type: "Actor", anns: ["Getter(AccessLevel.PACKAGE)","Nullable"] },
    attacked: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
    gameCycle: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InteractHighlightPlugin.__clinitDone) return;
    InteractHighlightPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((InteractHighlightConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.interactHighlightOverlay);
  }

  shutDown() {
    this.overlayManager.remove(this.interactHighlightOverlay);
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOADING))
    {
      (this.interactedObject = null);
    }
  }

  onNpcSpawned(event) {
    let localPlayer = this.client.getLocalPlayer();
    let npc = event.getNpc();
    if (((localPlayer != null) && (npc == localPlayer.getInteracting())))
    {
      (this.interactedActor = npc);
    }
  }

  onNpcDespawned(npcDespawned) {
    if ((npcDespawned.getNpc() == this.interactedActor))
    {
      (this.interactedActor = null);
    }
  }

  onPlayerSpawned(event) {
    let localPlayer = this.client.getLocalPlayer();
    let otherPlayer = event.getPlayer();
    if (((localPlayer != null) && (otherPlayer == localPlayer.getInteracting())))
    {
      (this.interactedActor = otherPlayer);
    }
  }

  onPlayerDespawned(event) {
    if ((event.getPlayer() == this.interactedActor))
    {
      (this.interactedActor = null);
    }
  }

  onItemDespawned(event) {
    if ((event.getItem() == this.interactedItem))
    {
      (this.interactedObject = null);
      (this.interactedItem = null);
    }
  }

  onGameTick(gameTick) {
    if ((((this.client.getTickCount() > this.clickTick) && (this.client.getLocalDestinationLocation() == null)) && (this.interactedActor == null)))
    {
      (this.interactedObject = null);
      (this.interactedItem = null);
    }
  }

  onInteractingChanged(interactingChanged) {
    if (((interactingChanged.getSource() == this.client.getLocalPlayer()) && (this.client.getTickCount() > this.clickTick)))
    {
      let target = interactingChanged.getTarget();
      (this.interactedObject = null);
      (this.interactedItem = null);
      (this.interactedActor = target);
      (this.attacked = ((target != null) && (target.getCombatLevel() > 0)));
    }
  }

  onMenuOptionClicked(menuOptionClicked) {
    switch (menuOptionClicked.getMenuAction()) {
      case (typeof WIDGET_TARGET_ON_GAME_OBJECT === 'undefined' ? null : WIDGET_TARGET_ON_GAME_OBJECT):
      case (typeof GAME_OBJECT_FIRST_OPTION === 'undefined' ? null : GAME_OBJECT_FIRST_OPTION):
      case (typeof GAME_OBJECT_SECOND_OPTION === 'undefined' ? null : GAME_OBJECT_SECOND_OPTION):
      case (typeof GAME_OBJECT_THIRD_OPTION === 'undefined' ? null : GAME_OBJECT_THIRD_OPTION):
      case (typeof GAME_OBJECT_FOURTH_OPTION === 'undefined' ? null : GAME_OBJECT_FOURTH_OPTION):
      case (typeof GAME_OBJECT_FIFTH_OPTION === 'undefined' ? null : GAME_OBJECT_FIFTH_OPTION):
      case (typeof WIDGET_TARGET_ON_NPC === 'undefined' ? null : WIDGET_TARGET_ON_NPC):
      case (typeof NPC_FIRST_OPTION === 'undefined' ? null : NPC_FIRST_OPTION):
      case (typeof NPC_SECOND_OPTION === 'undefined' ? null : NPC_SECOND_OPTION):
      case (typeof NPC_THIRD_OPTION === 'undefined' ? null : NPC_THIRD_OPTION):
      case (typeof NPC_FOURTH_OPTION === 'undefined' ? null : NPC_FOURTH_OPTION):
      case (typeof NPC_FIFTH_OPTION === 'undefined' ? null : NPC_FIFTH_OPTION):
      case (typeof WIDGET_TARGET_ON_PLAYER === 'undefined' ? null : WIDGET_TARGET_ON_PLAYER):
      case (typeof PLAYER_FIRST_OPTION === 'undefined' ? null : PLAYER_FIRST_OPTION):
      case (typeof PLAYER_SECOND_OPTION === 'undefined' ? null : PLAYER_SECOND_OPTION):
      case (typeof PLAYER_THIRD_OPTION === 'undefined' ? null : PLAYER_THIRD_OPTION):
      case (typeof PLAYER_FOURTH_OPTION === 'undefined' ? null : PLAYER_FOURTH_OPTION):
      case (typeof PLAYER_FIFTH_OPTION === 'undefined' ? null : PLAYER_FIFTH_OPTION):
      case (typeof PLAYER_SIXTH_OPTION === 'undefined' ? null : PLAYER_SIXTH_OPTION):
      case (typeof PLAYER_SEVENTH_OPTION === 'undefined' ? null : PLAYER_SEVENTH_OPTION):
      case (typeof PLAYER_EIGHTH_OPTION === 'undefined' ? null : PLAYER_EIGHTH_OPTION):
      case (typeof WIDGET_TARGET_ON_GROUND_ITEM === 'undefined' ? null : WIDGET_TARGET_ON_GROUND_ITEM):
      case (typeof GROUND_ITEM_FIRST_OPTION === 'undefined' ? null : GROUND_ITEM_FIRST_OPTION):
      case (typeof GROUND_ITEM_SECOND_OPTION === 'undefined' ? null : GROUND_ITEM_SECOND_OPTION):
      case (typeof GROUND_ITEM_THIRD_OPTION === 'undefined' ? null : GROUND_ITEM_THIRD_OPTION):
      case (typeof GROUND_ITEM_FOURTH_OPTION === 'undefined' ? null : GROUND_ITEM_FOURTH_OPTION):
      case (typeof GROUND_ITEM_FIFTH_OPTION === 'undefined' ? null : GROUND_ITEM_FIFTH_OPTION):
      case (typeof WIDGET_TARGET_ON_WIDGET === 'undefined' ? null : WIDGET_TARGET_ON_WIDGET):
      case (typeof WALK === 'undefined' ? null : WALK):
      default:
    }
  }

  findTileObject(worldId, x, y, id) {
    let wv = this.client.getWorldView(worldId);
    let offset = ((worldId == WorldView.TOPLEVEL) ? (Math.trunc((Constants.EXTENDED_SCENE_SIZE - Constants.SCENE_SIZE) / 2)) : 0);
    (x += offset);
    (y += offset);
    let scene = wv.getScene();
    let tiles = scene.getExtendedTiles();
    let tile = tiles[wv.getPlane()][x][y];
    if ((tile != null))
    {
      for (const gameObject of tile.getGameObjects())
      {
        if (((gameObject != null) && this.objIdEquals(id, gameObject.getId())))
        {
          return gameObject;
        }
      }
      let wallObject = tile.getWallObject();
      if (((wallObject != null) && this.objIdEquals(id, wallObject.getId())))
      {
        return wallObject;
      }
      let decorativeObject = tile.getDecorativeObject();
      if (((decorativeObject != null) && this.objIdEquals(id, decorativeObject.getId())))
      {
        return decorativeObject;
      }
      let groundObject = tile.getGroundObject();
      if (((groundObject != null) && this.objIdEquals(id, groundObject.getId())))
      {
        return groundObject;
      }
    }
    return null;
  }

  objIdEquals(id1, id2) {
    if ((id1 == id2))
    {
      return true;
    }
    let obj = this.client.getObjectDefinition(id2);
    (obj = ((obj.getImpostorIds() == null) ? obj : obj.getImpostor()));
    return ((obj != null) && (obj.getId() == id1));
  }

  findItemLayer(worldId, x, y) {
    let wv = this.client.getWorldView(worldId);
    let offset = ((worldId == WorldView.TOPLEVEL) ? (Math.trunc((Constants.EXTENDED_SCENE_SIZE - Constants.SCENE_SIZE) / 2)) : 0);
    (x += offset);
    (y += offset);
    let scene = wv.getScene();
    let tiles = scene.getExtendedTiles();
    let tile = tiles[wv.getPlane()][x][y];
    if ((tile != null))
    {
      return tile.getItemLayer();
    }
    return null;
  }

  findItem(layer, id) {
    if ((layer == null))
    {
      return null;
    }
    let current = layer.getTop();
    while ((current instanceof TileItem))
    {
      let item = current;
      (current = current.getNext());
      if ((item.getId() == id))
      {
        return item;
      }
    }
    return null;
  }

}

