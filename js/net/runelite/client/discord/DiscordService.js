import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Strings } from '../../../../../tools/runtime/com/google/common/base/Strings.js';
import { DiscordDisconnected } from './events/DiscordDisconnected.js';
import { DiscordErrored } from './events/DiscordErrored.js';
import { DiscordJoinGame } from './events/DiscordJoinGame.js';
import { DiscordJoinRequest } from './events/DiscordJoinRequest.js';
import { DiscordReady } from './events/DiscordReady.js';
import { DiscordSpectateGame } from './events/DiscordSpectateGame.js';
import { EventBus } from '../eventbus/EventBus.js';
import { AutoCloseable } from '../../../../../tools/runtime/java/lang/AutoCloseable.js';
import { Error } from '../../../../../tools/runtime/java/lang/Error.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { DiscordPresence } from './DiscordPresence.js';

export class DiscordService {
  eventBus;
  executorService;
  discordAppId;
  discordRPC;
  discordEventHandlers;
  currentUser;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    currentUser: { type: "DiscordUser", anns: ["Getter"] },
  };

  static __ctorParams = {
    4: [{ type: "EventBus", ctor: () => EventBus }, { type: "ScheduledExecutorService" }, { type: "boolean" }, { type: "String", ctor: () => String }],
  };

  constructor(eventBus, executorService, enable, discordAppId) {
    (this.eventBus = eventBus);
    (this.executorService = executorService);
    (this.discordAppId = discordAppId);
    if ((!enable))
    {
      (this.discordRPC = null);
      return;
    }
    let discordRPC;
    try {
      (discordRPC = DiscordRPC.INSTANCE);
    }
    catch (e)
    {
      DiscordService.log.warn("Failed to load Discord library, Discord support will be disabled.");
      (this.discordRPC = null);
      return;
    }
    (this.discordRPC = discordRPC);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordService.__clinitDone) return;
    DiscordService.__clinitDone = true;
  }

  init() {
    if ((this.discordRPC == null))
    {
      return;
    }
    DiscordService.log.info("Initializing Discord RPC service.");
    (this.discordEventHandlers = new DiscordEventHandlers());
    (this.discordEventHandlers.ready = __mref(this, "ready"));
    (this.discordEventHandlers.disconnected = __mref(this, "disconnected"));
    (this.discordEventHandlers.errored = __mref(this, "errored"));
    (this.discordEventHandlers.joinGame = __mref(this, "joinGame"));
    (this.discordEventHandlers.spectateGame = __mref(this, "spectateGame"));
    (this.discordEventHandlers.joinRequest = __mref(this, "joinRequest"));
    this.discordRPC.Discord_Initialize(this.discordAppId, this.discordEventHandlers, true, null);
    this.executorService.scheduleAtFixedRate(__mref(this.discordRPC, "Discord_RunCallbacks"), 0, 2, TimeUnit.SECONDS);
  }

  close() {
    if ((this.discordRPC != null))
    {
      this.discordRPC.Discord_Shutdown();
    }
  }

  updatePresence(discordPresence) {
    if ((this.discordRPC == null))
    {
      return;
    }
    let discordRichPresence = new DiscordRichPresence();
    (discordRichPresence.state = discordPresence.getState());
    (discordRichPresence.details = discordPresence.getDetails());
    (discordRichPresence.startTimestamp = ((discordPresence.getStartTimestamp() != null) ? discordPresence.getStartTimestamp().getEpochSecond() : 0));
    (discordRichPresence.endTimestamp = ((discordPresence.getEndTimestamp() != null) ? discordPresence.getEndTimestamp().getEpochSecond() : 0));
    (discordRichPresence.largeImageKey = (Strings.isNullOrEmpty(discordPresence.getLargeImageKey()) ? "default" : discordPresence.getLargeImageKey()));
    (discordRichPresence.largeImageText = discordPresence.getLargeImageText());
    if ((!Strings.isNullOrEmpty(discordPresence.getSmallImageKey())))
    {
      (discordRichPresence.smallImageKey = discordPresence.getSmallImageKey());
    }
    (discordRichPresence.smallImageText = discordPresence.getSmallImageText());
    (discordRichPresence.partyId = discordPresence.getPartyId());
    (discordRichPresence.partySize = discordPresence.getPartySize());
    (discordRichPresence.partyMax = discordPresence.getPartyMax());
    (discordRichPresence.matchSecret = discordPresence.getMatchSecret());
    (discordRichPresence.joinSecret = discordPresence.getJoinSecret());
    (discordRichPresence.spectateSecret = discordPresence.getSpectateSecret());
    (discordRichPresence.instance = ((((discordPresence.isInstance() ? 1 : 0)) << 24) >> 24));
    DiscordService.log.debug("Sending presence update {}", discordPresence);
    this.discordRPC.Discord_UpdatePresence(discordRichPresence);
  }

  clearPresence() {
    if ((this.discordRPC != null))
    {
      this.discordRPC.Discord_ClearPresence();
    }
  }

  respondToRequest(userId, reply) {
    if ((this.discordRPC != null))
    {
      this.discordRPC.Discord_Respond(userId, reply);
    }
  }

  ready(user) {
    DiscordService.log.info("Discord RPC service is ready with user {}.", user.username);
    (this.currentUser = user);
    this.eventBus.post(new DiscordReady(user.userId, user.username, user.discriminator, user.avatar));
  }

  disconnected(errorCode, message) {
    DiscordService.log.debug("Discord disconnected {}: {}", errorCode, message);
    this.eventBus.post(new DiscordDisconnected(errorCode, message));
  }

  errored(errorCode, message) {
    DiscordService.log.warn("Discord error: {} - {}", errorCode, message);
    this.eventBus.post(new DiscordErrored(errorCode, message));
  }

  joinGame(joinSecret) {
    DiscordService.log.debug("Discord join game: {}", joinSecret);
    this.eventBus.post(new DiscordJoinGame(joinSecret));
  }

  spectateGame(spectateSecret) {
    DiscordService.log.debug("Discord spectate game: {}", spectateSecret);
    this.eventBus.post(new DiscordSpectateGame(spectateSecret));
  }

  joinRequest(user) {
    DiscordService.log.debug("Discord join request: {}", user);
    this.eventBus.post(new DiscordJoinRequest(user.userId, user.username, user.discriminator, user.avatar));
  }

}

