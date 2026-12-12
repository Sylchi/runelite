import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Boss } from './Boss.js';
import { RespawnTimer } from './RespawnTimer.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { NPC } from '../../../api/NPC.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { ItemManager } from '../../game/ItemManager.js';
import { NpcUtil } from '../../game/NpcUtil.js';
import { Plugin } from '../Plugin.js';
import { InfoBoxManager } from '../../ui/overlay/infobox/InfoBoxManager.js';
import { RSTimeUnit } from '../../util/RSTimeUnit.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class BossTimersPlugin extends Plugin {
  static __f_BRUTUS_BELL_done = false;
  static get BRUTUS_BELL() {
    if (!BossTimersPlugin.__f_BRUTUS_BELL_done) { BossTimersPlugin.__f_BRUTUS_BELL_done = true; BossTimersPlugin.__f_BRUTUS_BELL = "You ring the bell... and hear something approaching."; }
    return BossTimersPlugin.__f_BRUTUS_BELL;
  }
  static set BRUTUS_BELL(v) { BossTimersPlugin.__f_BRUTUS_BELL = v; BossTimersPlugin.__f_BRUTUS_BELL_done = true; }
  infoBoxManager;
  itemManager;
  npcUtil;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    infoBoxManager: { type: "InfoBoxManager", anns: ["Inject"], ctor: () => InfoBoxManager },
    itemManager: { type: "ItemManager", anns: ["Inject"], ctor: () => ItemManager },
    npcUtil: { type: "NpcUtil", anns: ["Inject"], ctor: () => NpcUtil },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BossTimersPlugin.__clinitDone) return;
    BossTimersPlugin.__clinitDone = true;
  }

  shutDown() {
    this.infoBoxManager.removeIf((t) => (t instanceof RespawnTimer));
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    let boss = Boss.find(npc.getId());
    if (((boss != null) && (boss.isIgnoreDead() || this.npcUtil.isDying(npc))))
    {
      this.createTimer(npc, boss);
    }
  }

  onNpcChanged(npcChanged) {
    let npc = npcChanged.getNpc();
    let boss = Boss.find(npc.getId());
    if (((boss == Boss.HUEYCOATL) || (boss == Boss.MAD_ANGEL)))
    {
      this.createTimer(npc, boss);
    }
  }

  createTimer(npc, boss) {
    this.clearTimer(boss);
    BossTimersPlugin.log.debug("Creating spawn timer for {} ({})", npc.getName(), boss.getSpawnTime());
    let timer = new RespawnTimer(boss, this.itemManager.getImage(boss.getItemSpriteId()), this);
    timer.setTooltip(npc.getName());
    this.infoBoxManager.addInfoBox(timer);
  }

  clearTimer(boss) {
    this.infoBoxManager.removeIf((t) => ((t instanceof RespawnTimer) && (t.getBoss() == boss)));
  }

  onChatMessage(ev) {
    if (((ev.getType() == ChatMessageType.MESBOX) && __eq(BossTimersPlugin.BRUTUS_BELL, ev.getMessage())))
    {
      for (const ib of this.infoBoxManager.getInfoBoxes())
      {
        if (((ib instanceof RespawnTimer) && (ib.getBoss() == Boss.BRUTUS)))
        {
          ib.updateDuration(Duration.of_(12, RSTimeUnit.GAME_TICKS));
        }
      }
    }
  }

}

