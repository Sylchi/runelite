import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RunecraftConfig extends Config {
  GROUP = "runecraft";
  riftSection = "rifts";

  static __fieldAnns = {
    riftSection: { type: "String", anns: ["ConfigSection(name=Rift settings,description=Abyss rift overlay settings.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunecraftConfig.__clinitDone) return;
    RunecraftConfig.__clinitDone = true;
  }

  showPouch() {
    return true;
  }

  pouchDegrade() {
    return true;
  }

  showRifts() {
    return true;
  }

  showClickBox() {
    return true;
  }

  showAir() {
    return true;
  }

  showBlood() {
    return true;
  }

  showBody() {
    return true;
  }

  showChaos() {
    return true;
  }

  showCosmic() {
    return true;
  }

  showDeath() {
    return true;
  }

  showEarth() {
    return true;
  }

  showFire() {
    return true;
  }

  showLaw() {
    return true;
  }

  showMind() {
    return true;
  }

  showNature() {
    return true;
  }

  showSoul() {
    return true;
  }

  showWater() {
    return true;
  }

  hightlightDarkMage() {
    return true;
  }

  degradingNotification() {
    return Notification.ON;
  }

}

