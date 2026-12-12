import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Tile } from '../Tile.js';
import { WallObject } from '../WallObject.js';

export class WallObjectDespawned {
  tile;
  wallObject;

  getTile() {
    return this.tile;
  }

  setTile(v) {
    this.tile = v;
  }

  getWallObject() {
    return this.wallObject;
  }

  setWallObject(v) {
    this.wallObject = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (WallObjectDespawned.__clinitDone) return;
    WallObjectDespawned.__clinitDone = true;
  }

}

