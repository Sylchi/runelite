import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Player } from '../../api/Player.js';

export class PlayerLootReceived {
  player;
  items;

  static __clinitDone = false;
  static __clinit() {
    if (PlayerLootReceived.__clinitDone) return;
    PlayerLootReceived.__clinitDone = true;
  }

}

