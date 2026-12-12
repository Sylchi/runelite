import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ClueScrollService } from './ClueScrollService.js';
import { ClueScrollPlugin } from './ClueScrollPlugin.js';

export class ClueScrollServiceImpl {
  plugin;

  static __ctorParams = {
    1: [{ type: "ClueScrollPlugin", ctor: () => ClueScrollPlugin }],
  };

  constructor(plugin) {
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollServiceImpl.__clinitDone) return;
    ClueScrollServiceImpl.__clinitDone = true;
  }

  getClue() {
    return this.plugin.getClue();
  }

}

