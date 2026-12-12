import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LowMemoryConfig } from './LowMemoryConfig.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { BeforeRender } from '../../../api/events/BeforeRender.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';

export class LowMemoryPlugin extends Plugin {
  client;
  clientThread;
  config;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "LowMemoryConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LowMemoryPlugin.__clinitDone) return;
    LowMemoryPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invoke(() => {
      if ((this.client.getGameState().getState() >= GameState.LOGIN_SCREEN.getState()))
      {
        this.client.changeMemoryMode(this.config.lowDetail());
      }
});
  }

  shutDown() {
    this.clientThread.invoke(() => this.client.changeMemoryMode(false));
  }

  provideConfig(configManager) {
    return configManager.getConfig((LowMemoryConfig).class);
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.STARTING))
    {
      this.client.changeMemoryMode(false);
    }
    else
    if ((gameStateChanged.getGameState() == GameState.LOGIN_SCREEN))
    {
      this.client.changeMemoryMode(this.config.lowDetail());
    }
  }

  onConfigChanged(configChanged) {
    if (__eq(configChanged.getGroup(), LowMemoryConfig.GROUP))
    {
      this.clientThread.invoke(() => {
        if ((this.client.getGameState().getState() >= GameState.LOGIN_SCREEN.getState()))
        {
          this.client.changeMemoryMode(this.config.lowDetail());
        }
});
    }
  }

  onBeforeRender(beforeRender) {
    let wv = this.client.getTopLevelWorldView();
    if ((wv == null))
    {
      return;
    }
    wv.getScene().setMinLevel((this.config.hideLowerPlanes() ? wv.getPlane() : 0));
  }

}

