import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { TileItem } from '../TileItem.js';
import { Tile } from '../Tile.js';

export class ItemQuantityChanged {
  item;
  tile;
  oldQuantity = 0;
  newQuantity = 0;

  static __clinitDone = false;
  static __clinit() {
    if (ItemQuantityChanged.__clinitDone) return;
    ItemQuantityChanged.__clinitDone = true;
  }

}

