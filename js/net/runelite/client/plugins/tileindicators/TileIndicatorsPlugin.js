import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TileIndicatorsConfig } from './TileIndicatorsConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { TileIndicatorsOverlay } from './TileIndicatorsOverlay.js';

export class TileIndicatorsPlugin extends Plugin {
  overlayManager;
  overlay;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "TileIndicatorsOverlay", anns: ["Inject"], ctor: () => TileIndicatorsOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TileIndicatorsPlugin.__clinitDone) return;
    TileIndicatorsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((TileIndicatorsConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

}

