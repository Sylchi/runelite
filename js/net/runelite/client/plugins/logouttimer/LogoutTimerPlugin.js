import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LogoutTimerConfig } from './LogoutTimerConfig.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Client } from '../../../api/Client.js';
import { Constants } from '../../../api/Constants.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';

export class LogoutTimerPlugin extends Plugin {
  client;
  config;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "LogoutTimerConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LogoutTimerPlugin.__clinitDone) return;
    LogoutTimerPlugin.__clinitDone = true;
  }

  startUp() {
    this.client.setIdleTimeout((Math.trunc(((Duration.ofMinutes(this.config.getIdleTimeout()).toMillis()) | 0) / Constants.CLIENT_TICK_LENGTH)));
  }

  shutDown() {
    this.client.setIdleTimeout((Math.trunc(((Duration.ofMinutes(5).toMillis()) | 0) / Constants.CLIENT_TICK_LENGTH)));
  }

  provideConfig(configManager) {
    return configManager.getConfig((LogoutTimerConfig).class);
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), LogoutTimerConfig.GROUP))
    {
      this.client.setIdleTimeout((Math.trunc(((Duration.ofMinutes(this.config.getIdleTimeout()).toMillis()) | 0) / Constants.CLIENT_TICK_LENGTH)));
    }
  }

}

