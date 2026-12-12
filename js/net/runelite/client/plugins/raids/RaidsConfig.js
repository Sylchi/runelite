import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';

export class RaidsConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RaidsConfig.__clinitDone) return;
    RaidsConfig.__clinitDone = true;
  }

  raidsTimer() {
    return true;
  }

  pointsMessage() {
    return true;
  }

  scoutOverlay() {
    return true;
  }

  scoutOverlayAtBank() {
    return true;
  }

  scoutOverlayInRaid() {
    return true;
  }

  fcDisplay() {
    return false;
  }

  whitelistedRooms() {
    return "";
  }

  blacklistedRooms() {
    return "";
  }

  enableRotationWhitelist() {
    return false;
  }

  whitelistedRotations() {
    return "";
  }

  enableLayoutWhitelist() {
    return false;
  }

  whitelistedLayouts() {
    return "";
  }

  layoutMessage() {
    return false;
  }

  screenshotHotkey() {
    return Keybind.NOT_SET;
  }

  copyToClipboard() {
    return true;
  }

}

