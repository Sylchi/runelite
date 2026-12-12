import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InventoryGridConfig } from './InventoryGridConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InventoryGridOverlay } from './InventoryGridOverlay.js';

export class InventoryGridPlugin extends Plugin {
  overlay;
  overlayManager;

  static __fieldAnns = {
    overlay: { type: "InventoryGridOverlay", anns: ["Inject"], ctor: () => InventoryGridOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryGridPlugin.__clinitDone) return;
    InventoryGridPlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

  getConfig(configManager) {
    return configManager.getConfig((InventoryGridConfig).class);
  }

}

