import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class GameState {
  static UNKNOWN = Object.assign(new GameState(), { __enumName: "UNKNOWN" });
  static STARTING = Object.assign(new GameState(), { __enumName: "STARTING" });
  static LOGIN_SCREEN = Object.assign(new GameState(), { __enumName: "LOGIN_SCREEN" });
  static LOGIN_SCREEN_AUTHENTICATOR = Object.assign(new GameState(), { __enumName: "LOGIN_SCREEN_AUTHENTICATOR" });
  static LOGGING_IN = Object.assign(new GameState(), { __enumName: "LOGGING_IN" });
  static LOADING = Object.assign(new GameState(), { __enumName: "LOADING" });
  static LOGGED_IN = Object.assign(new GameState(), { __enumName: "LOGGED_IN" });
  static CONNECTION_LOST = Object.assign(new GameState(), { __enumName: "CONNECTION_LOST" });
  static HOPPING = Object.assign(new GameState(), { __enumName: "HOPPING" });
  name() { return this.__enumName; }
  static values() { return [GameState.UNKNOWN, GameState.STARTING, GameState.LOGIN_SCREEN, GameState.LOGIN_SCREEN_AUTHENTICATOR, GameState.LOGGING_IN, GameState.LOADING, GameState.LOGGED_IN, GameState.CONNECTION_LOST, GameState.HOPPING]; }

  state = 0;

  getState() {
    return this.state;
  }

  setState(v) {
    this.state = v;
  }

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(state) {
    (this.state = state);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameState.__clinitDone) return;
    GameState.__clinitDone = true;
  }

  static of_(state) {
    GameState.__clinit();
    for (const gs of GameState.values())
    {
      if ((gs.state == state))
      {
        return gs;
      }
    }
    return GameState.UNKNOWN;
  }

}

