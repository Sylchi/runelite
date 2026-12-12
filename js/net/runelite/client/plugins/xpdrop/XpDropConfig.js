import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class XpDropConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpDropConfig.__clinitDone) return;
    XpDropConfig.__clinitDone = true;
  }

  hideSkillIcons() {
    return false;
  }

  standardColor() {
  }

  getMeleePrayerColor() {
    return new Color(21, 128, 173);
  }

  getRangePrayerColor() {
    return new Color(21, 128, 173);
  }

  getMagePrayerColor() {
    return new Color(21, 128, 173);
  }

  fakeXpDropDelay() {
    return 0;
  }

}

