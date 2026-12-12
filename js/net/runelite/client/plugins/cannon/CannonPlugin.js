import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CannonConfig } from './CannonConfig.js';
import { CannonCounter } from './CannonCounter.js';
import { CannonSpots } from './CannonSpots.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { Item } from '../../../api/Item.js';
import { WorldArea } from '../../../api/coords/WorldArea.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ItemContainerChanged } from '../../../api/events/ItemContainerChanged.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { InventoryID } from '../../../api/gameval/InventoryID.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { VarPlayerID } from '../../../api/gameval/VarPlayerID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Notifier } from '../../Notifier.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { ItemManager } from '../../game/ItemManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CannonOverlay } from './CannonOverlay.js';
import { CannonSpotOverlay } from './CannonSpotOverlay.js';

export class CannonPlugin extends Plugin {
  static __f_MAX_OVERLAY_DISTANCE_done = false;
  static get MAX_OVERLAY_DISTANCE() {
    if (!CannonPlugin.__f_MAX_OVERLAY_DISTANCE_done) { CannonPlugin.__f_MAX_OVERLAY_DISTANCE_done = true; CannonPlugin.__f_MAX_OVERLAY_DISTANCE = 4100; }
    return CannonPlugin.__f_MAX_OVERLAY_DISTANCE;
  }
  static set MAX_OVERLAY_DISTANCE(v) { CannonPlugin.__f_MAX_OVERLAY_DISTANCE = v; CannonPlugin.__f_MAX_OVERLAY_DISTANCE_done = true; }
  counter;
  cannonBallNotificationSent;
  cballsLeft = 0;
  cannonPlaced;
  cannonDecayed;
  cannonPosition;
  cannonWorld = (-1);
  spotPoints = new ArrayList();
  itemManager;
  infoBoxManager;
  notifier;
  overlayManager;
  cannonOverlay;
  cannonSpotOverlay;
  config;
  client;
  clientThread;

