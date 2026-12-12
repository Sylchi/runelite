import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';
import { Keybind } from '../../config/Keybind.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PartyConfig extends Config {
  GROUP = "party";
  SECTION_STATUS_OVERLAY = "statusOverlay";

  static __fieldAnns = {
    SECTION_STATUS_OVERLAY: { type: "String", anns: ["ConfigSection(name=Player status overlay,description=Player status such as health, prayer, and special attack energy drawn on player models.,position=100)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyConfig.__clinitDone) return;
    PartyConfig.__clinitDone = true;
  }

  pings() {
    return true;
  }

  sounds() {
    return true;
  }

  recolorNames() {
    return true;
  }

  pingHotkey() {
    return Keybind.NOT_SET;
  }

  memberColor() {
  }

  setMemberColor(newMemberColor) {
  }

  statusOverlayHealth() {
    return false;
  }

  statusOverlayPrayer() {
    return false;
  }

  statusOverlayStamina() {
    return false;
  }

  statusOverlaySpec() {
    return false;
  }

  statusOverlayVeng() {
    return true;
  }

  statusOverlayRenderSelf() {
    return true;
  }

  previousPartyId() {
    return "";
  }

  setPreviousPartyId(id) {
  }

}

