import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { NpcMinimapOverlay } from './NpcMinimapOverlay.js';
import { NpcOverlay } from './NpcOverlay.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Client } from '../../../api/Client.js';
import { GameState } from '../../../api/GameState.js';
import { NPC } from '../../../api/NPC.js';
import { WorldView } from '../../../api/WorldView.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { NpcChanged } from '../../../api/events/NpcChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { ClientThread } from '../../callback/ClientThread.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { ModelOutlineRenderer } from '../../ui/overlay/outline/ModelOutlineRenderer.js';
import { HighlightedNpc } from './HighlightedNpc.js';

export class NpcOverlayService {
  client;
  clientThread;
  highlightFunctions = new ArrayList();
  highlightedNpcs = new HashMap();

  static __ctorParams = {
    5: [{ type: "Client" }, { type: "ClientThread", ctor: () => ClientThread }, { type: "OverlayManager", ctor: () => OverlayManager }, { type: "ModelOutlineRenderer", ctor: () => ModelOutlineRenderer }, { type: "EventBus", ctor: () => EventBus }],
  };

  constructor(client, clientThread, overlayManager, modelOutlineRenderer, eventBus) {
    (this.client = client);
    (this.clientThread = clientThread);
    overlayManager.add(new NpcOverlay(client, modelOutlineRenderer, this.highlightedNpcs));
    overlayManager.add(new NpcMinimapOverlay(this.highlightedNpcs));
    eventBus.register(this);
  }

  static __clinitDone = false;
  static __clinit() {
    if (NpcOverlayService.__clinitDone) return;
    NpcOverlayService.__clinitDone = true;
  }

  onGameStateChanged(event) {
    if (((event.getGameState() == GameState.LOGIN_SCREEN) || (event.getGameState() == GameState.HOPPING)))
    {
      this.highlightedNpcs.clear();
    }
  }

  onNpcSpawned(npcSpawned) {
    let npc = npcSpawned.getNpc();
    for (const f of this.highlightFunctions)
    {
      let highlightedNpc = f.apply(npc);
      if ((highlightedNpc != null))
      {
        this.highlightedNpcs.put(npc, highlightedNpc);
        return;
      }
    }
  }

  onNpcDespawned(npcDespawned) {
    let npc = npcDespawned.getNpc();
    this.highlightedNpcs.remove(npc);
  }

  onNpcChanged(event) {
    let npc = event.getNpc();
    this.highlightedNpcs.remove(npc);
    for (const f of this.highlightFunctions)
    {
      let highlightedNpc = f.apply(npc);
      if ((highlightedNpc != null))
      {
        this.highlightedNpcs.put(npc, highlightedNpc);
        return;
      }
    }
  }

  rebuild(...__args) {
    if (__args.length === 0) {
      return this.rebuild$0(...__args);
    }
    if (__args.length === 1) {
      return this.rebuild$1(...__args);
    }
  }

  rebuild$0() {
    this.clientThread.invoke(() => {
      this.highlightedNpcs.clear();
      this.rebuild(this.client.getTopLevelWorldView());
});
  }

  rebuild$1(wv) {
    if ((wv == null))
    {
      return;
    }
    outer:
    for (const npc of wv.npcs())
    {
      for (const f of this.highlightFunctions)
      {
        let highlightedNpc = f.apply(npc);
        if ((highlightedNpc != null))
        {
          this.highlightedNpcs.put(npc, highlightedNpc);
          continue;
          outer;
        }
      }
    }
    for (const sub of wv.worldViews())
    {
      this.rebuild(sub);
    }
  }

  registerHighlighter(p) {
    this.highlightFunctions.add(p);
    this.rebuild();
  }

  unregisterHighlighter(p) {
    this.highlightFunctions.remove(p);
    this.rebuild();
  }

}

