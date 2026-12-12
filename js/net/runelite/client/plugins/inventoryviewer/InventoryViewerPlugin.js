import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { InventoryViewerConfig } from './InventoryViewerConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { KeyManager } from '../../input/KeyManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { HotkeyListener } from '../../util/HotkeyListener.js';
import { InventoryViewerOverlay } from './InventoryViewerOverlay.js';

export class InventoryViewerPlugin extends Plugin {
  config;
  overlay;
  overlayManager;
  keyManager;
  hotkeyListener = new (class extends HotkeyListener { hotkeyPressed() {
    this.overlay.toggle();
}
 })(() => this.config.toggleKeybind());

  static __fieldAnns = {
    config: { type: "InventoryViewerConfig", anns: ["Inject"] },
    overlay: { type: "InventoryViewerOverlay", anns: ["Inject"], ctor: () => InventoryViewerOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    keyManager: { type: "KeyManager", anns: ["Inject"], ctor: () => KeyManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryViewerPlugin.__clinitDone) return;
    InventoryViewerPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((InventoryViewerConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.keyManager.registerKeyListener(this.hotkeyListener);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.keyManager.unregisterKeyListener(this.hotkeyListener);
  }

}

