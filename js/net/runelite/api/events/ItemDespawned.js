import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { TileItem } from '../TileItem.js';
import { Tile } from '../Tile.js';

export class ItemDespawned {
  tile;
  item;

  static __clinitDone = false;
  static __clinit() {
    if (ItemDespawned.__clinitDone) return;
    ItemDespawned.__clinitDone = true;
  }

}

