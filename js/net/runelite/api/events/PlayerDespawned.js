import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Player } from '../Player.js';

export class PlayerDespawned {
  player;

  static __clinitDone = false;
  static __clinit() {
    if (PlayerDespawned.__clinitDone) return;
    PlayerDespawned.__clinitDone = true;
  }

  getActor() {
    return this.player;
  }

}

