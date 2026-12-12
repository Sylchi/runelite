import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RandomEventConfig } from './RandomEventConfig.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Actor } from '../../../api/Actor.js';
import { Client } from '../../../api/Client.js';
import { MenuAction } from '../../../api/MenuAction.js';
import { NPC } from '../../../api/NPC.js';
import { Player } from '../../../api/Player.js';
import { InteractingChanged } from '../../../api/events/InteractingChanged.js';
import { MenuEntryAdded } from '../../../api/events/MenuEntryAdded.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { Notifier } from '../../Notifier.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Notification } from '../../config/Notification.js';
import { Plugin } from '../Plugin.js';

export class RandomEventPlugin extends Plugin {
  static __f_EVENT_NPCS_done = false;
  static get EVENT_NPCS() {
    if (!RandomEventPlugin.__f_EVENT_NPCS_done) { RandomEventPlugin.__f_EVENT_NPCS_done = true; RandomEventPlugin.__f_EVENT_NPCS = ImmutableSet.of_(NpcID.MACRO_BEEKEEPER_INVITATION, NpcID.MACRO_COMBILOCK_PIRATE, NpcID.MACRO_JEKYLL, NpcID.MACRO_JEKYLL_UNDERWATER, NpcID.MACRO_DWARF, NpcID.PATTERN_INVITATION, NpcID.MACRO_EVIL_BOB_OUTSIDE, NpcID.MACRO_EVIL_BOB_PRISON, NpcID.PINBALL_INVITATION, NpcID.MACRO_FORESTER_INVITATION, NpcID.MACRO_FROG_CRIER, NpcID.MACRO_GENI, NpcID.MACRO_GENI_UNDERWATER, NpcID.MACRO_GILES, NpcID.MACRO_GILES_UNDERWATER, NpcID.MACRO_GRAVEDIGGER_INVITATION, NpcID.MACRO_MILES, NpcID.MACRO_MILES_UNDERWATER, NpcID.MACRO_MYSTERIOUS_OLD_MAN, NpcID.MACRO_MYSTERIOUS_OLD_MAN_UNDERWATER, NpcID.MACRO_MAZE_INVITATION, NpcID.MACRO_MIME_INVITATION, NpcID.MACRO_NILES, NpcID.MACRO_NILES_UNDERWATER, NpcID.MACRO_PILLORY_GUARD, NpcID.GRAB_POSTMAN, NpcID.MACRO_MAGNESON_INVITATION, NpcID.MACRO_HIGHWAYMAN, NpcID.MACRO_HIGHWAYMAN_UNDERWATER, NpcID.MACRO_SANDWICH_LADY_NPC, NpcID.MACRO_DRILLDEMON_INVITATION, NpcID.MACRO_COUNTCHECK_SURFACE, NpcID.MACRO_COUNTCHECK_UNDERWATER); }
    return RandomEventPlugin.__f_EVENT_NPCS;
  }
  static set EVENT_NPCS(v) { RandomEventPlugin.__f_EVENT_NPCS = v; RandomEventPlugin.__f_EVENT_NPCS_done = true; }
  static __f_EVENT_OPTIONS_done = false;
  static get EVENT_OPTIONS() {
    if (!RandomEventPlugin.__f_EVENT_OPTIONS_done) { RandomEventPlugin.__f_EVENT_OPTIONS_done = true; RandomEventPlugin.__f_EVENT_OPTIONS = ImmutableSet.of_("Talk-to", "Dismiss"); }
    return RandomEventPlugin.__f_EVENT_OPTIONS;
  }
  static set EVENT_OPTIONS(v) { RandomEventPlugin.__f_EVENT_OPTIONS = v; RandomEventPlugin.__f_EVENT_OPTIONS_done = true; }
  static __f_RANDOM_EVENT_TIMEOUT_done = false;
  static get RANDOM_EVENT_TIMEOUT() {
    if (!RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT_done) { RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT_done = true; RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT = 150; }
    return RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT;
  }
  static set RANDOM_EVENT_TIMEOUT(v) { RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT = v; RandomEventPlugin.__f_RANDOM_EVENT_TIMEOUT_done = true; }
  currentRandomEvent;
  lastNotificationTick = (-RandomEventPlugin.RANDOM_EVENT_TIMEOUT);
  client;
  notifier;
  config;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    notifier: { type: "Notifier", anns: ["Inject"], ctor: () => Notifier },
    config: { type: "RandomEventConfig", anns: ["Inject"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RandomEventPlugin.__clinitDone) return;
    RandomEventPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((RandomEventConfig).class);
  }

