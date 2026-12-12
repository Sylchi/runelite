import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { DefaultWorldConfig } from './DefaultWorldConfig.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { WorldChanged } from '../../../api/events/WorldChanged.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { WorldService } from '../../game/WorldService.js';
import { Plugin } from '../Plugin.js';
import { WorldUtil } from '../../util/WorldUtil.js';

export class DefaultWorldPlugin extends Plugin {
  client;
  clientThread;
  config;
  worldService;
  safeMode;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    config: { type: "DefaultWorldConfig", anns: ["Inject"] },
    worldService: { type: "WorldService", anns: ["Inject"], ctor: () => WorldService },
    safeMode: { type: "boolean", anns: ["Inject","Named(safeMode)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (DefaultWorldPlugin.__clinitDone) return;
    DefaultWorldPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invokeLater(() => {
      if ((this.client.getGameState().getState() < GameState.LOGIN_SCREEN.getState()))
      {
        return false;
      }
      this.applyWorld();
      return true;
});
  }

  getConfig(configManager) {
    return configManager.getConfig((DefaultWorldConfig).class);
  }

  onWorldChanged(worldChanged) {
    let world = this.client.getWorld();
    this.config.lastWorld(world);
    DefaultWorldPlugin.log.debug("Saving last world {}", world);
  }

  applyWorld() {
    if (((this.client.getGameState() != GameState.LOGIN_SCREEN) || this.safeMode))
    {
      return;
    }
    let newWorld = (this.config.useLastWorld() ? this.config.lastWorld() : this.config.getWorld());
    let correctedWorld = ((newWorld < 300) ? (newWorld + 300) : newWorld);
    if (((correctedWorld <= 300) || (this.client.getWorld() == correctedWorld)))
    {
      return;
    }
    let worldResult = this.worldService.getWorlds();
    if ((worldResult == null))
    {
      DefaultWorldPlugin.log.warn("Failed to lookup worlds.");
      return;
    }
    let world = worldResult.findWorld(correctedWorld);
    if ((world == null))
    {
      DefaultWorldPlugin.log.warn("World {} not found.", correctedWorld);
      return;
    }
    if ((world.getTypes().contains(WorldType.BETA_WORLD) || world.getTypes().contains(WorldType.NOSAVE_MODE)))
    {
      DefaultWorldPlugin.log.debug("Skipping world {}", world);
      return;
    }
    let rsWorld = this.client.createWorld();
    rsWorld.setActivity(world.getActivity());
    rsWorld.setAddress(world.getAddress());
    rsWorld.setId(world.getId());
    rsWorld.setPlayerCount(world.getPlayers());
    rsWorld.setLocation(world.getRegion().getId());
    rsWorld.setTypes(WorldUtil.toWorldTypes(world.getTypes()));
    this.client.changeWorld(rsWorld);
    DefaultWorldPlugin.log.debug("Applied new world {}", correctedWorld);
  }

}

