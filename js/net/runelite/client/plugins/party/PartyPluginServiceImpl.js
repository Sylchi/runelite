import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyPluginService } from './PartyPluginService.js';
import { PartyPlugin } from './PartyPlugin.js';

export class PartyPluginServiceImpl {
  plugin;

  static __ctorParams = {
    1: [{ type: "PartyPlugin", ctor: () => PartyPlugin }],
  };

  constructor(plugin) {
    (this.plugin = plugin);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyPluginServiceImpl.__clinitDone) return;
    PartyPluginServiceImpl.__clinitDone = true;
  }

  getPartyData(memberId) {
    return this.plugin.getPartyData(memberId);
  }

}

