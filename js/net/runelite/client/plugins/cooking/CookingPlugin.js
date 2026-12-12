import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CookingConfig } from './CookingConfig.js';
import { CookingSession } from './CookingSession.js';
import { FermentTimer } from './FermentTimer.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { Player } from '../../../api/Player.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { GraphicChanged } from '../../../api/events/GraphicChanged.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { SpotanimID } from '../../../api/gameval/SpotanimID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CookingOverlay } from './CookingOverlay.js';

export class CookingPlugin extends Plugin {
  client;
  config;
  overlay;
  overlayManager;
  infoBoxManager;
  itemManager;
  session;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "CookingConfig", anns: ["Inject"] },
    overlay: { type: "CookingOverlay", anns: ["Inject"], ctor: () => CookingOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    session: { type: "CookingSession", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"], ctor: () => CookingSession },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookingPlugin.__clinitDone) return;
    CookingPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((CookingConfig).class);
  }

  startUp() {
    (this.session = null);
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.infoBoxManager.removeIf(__mref((FermentTimer).class, "isInstance"));
    this.overlayManager.remove(this.overlay);
    (this.session = null);
  }

  onGameTick(gameTick) {
    if (((this.session == null) || (this.config.statTimeout() == 0)))
    {
      return;
    }
    let statTimeout = Duration.ofMinutes(this.config.statTimeout());
    let sinceCooked = Duration.between(this.session.getLastCookingAction(), Instant.now());
    if ((__cmp(sinceCooked, statTimeout) >= 0))
    {
      (this.session = null);
    }
  }

  onGraphicChanged(graphicChanged) {
    let player = this.client.getLocalPlayer();
    if ((graphicChanged.getActor() != player))
    {
      return;
    }
    if (((player.getGraphic() == SpotanimID.COOKING_MAKE_WINE_SPOTANIM) && this.config.fermentTimer()))
    {
      let fermentTimerOpt = this.infoBoxManager.getInfoBoxes().stream().filter(__mref((FermentTimer).class, "isInstance")).map(__mref((FermentTimer).class, "cast")).findAny();
      if (fermentTimerOpt.isPresent())
      {
        let fermentTimer = fermentTimerOpt.get_();
        fermentTimer.reset();
      }
      else
      {
        let fermentTimer = new FermentTimer(this.itemManager.getImage(ItemID.JUG_WINE), this);
        this.infoBoxManager.addInfoBox(fermentTimer);
      }
    }
  }

  onChatMessage(event) {
    if ((event.getType() != ChatMessageType.SPAM))
    {
      return;
    }
    let message = event.getMessage();
    if (((((((((((((message.startsWith("You successfully cook") || message.startsWith("You successfully bake")) || message.startsWith("You successfully fry")) || message.startsWith("You manage to cook")) || message.startsWith("You roast a")) || message.startsWith("You spit-roast")) || message.startsWith("You cook")) || message.startsWith("Eventually the Jubbly")) || message.startsWith("You half-cook")) || message.startsWith("The undead meat is now cooked")) || message.startsWith("The undead chicken is now cooked")) || message.startsWith("You successfully scramble")) || message.startsWith("You dry a piece of meat")))
    {
      if ((this.session == null))
      {
        (this.session = new CookingSession());
      }
      this.session.updateLastCookingAction();
      this.session.increaseCookAmount();
    }
    else
    if ((((message.startsWith("You accidentally burn") || __eq(message, "You burn the mushroom in the fire.")) || message.startsWith("Unfortunately the Jubbly")) || message.startsWith("You accidentally spoil")))
    {
      if ((this.session == null))
      {
        (this.session = new CookingSession());
      }
      this.session.updateLastCookingAction();
      this.session.increaseBurnAmount();
    }
  }

}

