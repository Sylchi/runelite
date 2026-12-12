import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SmeltingConfig } from './SmeltingConfig.js';
import { SmeltingSession } from './SmeltingSession.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { SmeltingOverlay } from './SmeltingOverlay.js';

export class SmeltingPlugin extends Plugin {
  config;
  overlay;
  overlayManager;
  session;
  cannonBallsMade = 0;

  static __fieldAnns = {
    config: { type: "SmeltingConfig", anns: ["Inject"] },
    overlay: { type: "SmeltingOverlay", anns: ["Inject"], ctor: () => SmeltingOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    session: { type: "SmeltingSession", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => SmeltingSession },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (SmeltingPlugin.__clinitDone) return;
    SmeltingPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((SmeltingConfig).class);
  }

  startUp() {
    (this.session = null);
    this.overlayManager.add(this.overlay);
    (this.cannonBallsMade = 0);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    (this.session = null);
    (this.cannonBallsMade = 0);
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.SPAM))
    {
      return;
    }
    if ((event.getMessage().startsWith("You retrieve a bar of") || event.getMessage().startsWith("The Varrock platebody enabled you to smelt your next ore")))
    {
      if ((this.session == null))
      {
        (this.session = new SmeltingSession());
      }
      this.session.increaseBarsSmelted();
    }
    else
    if (event.getMessage().endsWith(" to form 8 cannonballs."))
    {
      (this.cannonBallsMade = 8);
    }
    else
    if (event.getMessage().endsWith(" to form 4 cannonballs."))
    {
      (this.cannonBallsMade = 4);
    }
    else
    if (event.getMessage().startsWith("You remove the cannonballs from the mould"))
    {
      if ((this.session == null))
      {
        (this.session = new SmeltingSession());
      }
      this.session.increaseCannonBallsSmelted(this.cannonBallsMade);
    }
  }

  onGameTick(event) {
    if ((this.session != null))
    {
      let statTimeout = Duration.ofMinutes(this.config.statTimeout());
      let sinceCaught = Duration.between(this.session.getLastItemSmelted(), Instant.now());
      if ((__cmp(sinceCaught, statTimeout) >= 0))
      {
        (this.session = null);
      }
    }
  }

}

