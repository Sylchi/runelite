import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EventBus } from '../../eventbus/EventBus.js';
import { Plugin } from '../Plugin.js';
import { CrowdsourcingCooking } from './cooking/CrowdsourcingCooking.js';
import { CrowdsourcingDialogue } from './dialogue/CrowdsourcingDialogue.js';
import { CrowdsourcingMusic } from './music/CrowdsourcingMusic.js';
import { CrowdsourcingThieving } from './thieving/CrowdsourcingThieving.js';
import { CrowdsourcingWoodcutting } from './woodcutting/CrowdsourcingWoodcutting.js';
import { CrowdsourcingZMI } from './zmi/CrowdsourcingZMI.js';
import { CrowdsourcingManager } from './CrowdsourcingManager.js';

export class CrowdsourcingPlugin extends Plugin {
  static __f_SECONDS_BETWEEN_UPLOADS_done = false;
  static get SECONDS_BETWEEN_UPLOADS() {
    if (!CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS_done) { CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS_done = true; CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS = 300; }
    return CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS;
  }
  static set SECONDS_BETWEEN_UPLOADS(v) { CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS = v; CrowdsourcingPlugin.__f_SECONDS_BETWEEN_UPLOADS_done = true; }
  eventBus;
  manager;
  cooking;
  dialogue;
  music;
  thieving;
  woodcutting;
  zmi;

  static __fieldAnns = {
    eventBus: { type: "EventBus", anns: ["Inject"], ctor: () => EventBus },
    manager: { type: "CrowdsourcingManager", anns: ["Inject"], ctor: () => CrowdsourcingManager },
    cooking: { type: "CrowdsourcingCooking", anns: ["Inject"], ctor: () => CrowdsourcingCooking },
    dialogue: { type: "CrowdsourcingDialogue", anns: ["Inject"], ctor: () => CrowdsourcingDialogue },
    music: { type: "CrowdsourcingMusic", anns: ["Inject"], ctor: () => CrowdsourcingMusic },
    thieving: { type: "CrowdsourcingThieving", anns: ["Inject"], ctor: () => CrowdsourcingThieving },
    woodcutting: { type: "CrowdsourcingWoodcutting", anns: ["Inject"], ctor: () => CrowdsourcingWoodcutting },
    zmi: { type: "CrowdsourcingZMI", anns: ["Inject"], ctor: () => CrowdsourcingZMI },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (CrowdsourcingPlugin.__clinitDone) return;
    CrowdsourcingPlugin.__clinitDone = true;
  }

  startUp() {
    this.eventBus.register(this.cooking);
    this.eventBus.register(this.dialogue);
    this.eventBus.register(this.music);
    this.eventBus.register(this.thieving);
    this.eventBus.register(this.woodcutting);
    this.eventBus.register(this.zmi);
  }

  shutDown() {
    this.eventBus.unregister(this.cooking);
    this.eventBus.unregister(this.dialogue);
    this.eventBus.unregister(this.music);
    this.eventBus.unregister(this.thieving);
    this.eventBus.unregister(this.woodcutting);
    this.eventBus.unregister(this.zmi);
  }

  submitToAPI() {
    this.manager.submitToAPI();
  }

}