  static __fieldAnns = {
    cballsLeft: { type: "int", anns: ["Getter"] },
    cannonPlaced: { type: "boolean", anns: ["Getter"] },
    cannonDecayed: { type: "boolean", anns: ["Getter"] },
    cannonPosition: { type: "WorldArea", anns: ["Getter"], ctor: () => WorldArea },
    cannonWorld: { type: "int", anns: ["Getter"] },
    spotPoints: { type: "List", anns: ["Getter"], ctor: () => List },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    cannonOverlay: { type: "CannonOverlay", anns: ["Inject"], ctor: () => CannonOverlay },
    cannonSpotOverlay: { type: "CannonSpotOverlay", anns: ["Inject"], ctor: () => CannonSpotOverlay },
    config: { type: "CannonConfig", anns: ["Inject"] },
    client: { type: "Client", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CannonPlugin.__clinitDone) return;
    CannonPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((CannonConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.cannonOverlay);
    this.overlayManager.add(this.cannonSpotOverlay);
    if ((this.client.getGameState() == GameState.LOGGED_IN))
    {
      this.clientThread.invoke(() => {
        (this.cballsLeft = this.client.getVarpValue(VarPlayerID.ROCKTHROWER));
        (this.cannonPlaced = (this.client.getVarpValue(VarPlayerID.DROPCANNON) == 4));
        (this.cannonDecayed = (this.client.getVarbitValue(VarbitID.MCANNON_DECAYED) == 1));
        if ((this.cannonPlaced && (!this.cannonDecayed)))
        {
          this.addCounter();
        }
});
    }
  }

  shutDown() {
    this.cannonSpotOverlay.setHidden(true);
    this.overlayManager.remove(this.cannonOverlay);
    this.overlayManager.remove(this.cannonSpotOverlay);
    (this.cannonPlaced = false);
    (this.cannonDecayed = false);
    (this.cannonWorld = (-1));
    (this.cannonPosition = null);
    (this.cannonBallNotificationSent = false);
    (this.cballsLeft = 0);
    this.removeCounter();
    this.spotPoints.clear();
  }

  onItemContainerChanged(event) {
    if ((event.getItemContainer() != this.client.getItemContainer(InventoryID.INV)))
    {
      return;
    }
    let hasBase = false;
    let hasStand = false;
    let hasBarrels = false;
    let hasFurnace = false;
    let hasAll = false;
    if ((!this.cannonPlaced))
    {
      for (const item of event.getItemContainer().getItems())
      {
        if ((item == null))
        {
          continue;
        }
        switch (item.getId()) {
          case ItemID.TWPART1:
          case ItemID.LEAGUE_3_MULTICANNON_BASE:
          case ItemID.TWPART2:
          case ItemID.LEAGUE_3_MULTICANNON_STAND:
          case ItemID.TWPART3:
          case ItemID.LEAGUE_3_MULTICANNON_BARRELS:
          case ItemID.TWPART4:
          case ItemID.LEAGUE_3_MULTICANNON_FURNACE:
        }
        if ((((hasBase && hasStand) && hasBarrels) && hasFurnace))
        {
          (hasAll = true);
          break;
        }
      }
    }
    this.cannonSpotOverlay.setHidden((!hasAll));
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "cannon"))
    {
      if ((!this.config.showInfobox()))
      {
        this.removeCounter();
      }
      else
      {
        if (this.cannonPlaced)
        {
          this.clientThread.invoke(__mref(this, "addCounter"));
        }
      }
    }
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    this.spotPoints.clear();
    for (const spot of CannonSpots.getCannonSpots())
    {
      if (WorldPoint.isInScene(this.client, spot.getX(), spot.getY()))
      {
        this.spotPoints.add(spot);
      }
    }
  }

  onVarbitChanged(varbitChanged) {
    if ((varbitChanged.getVarpId() == VarPlayerID.ROCKTHROWER))
    {
      let old = this.cballsLeft;
      (this.cballsLeft = varbitChanged.getValue());
      if ((this.cballsLeft > old))
      {
        (this.cannonBallNotificationSent = false);
      }
      if ((((!this.cannonBallNotificationSent) && (this.cballsLeft > 0)) && (this.config.lowWarningThreshold() >= this.cballsLeft)))
      {
        this.notifier.notify(this.config.showCannonNotifications(), String.format("Your cannon has %d cannon balls remaining!", this.cballsLeft));
        (this.cannonBallNotificationSent = true);
      }
    }
    else
    if ((varbitChanged.getVarpId() == VarPlayerID.OWNEDMCANNON))
    {
      let c = WorldPoint.fromCoord(varbitChanged.getValue());
      (this.cannonPosition = CannonPlugin.buildCannonWorldArea(c));
    }
    else
    if ((varbitChanged.getVarpId() == VarPlayerID.DROPCANNON))
    {
      (this.cannonPlaced = (varbitChanged.getValue() == 4));
      if (this.cannonPlaced)
      {
        this.addCounter();
      }
      else
      {
        this.removeCounter();
      }
    }
    else
    if ((varbitChanged.getVarbitId() == VarbitID.MCANNON_DECAYED))
    {
      (this.cannonDecayed = (varbitChanged.getValue() == 1));
      if (this.cannonDecayed)
      {
        this.removeCounter();
      }
      else
      if (this.cannonPlaced)
      {
        this.addCounter();
      }
    }
  }

  onChatMessage(event) {
    if (((event.getType() != ChatMessageType.SPAM) && (event.getType() != ChatMessageType.GAMEMESSAGE)))
    {
      return;
    }
    if (__eq(event.getMessage(), "You add the furnace."))
    {
      (this.cannonWorld = this.client.getWorld());
    }
    else
    if (event.getMessage().contains("Your cannon is out of ammo!"))
    {
      this.notifier.notify(this.config.showCannonNotifications(), "Your cannon is out of ammo!");
    }
  }

  getStateColor() {
    if ((this.cballsLeft > 15))
    {
      return Color.green;
    }
    else
    if ((this.cballsLeft > 5))
    {
      return Color.orange;
    }
    return Color.red;
  }

  addCounter() {
    if ((((!this.config.showInfobox()) || this.cannonDecayed) || (this.counter != null)))
    {
      return;
    }
    (this.counter = new CannonCounter(this.itemManager.getImage(ItemID.MCANNONBALL), this));
    this.counter.setTooltip("Cannonballs");
    this.infoBoxManager.addInfoBox(this.counter);
  }

  removeCounter() {
    if ((this.counter == null))
    {
      return;
    }
    this.infoBoxManager.removeInfoBox(this.counter);
    (this.counter = null);
  }

  static buildCannonWorldArea(worldPoint) {
    CannonPlugin.__clinit();
    return new WorldArea(worldPoint.getX(), worldPoint.getY(), 3, 3, worldPoint.getPlane());
  }

}

export const MAX_OVERLAY_DISTANCE = CannonPlugin.MAX_OVERLAY_DISTANCE;

