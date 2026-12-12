import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MouseHighlightConfig } from './MouseHighlightConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { MouseHighlightOverlay } from './MouseHighlightOverlay.js';

export class MouseHighlightPlugin extends Plugin {
  overlayManager;
  overlay;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "MouseHighlightOverlay", anns: ["Inject"], ctor: () => MouseHighlightOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MouseHighlightPlugin.__clinitDone) return;
    MouseHighlightPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((MouseHighlightConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

}

