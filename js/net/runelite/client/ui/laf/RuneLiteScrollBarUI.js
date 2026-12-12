import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FlatScrollBarUI } from '../../../../../../tools/runtime/com/formdev/flatlaf/ui/FlatScrollBarUI.js';

export class RuneLiteScrollBarUI extends FlatScrollBarUI {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteScrollBarUI.__clinitDone) return;
    RuneLiteScrollBarUI.__clinitDone = true;
  }

  static createUI(c) {
    RuneLiteScrollBarUI.__clinit();
    let bar = c;
    bar.setUnitIncrement(16);
    return new RuneLiteScrollBarUI();
  }

}

