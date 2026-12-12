import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { IOException } from '../../../../../tools/runtime/java/io/IOException.js';
import { Collections } from '../../../../../tools/runtime/java/util/Collections.js';
import { NpcInfo } from './NpcInfo.js';
import { NpcInfoClient } from './NpcInfoClient.js';

export class NPCManager {
  npcInfoClient;
  npcMap = Collections.emptyMap();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __ctorParams = {
    2: [{ type: "NpcInfoClient", ctor: () => NpcInfoClient }, { type: "ScheduledExecutorService" }],
  };

  constructor(npcInfoClient, scheduledExecutorService) {
    (this.npcInfoClient = npcInfoClient);
    scheduledExecutorService.execute(__mref(this, "loadNpcs"));
  }

  static __clinitDone = false;
  static __clinit() {
    if (NPCManager.__clinitDone) return;
    NPCManager.__clinitDone = true;
  }

  getNpcInfo(npcId) {
    return this.npcMap.get_(npcId);
  }

  getHealth(npcId) {
    let npcInfo = this.npcMap.get_(npcId);
    return ((npcInfo == null) ? null : npcInfo.getHitpoints());
  }

  loadNpcs() {
    try {
      (this.npcMap = this.npcInfoClient.getNpcs());
    }
    catch (e)
    {
      NPCManager.log.warn("error loading npc stats", e);
    }
  }

}

