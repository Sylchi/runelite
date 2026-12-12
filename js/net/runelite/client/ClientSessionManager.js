import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { IOException } from '../../../../tools/runtime/java/io/IOException.js';
import { Client } from '../api/Client.js';
import { GameState } from '../api/GameState.js';
import { ClientShutdown } from './events/ClientShutdown.js';
import { RunnableExceptionLogger } from './util/RunnableExceptionLogger.js';
import { Math } from '../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';
import { SessionClient } from './SessionClient.js';

export class ClientSessionManager {
  executorService;
  client;
  sessionClient;
  static __f_sessionId_done = false;
  static get sessionId() {
    if (!ClientSessionManager.__f_sessionId_done) { ClientSessionManager.__f_sessionId_done = true; ClientSessionManager.__f_sessionId = UUID.randomUUID(); }
    return ClientSessionManager.__f_sessionId;
  }
  static set sessionId(v) { ClientSessionManager.__f_sessionId = v; ClientSessionManager.__f_sessionId_done = true; }
  scheduledFuture;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    3: [{ type: "ScheduledExecutorService" }, { type: "Client" }, { type: "SessionClient", ctor: () => SessionClient }],
  };

  constructor(executorService, client, sessionClient) {
    (this.executorService = executorService);
    (this.client = client);
    (this.sessionClient = sessionClient);
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClientSessionManager.__clinitDone) return;
    ClientSessionManager.__clinitDone = true;
  }

  start() {
    (this.scheduledFuture = this.executorService.scheduleWithFixedDelay(RunnableExceptionLogger.wrap(__mref(this, "ping")), ((((5 * 60) * Math.random())) | 0), (10 * 60), TimeUnit.SECONDS));
  }

  onClientShutdown(e) {
    this.scheduledFuture.cancel(true);
  }

  ping() {
    if ((!this.isWorldHostValid()))
    {
      return;
    }
    let gameState = this.client.getGameState();
    let loggedIn = (gameState.getState() >= GameState.LOADING.getState());
    try {
      this.sessionClient.ping(ClientSessionManager.sessionId, loggedIn);
    }
    catch (ex)
    {
      ClientSessionManager.log.warn("Unable to ping session service", ex);
    }
  }

  isWorldHostValid() {
    let host = this.client.getWorldHost();
    return ((host != null) && host.endsWith(".runescape.com"));
  }

}

