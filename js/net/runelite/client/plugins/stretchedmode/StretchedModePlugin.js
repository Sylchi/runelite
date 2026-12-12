import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StretchedModeConfig } from './StretchedModeConfig.js';
import { Client } from '../../../api/Client.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ResizeableChanged } from '../../../api/events/ResizeableChanged.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { MouseManager } from '../../input/MouseManager.js';
import { Plugin } from '../Plugin.js';
import { TranslateMouseListener } from './TranslateMouseListener.js';
import { TranslateMouseWheelListener } from './TranslateMouseWheelListener.js';

export class StretchedModePlugin extends Plugin {
  client;
  config;
  mouseManager;
  mouseListener;
  mouseWheelListener;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "StretchedModeConfig", anns: ["Inject"] },
    mouseManager: { type: "MouseManager", anns: ["Inject"], ctor: () => MouseManager },
    mouseListener: { type: "TranslateMouseListener", anns: ["Inject"], ctor: () => TranslateMouseListener },
    mouseWheelListener: { type: "TranslateMouseWheelListener", anns: ["Inject"], ctor: () => TranslateMouseWheelListener },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (StretchedModePlugin.__clinitDone) return;
    StretchedModePlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((StretchedModeConfig).class);
  }

  startUp() {
    this.mouseManager.registerMouseListener(0, this.mouseListener);
    this.mouseManager.registerMouseWheelListener(0, this.mouseWheelListener);
    this.client.setStretchedEnabled(true);
    this.updateConfig();
  }

  shutDown() {
    this.client.setStretchedEnabled(false);
    this.client.invalidateStretching(true);
    this.mouseManager.unregisterMouseListener(this.mouseListener);
    this.mouseManager.unregisterMouseWheelListener(this.mouseWheelListener);
  }

  onResizeableChanged(event) {
    this.client.invalidateStretching(true);
  }

  onConfigChanged(event) {
    if ((!__eq(event.getGroup(), "stretchedmode")))
    {
      return;
    }
    this.updateConfig();
  }

  updateConfig() {
    this.client.setStretchedIntegerScaling(this.config.integerScaling());
    this.client.setStretchedKeepAspectRatio(this.config.keepAspectRatio());
    this.client.setStretchedFast(this.config.increasedPerformance());
    this.client.setScalingFactor(this.config.scalingFactor());
    this.client.invalidateStretching(true);
  }

}

