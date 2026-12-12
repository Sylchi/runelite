import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TitheFarmPlant } from './TitheFarmPlant.js';
import { TitheFarmPlantState } from './TitheFarmPlantState.js';
import { TitheFarmPlantType } from './TitheFarmPlantType.js';
import { TitheFarmPluginConfig } from './TitheFarmPluginConfig.js';
import { HashSet } from '../../../../../../tools/runtime/java/util/HashSet.js';
import { GameObject } from '../../../api/GameObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { ConfigChanged } from '../../events/ConfigChanged.js';
import { GameObjectSpawned } from '../../../api/events/GameObjectSpawned.js';
import { GameTick } from '../../../api/events/GameTick.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { TitheFarmPlantOverlay } from './TitheFarmPlantOverlay.js';

export class TitheFarmPlugin extends Plugin {
  overlayManager;
  titheFarmOverlay;
  plants = new HashSet();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    titheFarmOverlay: { type: "TitheFarmPlantOverlay", anns: ["Inject"], ctor: () => TitheFarmPlantOverlay },
    plants: { type: "Set", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TitheFarmPlugin.__clinitDone) return;
    TitheFarmPlugin.__clinitDone = true;
  }

  getConfig(configManager) {
    return configManager.getConfig((TitheFarmPluginConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.titheFarmOverlay);
    this.titheFarmOverlay.updateConfig();
  }

  shutDown() {
    this.overlayManager.remove(this.titheFarmOverlay);
  }

  onConfigChanged(event) {
    if (__eq(event.getGroup(), "tithefarmplugin"))
    {
      this.titheFarmOverlay.updateConfig();
    }
  }

  onGameTick(event) {
    this.plants.removeIf((plant) => (plant.getPlantTimeRelative() == 1));
  }

  onGameObjectSpawned(event) {
    let gameObject = event.getGameObject();
    let type = TitheFarmPlantType.getPlantType(gameObject.getId());
    if ((type == null))
    {
      return;
    }
    let state = TitheFarmPlantState.getState(gameObject.getId());
    let newPlant = new TitheFarmPlant(state, type, gameObject);
    let oldPlant = this.getPlantFromCollection(gameObject);
    if (((oldPlant == null) && (newPlant.getType() != TitheFarmPlantType.EMPTY)))
    {
      TitheFarmPlugin.log.debug("Added plant {}", newPlant);
      this.plants.add(newPlant);
    }
    else
    if ((oldPlant == null))
    {
      return;
    }
    else
    if ((newPlant.getType() == TitheFarmPlantType.EMPTY))
    {
      TitheFarmPlugin.log.debug("Removed plant {}", oldPlant);
      this.plants.remove(oldPlant);
    }
    else
    if ((oldPlant.getGameObject().getId() != newPlant.getGameObject().getId()))
    {
      if (((oldPlant.getState() != TitheFarmPlantState.WATERED) && (newPlant.getState() == TitheFarmPlantState.WATERED)))
      {
        TitheFarmPlugin.log.debug("Updated plant (watered)");
        newPlant.setPlanted(oldPlant.getPlanted());
        this.plants.remove(oldPlant);
        this.plants.add(newPlant);
      }
      else
      {
        TitheFarmPlugin.log.debug("Updated plant");
        this.plants.remove(oldPlant);
        this.plants.add(newPlant);
      }
    }
  }

  getPlantFromCollection(gameObject) {
    let gameObjectLocation = gameObject.getWorldLocation();
    for (const plant of this.plants)
    {
      if (__eq(gameObjectLocation, plant.getWorldLocation()))
      {
        return plant;
      }
    }
    return null;
  }

}

