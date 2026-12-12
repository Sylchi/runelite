import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GameObject } from '../GameObject.js';
import { Tile } from '../Tile.js';

export class GameObjectDespawned {
  tile;
  gameObject;

  getTile() {
    return this.tile;
  }

  setTile(v) {
    this.tile = v;
  }

  getGameObject() {
    return this.gameObject;
  }

  setGameObject(v) {
    this.gameObject = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameObjectDespawned.__clinitDone) return;
    GameObjectDespawned.__clinitDone = true;
  }

}

