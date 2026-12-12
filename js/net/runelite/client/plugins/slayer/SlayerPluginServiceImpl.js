import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SlayerPluginService } from './SlayerPluginService.js';
import { SlayerPlugin } from './SlayerPlugin.js';

export class SlayerPluginServiceImpl {
  plugin;

  static __ctorParams = {
    1: [{ type: "SlayerPlugin", ctor: () => SlayerPlugin }],
  };

  constructor(plugin) {
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SlayerPluginServiceImpl.__clinitDone) return;
    SlayerPluginServiceImpl.__clinitDone = true;
  }

  getTargets() {
    return this.plugin.getTargets();
  }

  getTask() {
    return this.plugin.getTaskName();
  }

  getTaskLocation() {
    return this.plugin.getTaskLocation();
  }

  getInitialAmount() {
    return this.plugin.getInitialAmount();
  }

  getRemainingAmount() {
    return this.plugin.getAmount();
  }

}

