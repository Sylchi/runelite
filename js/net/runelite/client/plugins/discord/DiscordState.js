import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MoreObjects } from '../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { DiscordPresence } from '../../discord/DiscordPresence.js';
import { DiscordService } from '../../discord/DiscordService.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { DiscordConfig } from './DiscordConfig.js';
import { DiscordGameEventType } from './DiscordGameEventType.js';

export class DiscordState {
  events = new ArrayList();
  discordService;
  config;
  runeliteTitle;
  runeliteVersion;
  lastPresence;
  safeMode;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    5: [{ type: "DiscordService", ctor: () => DiscordService }, { type: "DiscordConfig", ctor: () => DiscordConfig }, { type: "String", ctor: () => String }, { type: "String", ctor: () => String }, { type: "boolean" }],
  };

  constructor(discordService, config, runeliteTitle, runeliteVersion, safeMode) {
    (this.discordService = discordService);
    (this.config = config);
    (this.runeliteTitle = runeliteTitle);
    (this.runeliteVersion = runeliteVersion);
    (this.safeMode = safeMode);
  }

  static __clinitDone = false;
  static __clinit() {
    if (DiscordState.__clinitDone) return;
    DiscordState.__clinitDone = true;
  }

  reset() {
    this.discordService.clearPresence();
    this.events.clear();
    (this.lastPresence = null);
  }

  triggerEvent(eventType) {
    let foundEvent = this.events.stream().filter((e) => (e.type == eventType)).findFirst();
    let event;
    if (foundEvent.isPresent())
    {
      (event = foundEvent.get_());
    }
    else
    {
      (event = new EventWithTime(eventType));
      event.setStart(Instant.now());
      this.events.add(event);
    }
    event.setUpdated(Instant.now());
    if (event.getType().isShouldClear())
    {
      this.events.removeIf((e) => ((e.getType() != eventType) && e.getType().isShouldBeCleared()));
    }
    if (event.getType().isShouldRestart())
    {
      event.setStart(Instant.now());
    }
    this.events.sort((a, b) => ComparisonChain.start().compare(b.getType().getPriority(), a.getType().getPriority()).compare(b.getUpdated(), a.getUpdated()).result());
    DiscordState.log.debug("Events: {}", this.events);
    this.updatePresenceWithLatestEvent();
  }

  updatePresenceWithLatestEvent() {
    if (__isEmpty(this.events))
    {
      this.reset();
      return;
    }
    let event = this.events.get_(0);
    let imageKey = null;
    let state = null;
    let details = null;
    for (const eventWithTime of this.events)
    {
      if ((imageKey == null))
      {
        (imageKey = eventWithTime.getType().getImageKey());
      }
      if ((details == null))
      {
        (details = eventWithTime.getType().getDetails());
      }
      if ((state == null))
      {
        (state = eventWithTime.getType().getState());
      }
      if ((((imageKey != null) && (details != null)) && (state != null)))
      {
        break;
      }
    }
    let versionShortHand = this.runeliteVersion.replace("-SNAPSHOT", "+");
    let largeImageTooltipText = new StringBuilder(this.runeliteTitle).append(" v").append(versionShortHand);
    if (this.safeMode)
    {
      largeImageTooltipText.append(" (safe mode)");
    }
    let presenceBuilder = DiscordPresence.builder().state(MoreObjects.firstNonNull(state, "")).details(MoreObjects.firstNonNull(details, "")).largeImageText(largeImageTooltipText.toString()).smallImageKey(imageKey);
    let startTime;
    switch (this.config.elapsedTimeType()) {
      case (typeof HIDDEN === 'undefined' ? null : HIDDEN):
      case (typeof TOTAL === 'undefined' ? null : TOTAL):
      case (typeof ACTIVITY === 'undefined' ? null : ACTIVITY):
      default:
    }
    presenceBuilder.startTimestamp(startTime);
    let presence = presenceBuilder.build();
    if ((!__eq(presence, this.lastPresence)))
    {
      (this.lastPresence = presence);
      this.discordService.updatePresence(presence);
    }
  }

  checkForTimeout() {
    if (__isEmpty(this.events))
    {
      return;
    }
    let actionTimeout = Duration.ofMinutes(this.config.actionTimeout());
    let now = Instant.now();
    let removedAny = this.events.removeAll(this.events.stream().filter((event) => event.getType().isShouldBeCleared()).filter((event) => (event.getType().isShouldTimeout() && now.isAfter(event.getUpdated().plus(actionTimeout)))).collect(Collectors.toList()));
    if (removedAny)
    {
      this.updatePresenceWithLatestEvent();
    }
  }

}


export class EventWithTime {
  type;
  start;
  updated;

  static __clinitDone = false;
  static __clinit() {
    if (EventWithTime.__clinitDone) return;
    EventWithTime.__clinitDone = true;
  }

}

