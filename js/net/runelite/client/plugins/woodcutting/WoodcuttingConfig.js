import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Notification } from '../../config/Notification.js';
import { ClueNestTier } from './config/ClueNestTier.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class WoodcuttingConfig extends Config {
  forestrySection = "forestry";

  static __fieldAnns = {
    forestrySection: { type: "String", anns: ["ConfigSection(name=Forestry,description=Configuration for forestry.,position=10)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingConfig.__clinitDone) return;
    WoodcuttingConfig.__clinitDone = true;
  }

  statTimeout() {
    return 5;
  }

  showNestNotification() {
    return Notification.ON;
  }

  clueNestNotifyTier() {
    return ClueNestTier.BEGINNER;
  }

  showWoodcuttingStats() {
    return true;
  }

  showRedwoodTrees() {
    return true;
  }

  showRespawnTimers() {
    return true;
  }

  forestryLeprechaunNotification() {
    return Notification.ON;
  }

  forestryRisingRootsNotification() {
    return Notification.ON;
  }

  forestryStrugglingSaplingNotification() {
    return Notification.ON;
  }

  forestryFloweringTreeNotification() {
    return Notification.ON;
  }

  forestryPoachersNotification() {
    return Notification.ON;
  }

  forestryPheasantControlNotification() {
    return Notification.ON;
  }

  forestryBeeHiveNotification() {
    return Notification.ON;
  }

  forestryEnchantmentRitualNotification() {
    return Notification.ON;
  }

  forestryFriendlyEntNotification() {
    return Notification.ON;
  }

  highlightGlowingRoots() {
    return true;
  }

  highlightMulch() {
    return true;
  }

  highlightFlowers() {
    return true;
  }

  highlightFoxTrap() {
    return true;
  }

  highlightPheasantNest() {
    return true;
  }

  highlightBeeHive() {
    return true;
  }

  highlightRitualCircle() {
    return true;
  }

  highlightLeprechaunRainbow() {
    return true;
  }

  showLeprechaunLuck() {
    return true;
  }

}

