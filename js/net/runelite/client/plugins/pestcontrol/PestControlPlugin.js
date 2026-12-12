import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Pattern } from '../../../../../../tools/runtime/java/util/regex/Pattern.js';
import { ChatMessageType } from '../../../api/ChatMessageType.js';
import { GameState } from '../../../api/GameState.js';
import { NPC } from '../../../api/NPC.js';
import { ChatMessage } from '../../../api/events/ChatMessage.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { NpcDespawned } from '../../../api/events/NpcDespawned.js';
import { NpcSpawned } from '../../../api/events/NpcSpawned.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { PestControlOverlay } from './PestControlOverlay.js';

export class PestControlPlugin extends Plugin {
  static __f_SPINNER_IDS_done = false;
  static get SPINNER_IDS() {
    if (!PestControlPlugin.__f_SPINNER_IDS_done) { PestControlPlugin.__f_SPINNER_IDS_done = true; PestControlPlugin.__f_SPINNER_IDS = ImmutableSet.of_(NpcID.PEST_SPINNER_1, NpcID.PEST_SPINNER_2, NpcID.PEST_SPINNER_3, NpcID.PEST_SPINNER_4, NpcID.PEST_SPINNER_5); }
    return PestControlPlugin.__f_SPINNER_IDS;
  }
  static set SPINNER_IDS(v) { PestControlPlugin.__f_SPINNER_IDS = v; PestControlPlugin.__f_SPINNER_IDS_done = true; }
  SHIELD_DROP = Pattern.compile("The ([a-z]+), [^ ]+ portal shield has dropped!", Pattern.CASE_INSENSITIVE);
  spinners = new ArrayList();
  overlayManager;
  overlay;

  static __fieldAnns = {
    spinners: { type: "List", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => List },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "PestControlOverlay", anns: ["Inject"], ctor: () => PestControlOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PestControlPlugin.__clinitDone) return;
    PestControlPlugin.__clinitDone = true;
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.spinners.clear();
  }

  onGameStateChanged(event) {
    let gameState = event.getGameState();
    if ((((gameState == GameState.CONNECTION_LOST) || (gameState == GameState.LOGIN_SCREEN)) || (gameState == GameState.HOPPING)))
    {
      this.spinners.clear();
    }
  }

  onChatMessage(chatMessage) {
    if (((this.overlay.getGame() != null) && (chatMessage.getType() == ChatMessageType.GAMEMESSAGE)))
    {
      let matcher = this.SHIELD_DROP.matcher(chatMessage.getMessage());
      if (matcher.lookingAt())
      {
        this.overlay.getGame().fall(matcher.group(1));
      }
    }
  }

  onNpcSpawned(event) {
    let npc = event.getNpc();
    if (PestControlPlugin.SPINNER_IDS.contains(npc.getId()))
    {
      this.spinners.add(npc);
    }
  }

  onNpcDespawned(event) {
    this.spinners.remove(event.getNpc());
  }

}

