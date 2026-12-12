import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Instant } from '../../../../tools/runtime/java/time/Instant.js';
import { ChronoUnit } from '../../../../tools/runtime/java/time/temporal/ChronoUnit.js';
import { GameState } from '../api/GameState.js';
import { GameStateChanged } from '../api/events/GameStateChanged.js';
import { EventBus } from './eventbus/EventBus.js';
import { RuntimeConfig } from './RuntimeConfig.js';
import { RuntimeConfigLoader } from './RuntimeConfigLoader.js';

export class RuntimeConfigRefresher {
  managedRuntimeConfig;
  configLoader;
  nextRefreshAt = this.nextRefreshTime();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    managedRuntimeConfig: { type: "RuntimeConfig", anns: ["Nullable"], ctor: () => RuntimeConfig },
  };

  static __ctorParams = {
    3: [{ type: "RuntimeConfig", ctor: () => RuntimeConfig }, { type: "RuntimeConfigLoader", ctor: () => RuntimeConfigLoader }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(managedRuntimeConfig, configLoader, eventBus) {
    (this.managedRuntimeConfig = managedRuntimeConfig);
    (this.configLoader = configLoader);
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuntimeConfigRefresher.__clinitDone) return;
    RuntimeConfigRefresher.__clinitDone = true;
  }

  onGameStateChanged(event) {
    if ((event.getGameState() != GameState.LOGIN_SCREEN))
    {
      return;
    }
    if (Instant.now().isBefore(this.nextRefreshAt))
    {
      RuntimeConfigRefresher.log.debug("Skipping runtimeConfig refresh, next refresh at {}", this.nextRefreshAt);
      return;
    }
    if ((this.managedRuntimeConfig == null))
    {
      RuntimeConfigRefresher.log.debug("Skipping runtimeConfig refresh, current one is null");
      return;
    }
    this.configLoader.fetch().thenAccept(__mref(this, "refreshConfig"));
    (this.nextRefreshAt = this.nextRefreshTime());
  }

  nextRefreshTime() {
    return Instant.now().plus(10, ChronoUnit.MINUTES);
  }

  refreshConfig(runtimeConfig) {
    this.managedRuntimeConfig.refresh(runtimeConfig);
    RuntimeConfigRefresher.log.debug("Successfully refreshed the runtimeConfig");
  }

}

