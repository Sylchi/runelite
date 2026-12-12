import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Plugin } from '../plugins/Plugin.js';

export class PluginChanged {
  plugin;
  loaded;

  getPlugin() {
    return this.plugin;
  }

  setPlugin(v) {
    this.plugin = v;
  }

  isLoaded() {
    return this.loaded;
  }

  setLoaded(v) {
    this.loaded = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PluginChanged.__clinitDone) return;
    PluginChanged.__clinitDone = true;
  }

}

