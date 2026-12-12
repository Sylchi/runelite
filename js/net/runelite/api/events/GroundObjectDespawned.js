import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GroundObject } from '../GroundObject.js';
import { Tile } from '../Tile.js';

export class GroundObjectDespawned {
  tile;
  groundObject;

  getTile() {
    return this.tile;
  }

  setTile(v) {
    this.tile = v;
  }

  getGroundObject() {
    return this.groundObject;
  }

  setGroundObject(v) {
    this.groundObject = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GroundObjectDespawned.__clinitDone) return;
    GroundObjectDespawned.__clinitDone = true;
  }

}

