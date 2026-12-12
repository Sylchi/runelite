import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class InventoryGridConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryGridConfig.__clinitDone) return;
    InventoryGridConfig.__clinitDone = true;
  }

  showItem() {
    return true;
  }

  showGrid() {
    return true;
  }

  showHighlight() {
    return true;
  }

  gridColor() {
    return new Color(255, 255, 255, 45);
  }

  highlightColor() {
    return new Color(0, 255, 0, 45);
  }

}

