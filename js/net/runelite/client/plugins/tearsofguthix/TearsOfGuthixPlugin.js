import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { TearsOfGuthixConfig } from './TearsOfGuthixConfig.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Client } from '../../../api/Client.js';
import { DecorativeObject } from '../../../api/DecorativeObject.js';
import { DecorativeObjectDespawned } from '../../../api/events/DecorativeObjectDespawned.js';
import { DecorativeObjectSpawned } from '../../../api/events/DecorativeObjectSpawned.js';
import { GameStateChanged } from '../../../api/events/GameStateChanged.js';
import { ObjectID } from '../../../api/gameval/ObjectID.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { Plugin } from '../Plugin.js';
import { OverlayManager } from '../../ui/overlay/OverlayManager.js';
import { TearsOfGuthixOverlay } from './TearsOfGuthixOverlay.js';

export class TearsOfGuthixPlugin extends Plugin {
  static __f_TOG_REGION_done = false;
  static get TOG_REGION() {
    if (!TearsOfGuthixPlugin.__f_TOG_REGION_done) { TearsOfGuthixPlugin.__f_TOG_REGION_done = true; TearsOfGuthixPlugin.__f_TOG_REGION = 12948; }
    return TearsOfGuthixPlugin.__f_TOG_REGION;
  }
  static set TOG_REGION(v) { TearsOfGuthixPlugin.__f_TOG_REGION = v; TearsOfGuthixPlugin.__f_TOG_REGION_done = true; }
  client;
  overlayManager;
  overlay;
  streams = new HashMap();

  static __fieldAnns = {
    client: { type: "Client", anns: ["Inject"] },
    overlayManager: { type: "OverlayManager", anns: ["Inject"], ctor: () => OverlayManager },
    overlay: { type: "TearsOfGuthixOverlay", anns: ["Inject"], ctor: () => TearsOfGuthixOverlay },
    streams: { type: "Map", anns: ["Getter"] },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (TearsOfGuthixPlugin.__clinitDone) return;
    TearsOfGuthixPlugin.__clinitDone = true;
  }

  provideConfig(configManager) {
    return configManager.getConfig((TearsOfGuthixConfig).class);
  }

  startUp() {
    this.overlayManager.add(this.overlay);
  }

  shutDown() {
    this.overlayManager.remove(this.overlay);
    this.streams.clear();
  }

  onGameStateChanged(event) {
    switch (event.getGameState()) {
      case (typeof LOADING === 'undefined' ? null : LOADING):
      case (typeof LOGIN_SCREEN === 'undefined' ? null : LOGIN_SCREEN):
      case (typeof HOPPING === 'undefined' ? null : HOPPING):
    }
  }

  onDecorativeObjectSpawned(event) {
    let object = event.getDecorativeObject();
    if (((((object.getId() == ObjectID.TOG_WEEPING_WALL_GOOD_R) || (object.getId() == ObjectID.TOG_WEEPING_WALL_GOOD_L)) || (object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_R)) || (object.getId() == ObjectID.TOG_WEEPING_WALL_BAD_L)))
    {
      if ((this.client.getLocalPlayer().getWorldLocation().getRegionID() == TearsOfGuthixPlugin.TOG_REGION))
      {
        this.streams.put(event.getDecorativeObject(), Instant.now());
      }
    }
  }

  onDecorativeObjectDespawned(event) {
    if (__isEmpty(this.streams))
    {
      return;
    }
    let object = event.getDecorativeObject();
    this.streams.remove(object);
  }

}

