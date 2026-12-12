import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { StatusBarsConfig } from './StatusBarsConfig.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ArrayUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/ArrayUtils.js';
import { StatusBarsOverlay } from './StatusBarsOverlay.js';

export class StatusBarsPlugin extends Plugin {
  overlay;
  overlayManager;
  client;
  config;
  clientThread;
  barsDisplayed;
  lastCombatActionTickCount = 0;

  static __fieldAnns = {
    overlay: { type: "StatusBarsOverlay", anns: ["Inject"], ctor: () => StatusBarsOverlay },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "StatusBarsConfig", anns: ["Inject"] },
    clientThread: { type: "ClientThread", anns: ["Inject"], ctor: () => ClientThread },
    barsDisplayed: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (StatusBarsPlugin.__clinitDone) return;
    StatusBarsPlugin.__clinitDone = true;
  }

  startUp() {
    this.clientThread.invokeLater(__mref(this, "checkStatusBars"));
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    (this.barsDisplayed = false);
  }

  provideConfig(configManager) {
    return configManager.getConfig((StatusBarsConfig).class);
  }

  onGameTick(gameTick) {
    this.checkStatusBars();
  }

  onConfigChanged(event) {
    if ((__eq(StatusBarsConfig.GROUP, event.getGroup()) && __eq(event.getKey(), "hideAfterCombatDelay")))
    {
      this.clientThread.invokeLater(__mref(this, "checkStatusBars"));
    }
  }

  checkStatusBars() {
    let localPlayer = this.client.getLocalPlayer();
    if ((localPlayer == null))
    {
      return;
    }
    let interacting = localPlayer.getInteracting();
    if ((this.config.hideAfterCombatDelay() == 0))
    {
      (this.barsDisplayed = true);
    }
    else
    if ((((interacting instanceof NPC) && ArrayUtils.contains(interacting.getComposition().getActions(), "Attack")) || ((interacting instanceof Player) && (this.client.getVarbitValue(VarbitID.PVP_AREA_CLIENT) == 1))))
    {
      (this.lastCombatActionTickCount = this.client.getTickCount());
      (this.barsDisplayed = true);
    }
    else
    if (((this.client.getTickCount() - this.lastCombatActionTickCount) >= this.config.hideAfterCombatDelay()))
    {
      (this.barsDisplayed = false);
    }
  }

}

