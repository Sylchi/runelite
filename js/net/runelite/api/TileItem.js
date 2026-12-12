import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Renderable } from './Renderable.js';

export class TileItem extends Renderable {
  OWNERSHIP_NONE = 0;
  OWNERSHIP_SELF = 1;
  OWNERSHIP_OTHER = 2;
  OWNERSHIP_GROUP = 3;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TileItem.__clinitDone) return;
    TileItem.__clinitDone = true;
  }

  getId() {
  }

  getQuantity() {
  }

  getVisibleTime() {
  }

  getDespawnTime() {
  }

  getOwnership() {
  }

  isPrivate() {
  }

}

export const OWNERSHIP_GROUP = TileItem.OWNERSHIP_GROUP;
export const OWNERSHIP_NONE = TileItem.OWNERSHIP_NONE;
export const OWNERSHIP_OTHER = TileItem.OWNERSHIP_OTHER;
export const OWNERSHIP_SELF = TileItem.OWNERSHIP_SELF;

