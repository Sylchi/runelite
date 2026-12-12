import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RunepouchConfig } from './RunepouchConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { RunepouchOverlay } from './RunepouchOverlay.js';

export class RunepouchPlugin extends Plugin {
  overlayManager;
  overlay;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "RunepouchOverlay", anns: ["Inject"], ctor: () => RunepouchOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunepouchPlugin.__clinitDone) return;
    RunepouchPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((RunepouchConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
  }

}

