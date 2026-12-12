import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RandomEventConfig extends Config {
  notificationSection = "section";

  static __fieldAnns = {
    notificationSection: { type: "String", anns: ["ConfigSection(name=Notification settings,description=Choose which random events will trigger notifications when spawned.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RandomEventConfig.__clinitDone) return;
    RandomEventConfig.__clinitDone = true;
  }

  removeMenuOptions() {
    return true;
  }

  notifyAllEvents() {
    return Notification.OFF;
  }

  notifyArnav() {
    return Notification.OFF;
  }

  notifyBeekeeper() {
    return Notification.OFF;
  }

  notifyBob() {
    return Notification.OFF;
  }

  notifyCerters() {
    return Notification.OFF;
  }

  notifyDemon() {
    return Notification.OFF;
  }

  notifyDunce() {
    return Notification.OFF;
  }

  notifyDwarf() {
    return Notification.OFF;
  }

  notifyForester() {
    return Notification.OFF;
  }

  notifyFlippa() {
    return Notification.OFF;
  }

  notifyFrog() {
    return Notification.OFF;
  }

  notifyGenie() {
    return Notification.OFF;
  }

  notifyGravedigger() {
    return Notification.OFF;
  }

  notifyJekyll() {
    return Notification.OFF;
  }

  notifyMaze() {
    return Notification.OFF;
  }

  notifyMime() {
    return Notification.OFF;
  }

  notifyMoM() {
    return Notification.OFF;
  }

  notifyPillory() {
    return Notification.OFF;
  }

  notifyPrison() {
    return Notification.OFF;
  }

  notifyQuiz() {
    return Notification.OFF;
  }

  notifySandwich() {
    return Notification.OFF;
  }

  notifyTurpentine() {
    return Notification.OFF;
  }

  notifyTwin() {
    return Notification.OFF;
  }

  notifyCountCheck() {
    return Notification.OFF;
  }

}

