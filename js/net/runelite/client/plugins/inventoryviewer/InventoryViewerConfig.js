import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InventoryViewerConfig extends Config {
  GROUP = "inventoryViewer";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryViewerConfig.__clinitDone) return;
    InventoryViewerConfig.__clinitDone = true;
  }

  toggleKeybind() {
    return Keybind.NOT_SET;
  }

  hiddenDefault() {
    return false;
  }

  hideIfInventoryActive() {
    return false;
  }

}

