import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { CorpConfig } from './CorpConfig.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { Actor } from '../../../api/Actor.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { GameState } from '../../../api/GameState.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { MenuEntry } from '../../../api/MenuEntry.js';
import { NPC } from '../../../api/NPC.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { HitsplatApplied } from '../../../api/events/HitsplatApplied.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { VarbitChanged } from '../../../api/events/VarbitChanged.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { VarbitID } from '../../../api/gameval/VarbitID.js';
import { ChatColorType } from '../../chat/ChatColorType.js';
import { ChatMessageBuilder } from '../../chat/ChatMessageBuilder.js';
import { ChatMessageManager } from '../../chat/ChatMessageManager.js';
import { QueuedMessage } from '../../chat/QueuedMessage.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { HighlightedNpc } from '../../game/npcoverlay/HighlightedNpc.js';
import { NpcOverlayService } from '../../game/npcoverlay/NpcOverlayService.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { CorpDamageOverlay } from './CorpDamageOverlay.js';

export class CorpPlugin extends Plugin {
  static __f_ATTACK_done = false;
  static get ATTACK() {
    if (!CorpPlugin.__f_ATTACK_done) { CorpPlugin.__f_ATTACK_done = true; CorpPlugin.__f_ATTACK = "Attack"; }
    return CorpPlugin.__f_ATTACK;
  }
  static set ATTACK(v) { CorpPlugin.__f_ATTACK = v; CorpPlugin.__f_ATTACK_done = true; }
  static __f_DARK_ENERGY_CORE_done = false;
  static get DARK_ENERGY_CORE() {
    if (!CorpPlugin.__f_DARK_ENERGY_CORE_done) { CorpPlugin.__f_DARK_ENERGY_CORE_done = true; CorpPlugin.__f_DARK_ENERGY_CORE = "Dark energy core"; }
    return CorpPlugin.__f_DARK_ENERGY_CORE;
  }
  static set DARK_ENERGY_CORE(v) { CorpPlugin.__f_DARK_ENERGY_CORE = v; CorpPlugin.__f_DARK_ENERGY_CORE_done = true; }
  corp;
  core;
  yourDamage = 0;
  totalDamage = 0;
  players = new HashSet();
  chatMessageManager;
  overlayManager;
  corpOverlay;
  config;
  npcOverlayService;
  isCore = (npc) => {
    if ((npc == this.core))
    {
      return HighlightedNpc.builder().npc(npc).tile(true).highlightColor(Color.RED.brighter()).render((n) => this.config.markDarkCore()).build();
    }
    return null;
};

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    corp: { type: "NPC", anns: ["Getter(AccessLevel.PACKAGE)"] },
    core: { type: "NPC", anns: ["Getter(AccessLevel.PACKAGE)"] },
    totalDamage: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    players: { type: "Set", anns: ["Getter(AccessLevel.PACKAGE)"] },
    chatMessageManager: { type: "ChatMessageManager", anns: ["Inject"], ctor: () => ChatMessageManager },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    corpOverlay: { type: "CorpDamageOverlay", anns: ["Inject"], ctor: () => CorpDamageOverlay },
    config: { type: "CorpConfig", anns: ["Inject"] },
    npcOverlayService: { type: "NpcOverlayService", anns: ["Inject"], ctor: () => NpcOverlayService },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CorpPlugin.__clinitDone) return;
    CorpPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((CorpConfig).class);
  }

  startUp() {
    this.npcOverlayService.registerHighlighter(this.isCore);
    this.overlayManager.add(this.corpOverlay);
  }

  shutDown() {
    this.npcOverlayService.unregisterHighlighter(this.isCore);
    this.overlayManager.remove(this.corpOverlay);
    (this.corp = (this.core = null));
    (this.yourDamage = 0);
    (this.totalDamage = 0);
    this.players.clear();
  }

  onGameStateChanged(gameStateChanged) {
    if ((gameStateChanged.getGameState() == GameState.LOADING))
    {
      this.players.clear();
    }
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    switch (npc.getId()) {
      case NpcID.CORP_BEAST:
      case NpcID.DARK_CORE:
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if ((npc == this.corp))
    {
      CorpPlugin.log.debug("Corporeal beast despawn: {}", npc);
      (this.corp = null);
      this.players.clear();
      if (npc.isDead())
      {
        let message = new ChatMessageBuilder().append(ChatColorType.NORMAL).append("Corporeal Beast: Your damage: ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(this.yourDamage)).append(ChatColorType.NORMAL).append(", Total damage: ").append(ChatColorType.HIGHLIGHT).append(Integer.toString(this.totalDamage)).build();
        this.chatMessageManager.queue(QueuedMessage.builder().type(ChatMessageType.CONSOLE).runeLiteFormattedMessage(message).build());
      }
    }
    else
    if ((npc == this.core))
    {
      (this.core = null);
    }
  }

  onHitsplatApplied(hitsplatApplied) {
    let actor = hitsplatApplied.getActor();
    if ((actor != this.corp))
    {
      return;
    }
    (this.totalDamage += hitsplatApplied.getHitsplat().getAmount());
  }

  onInteractingChanged(interactingChanged) {
    let source = interactingChanged.getSource();
    let target = interactingChanged.getTarget();
    if (((this.corp == null) || (target != this.corp)))
    {
      return;
    }
    this.players.add(source);
  }

  onVarbitChanged(varbitChanged) {
    if (((this.corp != null) && (varbitChanged.getVarbitId() == VarbitID.CORP_BEAST_DAMAGE)))
    {
      let myDamage = varbitChanged.getValue();
      if ((myDamage > 0))
      {
        (this.yourDamage = myDamage);
      }
    }
  }

  onMenuEntryAdded(menuEntryAdded) {
    let menuEntry = menuEntryAdded.getMenuEntry();
    let npc = menuEntry.getNpc();
    if (((npc == null) || (!__eq(CorpPlugin.DARK_ENERGY_CORE, npc.getName()))))
    {
      return;
    }
    if ((((menuEntry.getType() != MenuAction.NPC_SECOND_OPTION) || (!__eq(menuEntry.getOption(), CorpPlugin.ATTACK))) || (!this.config.leftClickCore())))
    {
      return;
    }
    menuEntry.setDeprioritized(true);
  }

}