  shutDown() {
    (this.lastNotificationTick = 0);
    (this.currentRandomEvent = null);
  }

  onInteractingChanged(event) {
    let source = event.getSource();
    let target = event.getTarget();
    let player = this.client.getLocalPlayer();
    if ((((((player == null) || (target != player)) || (player.getInteracting() == source)) || (!(source instanceof NPC))) || (!RandomEventPlugin.EVENT_NPCS.contains(source.getId()))))
    {
      return;
    }
    RandomEventPlugin.log.debug("Random event spawn: {}", source.getName());
    (this.currentRandomEvent = source);
    if (((this.client.getTickCount() - this.lastNotificationTick) > RandomEventPlugin.RANDOM_EVENT_TIMEOUT))
    {
      (this.lastNotificationTick = this.client.getTickCount());
      this.notifier.notify(this.shouldNotify(this.currentRandomEvent.getId()), ("Random event spawned: " + this.currentRandomEvent.getName()));
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    if ((npc == this.currentRandomEvent))
    {
      (this.currentRandomEvent = null);
    }
  }

  onMenuEntryAdded(event) {
    if ((((event.getType() >= MenuAction.NPC_FIRST_OPTION.getId()) && (event.getType() <= MenuAction.NPC_FIFTH_OPTION.getId())) && RandomEventPlugin.EVENT_OPTIONS.contains(event.getOption())))
    {
      let npc = event.getMenuEntry().getNpc();
      if (((((npc != null) && RandomEventPlugin.EVENT_NPCS.contains(npc.getId())) && (npc != this.currentRandomEvent)) && this.config.removeMenuOptions()))
      {
        this.client.setMenuEntries(Arrays.copyOf(this.client.getMenuEntries(), (this.client.getMenuEntries().length - 1)));
      }
    }
  }

  shouldNotify(id) {
    let notification = null;
    switch (id) {
      case NpcID.MACRO_BEEKEEPER_INVITATION:
      case NpcID.MACRO_COMBILOCK_PIRATE:
      case NpcID.MACRO_DWARF:
      case NpcID.MACRO_DRILLDEMON_INVITATION:
      case NpcID.MACRO_FORESTER_INVITATION:
      case NpcID.MACRO_FROG_CRIER:
      case NpcID.MACRO_GENI:
      case NpcID.MACRO_GENI_UNDERWATER:
      case NpcID.MACRO_GILES:
      case NpcID.MACRO_GILES_UNDERWATER:
      case NpcID.MACRO_NILES:
      case NpcID.MACRO_NILES_UNDERWATER:
      case NpcID.MACRO_MILES:
      case NpcID.MACRO_MILES_UNDERWATER:
      case NpcID.MACRO_JEKYLL:
      case NpcID.MACRO_JEKYLL_UNDERWATER:
      case NpcID.MACRO_EVIL_BOB_OUTSIDE:
      case NpcID.MACRO_EVIL_BOB_PRISON:
      case NpcID.MACRO_GRAVEDIGGER_INVITATION:
      case NpcID.MACRO_MYSTERIOUS_OLD_MAN:
      case NpcID.MACRO_MYSTERIOUS_OLD_MAN_UNDERWATER:
      case NpcID.MACRO_MAZE_INVITATION:
      case NpcID.MACRO_MIME_INVITATION:
      case NpcID.MACRO_PILLORY_GUARD:
      case NpcID.GRAB_POSTMAN:
      case NpcID.MACRO_MAGNESON_INVITATION:
      case NpcID.MACRO_HIGHWAYMAN:
      case NpcID.MACRO_HIGHWAYMAN_UNDERWATER:
      case NpcID.PATTERN_INVITATION:
      case NpcID.MACRO_SANDWICH_LADY_NPC:
      case NpcID.PINBALL_INVITATION:
      case NpcID.MACRO_COUNTCHECK_SURFACE:
      case NpcID.MACRO_COUNTCHECK_UNDERWATER:
    }
    if (((notification != null) && notification.isEnabled()))
    {
      return notification;
    }
    return this.config.notifyAllEvents();
  }

}

