import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Player } from '../Player.js';

export class PlayerSpawned {
  player;

  static __clinitDone = false;
  static __clinit() {
    if (PlayerSpawned.__clinitDone) return;
    PlayerSpawned.__clinitDone = true;
  }

  getActor() {
    return this.player;
  }

}

