import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { XpPanelLabel } from './XpPanelLabel.js';
import { XpProgressBarLabel } from './XpProgressBarLabel.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpTrackerConfig extends Config {
  overlaySection = "overlay";

  static __fieldAnns = {
    overlaySection: { type: "String", anns: ["ConfigSection(name=Overlay,description=Canvas overlay options.,position=99)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpTrackerConfig.__clinitDone) return;
    XpTrackerConfig.__clinitDone = true;
  }

  saveState() {
    return true;
  }

  hideMaxed() {
    return false;
  }

  pauseOnLogout() {
    return true;
  }

  showIntermediateLevels() {
    return false;
  }

  pauseSkillAfter() {
    return 0;
  }

  resetSkillRateAfter() {
    return 0;
  }

  skillTabOverlayMenuOptions() {
    return true;
  }

  onScreenDisplayMode() {
    return XpPanelLabel.XP_GAINED;
  }

  onScreenDisplayModeBottom() {
    return XpPanelLabel.XP_HOUR;
  }

  xpPanelLabel1() {
    return XpPanelLabel.XP_GAINED;
  }

  xpPanelLabel2() {
    return XpPanelLabel.XP_LEFT;
  }

  xpPanelLabel3() {
    return XpPanelLabel.XP_HOUR;
  }

  xpPanelLabel4() {
    return XpPanelLabel.ACTIONS_LEFT;
  }

  progressBarLabel() {
    return XpProgressBarLabel.PERCENTAGE;
  }

  progressBarTooltipLabel() {
    return XpProgressBarLabel.TIME_TO_LEVEL;
  }

  prioritizeRecentXpSkills() {
    return false;
  }

  wiseOldManOpenOption() {
    return true;
  }

}

