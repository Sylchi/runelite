import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { WorldClient } from './WorldClient.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Comparator } from '../../../../../tools/runtime/java/util/Comparator.js';
import { Client } from '../../api/Client.js';
import { GameState } from '../../api/GameState.js';
import { EventBus } from '../eventbus/EventBus.js';
import { WorldsFetch } from '../events/WorldsFetch.js';
import { RunnableExceptionLogger } from '../util/RunnableExceptionLogger.js';
import { HttpUrl } from '../../../../../tools/runtime/okhttp3/HttpUrl.js';
import { OkHttpClient } from '../../../../../tools/runtime/okhttp3/OkHttpClient.js';
import { Math } from '../../../../../tools/runtime/java/lang/Math.js';

export class WorldService {
  static __f_WORLD_FETCH_TIMER_done = false;
  static get WORLD_FETCH_TIMER() {
    if (!WorldService.__f_WORLD_FETCH_TIMER_done) { WorldService.__f_WORLD_FETCH_TIMER_done = true; WorldService.__f_WORLD_FETCH_TIMER = (10 * 60); }
    return WorldService.__f_WORLD_FETCH_TIMER;
  }
  static set WORLD_FETCH_TIMER(v) { WorldService.__f_WORLD_FETCH_TIMER = v; WorldService.__f_WORLD_FETCH_TIMER_done = true; }
  client;
  scheduledExecutorService;
  worldClient;
  eventBus;
  firstRunFuture = new CompletableFuture();
  worlds;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ScheduledExecutorService" }, { type: "OkHttpClient", ctor: () => OkHttpClient }, { type: "HttpUrl", ctor: () => HttpUrl }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, scheduledExecutorService, okHttpClient, apiBase, eventBus) {
    (this.client = client);
    (this.scheduledExecutorService = scheduledExecutorService);
    (this.worldClient = new WorldClient(okHttpClient, apiBase));
    (this.eventBus = eventBus);
    scheduledExecutorService.execute(__mref(this, "tick"));
    scheduledExecutorService.scheduleWithFixedDelay(RunnableExceptionLogger.wrap(__mref(this, "tick")), ((Math.trunc(WorldService.WORLD_FETCH_TIMER / 2)) + (((WorldService.WORLD_FETCH_TIMER * Math.random())) | 0)), WorldService.WORLD_FETCH_TIMER, TimeUnit.SECONDS);
  }

  static __clinitDone = false;
  static __clinit() {
    if (WorldService.__clinitDone) return;
    WorldService.__clinitDone = true;
  }

  tick() {
    try {
      if (((this.worlds == null) || (this.client.getGameState() == GameState.LOGGED_IN)))
      {
        this.fetch();
      }
    }
    finally
    {
      this.firstRunFuture.complete(this.worlds);
    }
  }

  fetch() {
    WorldService.log.debug("Fetching worlds");
    try {
      let worldResult = this.worldClient.lookupWorlds();
      worldResult.getWorlds().sort(Comparator.comparingInt(__mref(World, "getId")));
      (this.worlds = worldResult);
      this.eventBus.post(new WorldsFetch(worldResult));
    }
    catch (ex)
    {
      WorldService.log.warn("Error looking up worlds", ex);
    }
  }

  refresh() {
    this.scheduledExecutorService.execute(__mref(this, "fetch"));
  }

  getWorlds() {
    if ((!this.firstRunFuture.isDone()))
    {
      try {
        return this.firstRunFuture.get_(10, TimeUnit.SECONDS);
      }
      catch (__e)
      {
        WorldService.log.warn("Failed to retrieve worlds on first run", e);
      }
    }
    return this.worlds;
  }

}

