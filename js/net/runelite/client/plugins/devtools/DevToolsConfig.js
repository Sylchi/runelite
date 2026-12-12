import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { Notification } from '../../config/Notification.js';

export class DevToolsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DevToolsConfig.__clinitDone) return;
    DevToolsConfig.__clinitDone = true;
  }

  inspectorAlwaysOnTop(...__args) {
    if (__args.length === 0) {
      return this.inspectorAlwaysOnTop$0(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'boolean') return this.inspectorAlwaysOnTop$1(...__args);
    }
  }

  inspectorAlwaysOnTop$0() {
    return false;
  }

  inspectorAlwaysOnTop$1(value_) {
  }

  swingInspectorHotkey() {
    return Keybind.NOT_SET;
  }

  notification() {
    return Notification.ON;
  }

}

