import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';

export class PohConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PohConfig.__clinitDone) return;
    PohConfig.__clinitDone = true;
  }

  showPortals() {
    return true;
  }

  showAltar() {
    return true;
  }

  showGlory() {
    return true;
  }

  showPools() {
    return true;
  }

  showRepairStand() {
    return true;
  }

  showExitPortal() {
    return true;
  }

  showBurner() {
    return true;
  }

  showSpellbook() {
    return true;
  }

  showJewelleryBox() {
    return true;
  }

  showMagicTravel() {
    return true;
  }

  showPortalNexus() {
    return true;
  }

  showDigsitePendant() {
    return true;
  }

  showXericsTalisman() {
    return true;
  }

  showMythicalCape() {
    return true;
  }

}

