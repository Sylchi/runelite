import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemIdentificationConfig } from './ItemIdentificationConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ItemIdentificationOverlay } from './ItemIdentificationOverlay.js';

export class ItemIdentificationPlugin extends Plugin {
  overlayManager;
  overlay;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "ItemIdentificationOverlay", anns: ["Inject"], ctor: () => ItemIdentificationOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemIdentificationPlugin.__clinitDone) return;
    ItemIdentificationPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((ItemIdentificationConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

}

