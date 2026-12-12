import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BlastMinePluginConfig } from './BlastMinePluginConfig.js';
import { BlastMineRock } from './BlastMineRock.js';
import { BlastMineRockType } from './BlastMineRockType.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { GameObject } from '../../../api/GameObject.js';
import { GameState } from '../../../api/GameState.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { InterfaceID } from '../../../api/gameval/InterfaceID.js';
import { Widget } from '../../../api/widgets/Widget.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { BlastMineOreCountOverlay } from './BlastMineOreCountOverlay.js';
import { BlastMineRockOverlay } from './BlastMineRockOverlay.js';

export class BlastMinePlugin extends Plugin {
  rocks = new HashMap();
  overlayManager;
  client;
  blastMineRockOverlay;
  blastMineOreCountOverlay;

  static __fieldAnns = {
    rocks: { type: "Map", anns: ["Getter"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    client: { type: "Client", anns: ["Inject"] },
    blastMineRockOverlay: { type: "BlastMineRockOverlay", anns: ["Inject"], ctor: () => BlastMineRockOverlay },
    blastMineOreCountOverlay: { type: "BlastMineOreCountOverlay", anns: ["Inject"], ctor: () => BlastMineOreCountOverlay },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (BlastMinePlugin.__clinitDone) return;
    BlastMinePlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((BlastMinePluginConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.blastMineRockOverlay);
    this.overlayManager.add(this.blastMineOreCountOverlay);
  }

  shutDown() {
    this.overlayManager.remove(this.blastMineRockOverlay);
    this.overlayManager.remove(this.blastMineOreCountOverlay);
    let blastMineWidget = this.client.getWidget(InterfaceID.LovakengjBlastMiningHud.DATA);
    if ((blastMineWidget != null))
    {
      blastMineWidget.setHidden(false);
    }
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    let blastMineRockType = BlastMineRockType.getRockType(gameObject.getId());
    if ((blastMineRockType == null))
    {
      return;
    }
    let newRock = new BlastMineRock(gameObject, blastMineRockType);
    let oldRock = this.rocks.get_(gameObject.getWorldLocation());
    if (((oldRock == null) || (oldRock.getType() != newRock.getType())))
    {
      this.rocks.put(gameObject.getWorldLocation(), newRock);
    }
  }

  onGameStateChanged(event) {
    if ((event.getGameState() == GameState.LOADING))
    {
      this.rocks.clear();
    }
  }

  onGameTick(gameTick) {
    if (__isEmpty(this.rocks))
    {
      return;
    }
    this.rocks.values().removeIf((rock) => (((rock.getRemainingTimeRelative() == 1) && (rock.getType() != BlastMineRockType.NORMAL)) || ((rock.getRemainingFuseTimeRelative() == 1) && (rock.getType() == BlastMineRockType.LIT))));
  }

}

