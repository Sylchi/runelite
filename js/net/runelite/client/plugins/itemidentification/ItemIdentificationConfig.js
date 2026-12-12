import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemIdentificationMode } from './ItemIdentificationMode.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemIdentificationConfig extends Config {
  identificationSection = "identification";

  static __fieldAnns = {
    identificationSection: { type: "String", anns: ["ConfigSection(name=Categories,description=The categories of items to identify.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ItemIdentificationConfig.__clinitDone) return;
    ItemIdentificationConfig.__clinitDone = true;
  }

  identificationType() {
    return ItemIdentificationMode.SHORT;
  }

  textColor() {
    return Color.WHITE;
  }

  showHerbSeeds() {
    return true;
  }

  showAllotmentSeeds() {
    return false;
  }

  showFlowerSeeds() {
    return false;
  }

  showFruitTreeSeeds() {
    return false;
  }

  showTreeSeeds() {
    return false;
  }

  showSpecialSeeds() {
    return false;
  }

  showBerrySeeds() {
    return false;
  }

  showHopsSeeds() {
    return false;
  }

  showCoralFrags() {
    return false;
  }

  showSacks() {
    return false;
  }

  showHerbs() {
    return false;
  }

  showLogs() {
    return false;
  }

  showPyreLogs() {
    return false;
  }

  showSapTreatedLogs() {
    return false;
  }

  showPlanks() {
    return false;
  }

  showRepairKits() {
    return false;
  }

  showYarn() {
    return false;
  }

  showCloth() {
    return false;
  }

  showSaplings() {
    return true;
  }

  showComposts() {
    return false;
  }

  showOres() {
    return false;
  }

  showBars() {
    return false;
  }

  showGems() {
    return false;
  }

  showPotions() {
    return false;
  }

  showButterflyMothJars() {
    return false;
  }

  showImplingJars() {
    return false;
  }

  showTablets() {
    return false;
  }

  showTeleportScrolls() {
    return false;
  }

  showJewellery() {
    return false;
  }

  showEnchantedJewellery() {
    return false;
  }

  showWines() {
    return false;
  }

}

