import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { OpponentInfoConfig } from './OpponentInfoConfig.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { ScriptID } from '../../../api/ScriptID.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { ScriptPostFired } from '../../../api/events/ScriptPostFired.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { HiscoreEndpoint } from '../../hiscore/HiscoreEndpoint.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { OpponentInfoOverlay } from './OpponentInfoOverlay.js';
import { PlayerComparisonOverlay } from './PlayerComparisonOverlay.js';

export class OpponentInfoPlugin extends Plugin {
  static __f_WAIT_done = false;
  static get WAIT() {
    if (!OpponentInfoPlugin.__f_WAIT_done) { OpponentInfoPlugin.__f_WAIT_done = true; OpponentInfoPlugin.__f_WAIT = Duration.ofSeconds(5); }
    return OpponentInfoPlugin.__f_WAIT;
  }
  static set WAIT(v) { OpponentInfoPlugin.__f_WAIT = v; OpponentInfoPlugin.__f_WAIT_done = true; }
  static __f_PERCENT_FORMAT_done = false;
  static get PERCENT_FORMAT() {
    if (!OpponentInfoPlugin.__f_PERCENT_FORMAT_done) { OpponentInfoPlugin.__f_PERCENT_FORMAT_done = true; OpponentInfoPlugin.__f_PERCENT_FORMAT = new DecimalFormat("0.0"); }
    return OpponentInfoPlugin.__f_PERCENT_FORMAT;
  }
  static set PERCENT_FORMAT(v) { OpponentInfoPlugin.__f_PERCENT_FORMAT = v; OpponentInfoPlugin.__f_PERCENT_FORMAT_done = true; }
  client;
  config;
  overlayManager;
  opponentInfoOverlay;
  playerComparisonOverlay;
  hiscoreEndpoint = HiscoreEndpoint.NORMAL;
  lastOpponent;
  lastTime;

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    config: { type: "OpponentInfoConfig", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    opponentInfoOverlay: { type: "OpponentInfoOverlay", anns: ["Inject"], ctor: () => OpponentInfoOverlay },
    playerComparisonOverlay: { type: "PlayerComparisonOverlay", anns: ["Inject"], ctor: () => PlayerComparisonOverlay },
    hiscoreEndpoint: { type: "HiscoreEndpoint", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => HiscoreEndpoint },
    lastOpponent: { type: "Actor", anns: ["Getter(AccessLevel.PACKAGE)"] },
    lastTime: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)","VisibleForTesting"], ctor: () => Instant },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OpponentInfoPlugin.__clinitDone) return;
    OpponentInfoPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((OpponentInfoConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.opponentInfoOverlay);
    this.overlayManager.add(this.playerComparisonOverlay);
  }

  shutDown() {
    (this.lastOpponent = null);
    (this.lastTime = null);
    this.overlayManager.remove(this.opponentInfoOverlay);
    this.overlayManager.remove(this.playerComparisonOverlay);
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() != GameState.LOGGED_IN))
    {
      return;
    }
    (this.hiscoreEndpoint = HiscoreEndpoint.fromWorldTypes(this.client.getWorldType()));
  }

  onInteractingChanged(event) {
    if ((event.getSource() != this.client.getLocalPlayer()))
    {
      return;
    }
    let opponent = event.getTarget();
    if ((opponent == null))
    {
      (this.lastTime = Instant.now());
      return;
    }
    (this.lastOpponent = opponent);
  }

  onGameTick(gameTick) {
    if ((((this.lastOpponent != null) && (this.lastTime != null)) && (this.client.getLocalPlayer().getInteracting() == null)))
    {
      if ((__cmp(Duration.between(this.lastTime, Instant.now()), OpponentInfoPlugin.WAIT) > 0))
      {
        (this.lastOpponent = null);
      }
    }
  }

  onMenuEntryAdded(menuEntryAdded) {
    if ((((menuEntryAdded.getType() != MenuAction.NPC_SECOND_OPTION.getId()) || (!__eq(menuEntryAdded.getOption(), "Attack"))) || (!this.config.showOpponentsInMenu())))
    {
      return;
    }
    let npc = menuEntryAdded.getMenuEntry().getNpc();
    if ((npc == null))
    {
      return;
    }
    if (((npc.getInteracting() == this.client.getLocalPlayer()) || (this.lastOpponent == npc)))
    {
      let menuEntries = this.client.getMenuEntries();
      menuEntries[(menuEntries.length - 1)].setTarget(("*" + menuEntries[(menuEntries.length - 1)].getTarget()));
    }
  }

  onScriptPostFired(event) {
    if ((event.getScriptId() == ScriptID.HP_HUD_UPDATE))
    {
      this.updateBossHealthBarText();
    }
  }

  updateBossHealthBarText() {
    let widget = this.client.getWidget(InterfaceID.HpbarHud.HP_BAR_TEXT);
    if ((widget == null))
    {
      return;
    }
    let currHp = this.client.getVarbitValue(VarbitID.HPBAR_HUD_HP);
    let maxHp = this.client.getVarbitValue(VarbitID.HPBAR_HUD_BASEHP);
    if ((maxHp <= 0))
    {
      return;
    }
    switch (this.config.hitpointsDisplayStyle()) {
      case (typeof PERCENTAGE === 'undefined' ? null : PERCENTAGE):
      case (typeof BOTH === 'undefined' ? null : BOTH):
    }
  }

  static getPercentText(current, maximum) {
    OpponentInfoPlugin.__clinit();
    let percent = ((100 * current) / maximum);
    return (OpponentInfoPlugin.PERCENT_FORMAT.format(percent) + "%");
  }

}

