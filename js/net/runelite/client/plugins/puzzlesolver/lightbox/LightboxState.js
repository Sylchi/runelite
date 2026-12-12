import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { LightBox } from './LightBox.js';

export class LightboxState {
  state = new Array(LightBox.WIDTH);

  static __clinitDone = false;
  static __clinit() {
    if (LightboxState.__clinitDone) return;
    LightboxState.__clinitDone = true;
  }

  setState(x, y, s) {
    (this.state[x][y] = s);
  }

  getState(x, y) {
    return this.state[x][y];
  }

  diff(other) {
    let newState = new LightboxState();
    for (let i = 0; (i < LightBox.WIDTH); (i++))
    {
      for (let j = 0; (j < LightBox.HEIGHT); (j++))
      {
        (newState.state[i][j] = (this.state[i][j] ^ other.state[i][j]));
      }
    }
    return newState;
  }

}

