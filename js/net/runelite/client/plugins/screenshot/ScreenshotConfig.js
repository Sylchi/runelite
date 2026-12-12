import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScreenshotConfig extends Config {
  whatSection = "what";

  static __fieldAnns = {
    whatSection: { type: "String", anns: ["ConfigSection(name=What to screenshot,description=All the options that select what to screenshot.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScreenshotConfig.__clinitDone) return;
    ScreenshotConfig.__clinitDone = true;
  }

  includeFrame() {
    return true;
  }

  displayDate() {
    return true;
  }

  notifyWhenTaken() {
    return true;
  }

  copyToClipboard() {
    return false;
  }

  hotkey() {
    return Keybind.NOT_SET;
  }

  screenshotRewards() {
    return true;
  }

  screenshotLevels() {
    return true;
  }

  screenshotKingdom() {
    return true;
  }

  screenshotPet() {
    return true;
  }

  screenshotKills() {
    return false;
  }

  screenshotBossKills() {
    return false;
  }

  screenshotPlayerDeath() {
    return false;
  }

  screenshotFriendDeath() {
    return false;
  }

  screenshotClanDeath() {
    return false;
  }

  screenshotDuels() {
    return false;
  }

  screenshotValuableDrop() {
    return false;
  }

  valuableDropThreshold() {
    return 0;
  }

  screenshotUntradeableDrop() {
    return false;
  }

  screenshotKick() {
    return false;
  }

  screenshotHighGamble() {
    return false;
  }

  screenshotCollectionLogEntries() {
    return true;
  }

  screenshotCombatAchievements() {
    return true;
  }

  screenshotLeagueTasks() {
    return true;
  }

  screenshotWildernessLootChest() {
    return true;
  }

}

