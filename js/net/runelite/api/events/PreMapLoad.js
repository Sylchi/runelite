import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Scene } from '../Scene.js';
import { WorldView } from '../WorldView.js';

export class PreMapLoad {
  worldView;
  scene;

  static __clinitDone = false;
  static __clinit() {
    if (PreMapLoad.__clinitDone) return;
    PreMapLoad.__clinitDone = true;
  }

}

