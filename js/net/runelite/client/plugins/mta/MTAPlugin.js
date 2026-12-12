import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MTAConfig } from './MTAConfig.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { Plugin } from '../Plugin.js';
import { AlchemyRoom } from './alchemy/AlchemyRoom.js';
import { EnchantmentRoom } from './enchantment/EnchantmentRoom.js';
import { GraveyardRoom } from './graveyard/GraveyardRoom.js';
import { TelekineticRoom } from './telekinetic/TelekineticRoom.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { MTAItemOverlay } from './MTAItemOverlay.js';
import { MTARoom } from './MTARoom.js';
import { MTASceneOverlay } from './MTASceneOverlay.js';

export class MTAPlugin extends Plugin {
  overlayManager;
  alchemyRoom;
  graveyardRoom;
  telekineticRoom;
  enchantmentRoom;
  eventBus;
  sceneOverlay;
  itemOverlay;
  rooms;

  static __fieldAnns = {
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    alchemyRoom: { type: "AlchemyRoom", anns: ["Inject"], ctor: () => AlchemyRoom },
    graveyardRoom: { type: "GraveyardRoom", anns: ["Inject"], ctor: () => GraveyardRoom },
    telekineticRoom: { type: "TelekineticRoom", anns: ["Inject"], ctor: () => TelekineticRoom },
    enchantmentRoom: { type: "EnchantmentRoom", anns: ["Inject"], ctor: () => EnchantmentRoom },
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    sceneOverlay: { type: "MTASceneOverlay", anns: ["Inject"], ctor: () => MTASceneOverlay },
    itemOverlay: { type: "MTAItemOverlay", anns: ["Inject"], ctor: () => MTAItemOverlay },
    rooms: { type: "MTARoom", anns: ["Getter(AccessLevel.PROTECTED)"], ctor: () => MTARoom },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (MTAPlugin.__clinitDone) return;
    MTAPlugin.__clinitDone = true;
  }

  getConfig(manager) {
    return manager.getConfig((MTAConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.sceneOverlay);
    this.overlayManager.add(this.itemOverlay);
    (this.rooms = [this.alchemyRoom, this.graveyardRoom, this.telekineticRoom, this.enchantmentRoom]);
    for (const room of this.rooms)
    {
      this.eventBus.register(room);
    }
  }

  shutDown() {
    this.overlayManager.remove(this.sceneOverlay);
    this.overlayManager.remove(this.itemOverlay);
    for (const room of this.rooms)
    {
      this.eventBus.unregister(room);
    }
    this.telekineticRoom.resetRoom();
  }

}

