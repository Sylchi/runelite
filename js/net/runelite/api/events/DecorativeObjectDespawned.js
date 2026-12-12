import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { DecorativeObject } from '../DecorativeObject.js';
import { Tile } from '../Tile.js';

export class DecorativeObjectDespawned {
  tile;
  decorativeObject;

  getTile() {
    return this.tile;
  }

  setTile(v) {
    this.tile = v;
  }

  getDecorativeObject() {
    return this.decorativeObject;
  }

  setDecorativeObject(v) {
    this.decorativeObject = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DecorativeObjectDespawned.__clinitDone) return;
    DecorativeObjectDespawned.__clinitDone = true;
  }

}

