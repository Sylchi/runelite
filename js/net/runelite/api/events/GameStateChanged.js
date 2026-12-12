import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { GameState } from '../GameState.js';

export class GameStateChanged {
  gameState;

  getGameState() {
    return this.gameState;
  }

  setGameState(v) {
    this.gameState = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameStateChanged.__clinitDone) return;
    GameStateChanged.__clinitDone = true;
  }

}

