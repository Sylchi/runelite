import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Client } from '../../api/Client.js';
import { Constants } from '../../api/Constants.js';
import { DecorativeObject } from '../../api/DecorativeObject.js';
import { GameObject } from '../../api/GameObject.js';
import { GameState } from '../../api/GameState.js';
import { GroundObject } from '../../api/GroundObject.js';
import { ItemContainer } from '../../api/ItemContainer.js';
import { ItemLayer } from '../../api/ItemLayer.js';
import { NPC } from '../../api/NPC.js';
import { Node } from '../../api/Node.js';
import { Player } from '../../api/Player.js';
import { Scene } from '../../api/Scene.js';
import { Tile } from '../../api/Tile.js';
import { TileItem } from '../../api/TileItem.js';
import { WallObject } from '../../api/WallObject.js';
import { WorldEntity } from '../../api/WorldEntity.js';
import { WorldView } from '../../api/WorldView.js';
import { DecorativeObjectSpawned } from '../../api/events/DecorativeObjectSpawned.js';
import { GameObjectSpawned } from '../../api/events/GameObjectSpawned.js';
import { GroundObjectSpawned } from '../../api/events/GroundObjectSpawned.js';
import { ItemContainerChanged } from '../../api/events/ItemContainerChanged.js';
import { ItemSpawned } from '../../api/events/ItemSpawned.js';
import { NpcSpawned } from '../../api/events/NpcSpawned.js';
import { PlayerSpawned } from '../../api/events/PlayerSpawned.js';
import { WallObjectSpawned } from '../../api/events/WallObjectSpawned.js';
import { WorldEntitySpawned } from '../../api/events/WorldEntitySpawned.js';
import { ClientThread } from '../callback/ClientThread.js';
import { EventBus } from '../eventbus/EventBus.js';

export class GameEventManager {
  eventBus = new EventBus();
  client;
  clientThread;

  static __ctorParams = {
    2: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }],
  };

  constructor(client, clientThread) {
    (this.client = client);
    (this.clientThread = clientThread);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameEventManager.__clinitDone) return;
    GameEventManager.__clinitDone = true;
  }

  forEachTile(wv, consumer) {
    let scene = wv.getScene();
    let tiles = scene.getTiles();
    for (let z = 0; (z < Constants.MAX_Z); (z++))
    {
      for (let x = 0; (x < wv.getSizeX()); (x++))
      {
        for (let y = 0; (y < wv.getSizeY()); (y++))
        {
          let tile = tiles[z][x][y];
          if ((tile == null))
          {
            continue;
          }
          consumer.accept(tile);
          if ((tile.getBridge() != null))
          {
            consumer.accept(tile.getBridge());
          }
        }
      }
    }
  }

  simulateGameEvents(...__args) {
    if (__args.length === 1) {
      return this.simulateGameEvents$1(...__args);
      return this.simulateGameEvents$1(...__args);
    }
  }

  simulateGameEvents$1(subscriber) {
    if ((this.client.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    this.clientThread.invoke(() => {
      this.eventBus.register(subscriber);
      for (const itemContainer of this.client.getItemContainers())
      {
        this.eventBus.post(new ItemContainerChanged(itemContainer.getId(), itemContainer));
      }
      this.simulateGameEvents(this.client.getTopLevelWorldView());
      this.eventBus.unregister(subscriber);
});
  }

  simulateGameEvents$1(wv) {
    for (const npc of wv.npcs())
    {
      if ((npc != null))
      {
        let npcSpawned = new NpcSpawned(npc);
        this.eventBus.post(npcSpawned);
      }
    }
    for (const player of wv.players())
    {
      if ((player != null))
      {
        let playerSpawned = new PlayerSpawned(player);
        this.eventBus.post(playerSpawned);
      }
    }
    this.forEachTile(wv, (tile) => {
      let wallObject = tile.getWallObject();
      if ((wallObject != null))
      {
        let objectSpawned = new WallObjectSpawned();
        objectSpawned.setTile(tile);
        objectSpawned.setWallObject(wallObject);
        this.eventBus.post(objectSpawned);
      }
      let decorativeObject = tile.getDecorativeObject();
      if ((decorativeObject != null))
      {
        let objectSpawned = new DecorativeObjectSpawned();
        objectSpawned.setTile(tile);
        objectSpawned.setDecorativeObject(decorativeObject);
        this.eventBus.post(objectSpawned);
      }
      let groundObject = tile.getGroundObject();
      if ((groundObject != null))
      {
        let objectSpawned = new GroundObjectSpawned();
        objectSpawned.setTile(tile);
        objectSpawned.setGroundObject(groundObject);
        this.eventBus.post(objectSpawned);
      }
      for (const object of tile.getGameObjects())
      {
        if ((object != null))
        {
          if (__eq(object.getSceneMinLocation(), tile.getSceneLocation()))
          {
            let objectSpawned = new GameObjectSpawned();
            objectSpawned.setTile(tile);
            objectSpawned.setGameObject(object);
            this.eventBus.post(objectSpawned);
          }
        }
      }
      let itemLayer = tile.getItemLayer();
      if ((itemLayer != null))
      {
        let current = itemLayer.getTop();
        while ((current instanceof TileItem))
        {
          let item = current;
          (current = current.getNext());
          let itemSpawned = new ItemSpawned(tile, item);
          this.eventBus.post(itemSpawned);
        }
      }
});
    for (const we of wv.worldEntities())
    {
      this.eventBus.post(new WorldEntitySpawned(we));
      this.simulateGameEvents(we.getWorldView());
    }
  }

}

