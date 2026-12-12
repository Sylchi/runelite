import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { FpsConfig } from './FpsConfig.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { FocusChanged } from '../../../api/events/FocusChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { DrawManager } from '../../ui/DrawManager.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { FpsDrawListener } from './FpsDrawListener.js';
import { FpsOverlay } from './FpsOverlay.js';

export class FpsPlugin extends Plugin {
  static __f_CONFIG_GROUP_KEY_done = false;
  static get CONFIG_GROUP_KEY() {
    if (!FpsPlugin.__f_CONFIG_GROUP_KEY_done) { FpsPlugin.__f_CONFIG_GROUP_KEY_done = true; FpsPlugin.__f_CONFIG_GROUP_KEY = "fpscontrol"; }
    return FpsPlugin.__f_CONFIG_GROUP_KEY;
  }
  static set CONFIG_GROUP_KEY(v) { FpsPlugin.__f_CONFIG_GROUP_KEY = v; FpsPlugin.__f_CONFIG_GROUP_KEY_done = true; }
  overlayManager;
  overlay;
  drawListener;
  drawManager;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "FpsOverlay", anns: ["Inject"], ctor: () => FpsOverlay },
    drawListener: { type: "FpsDrawListener", anns: ["Inject"], ctor: () => FpsDrawListener },
    drawManager: { type: "DrawManager", anns: ["Inject"], ctor: () => DrawManager },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (FpsPlugin.__clinitDone) return;
    FpsPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((FpsConfig).class);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), FpsPlugin.CONFIG_GROUP_KEY))
    {
      this.drawListener.reloadConfig();
    }
  }

  onFocusChanged(event) {
    this.drawListener.onFocusChanged(event);
    this.overlay.onFocusChanged(event);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
    this.drawManager.registerEveryFrameListener(this.drawListener);
    this.drawListener.reloadConfig();
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.drawManager.unregisterEveryFrameListener(this.drawListener);
  }

}

