import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Plugin } from '../Plugin.js';
import { InfoBox } from '../../ui/overlay/infobox/InfoBox.js';
import { PrayerType } from './PrayerType.js';

export class PrayerCounter extends InfoBox {
  prayerType;

  static __fieldAnns = {
    prayerType: { type: "PrayerType", anns: ["Getter"], ctor: () => PrayerType },
  };

  static __ctorParams = {
    2: [{ type: "Plugin", ctor: () => Plugin }, { type: "PrayerType", ctor: () => PrayerType }],
  };

  constructor(plugin, prayerType) {
    super(null, plugin);
    (this.prayerType = prayerType);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerCounter.__clinitDone) return;
    PrayerCounter.__clinitDone = true;
  }

  getText() {
    return null;
  }

  getTextColor() {
    return null;
  }

  getTooltip() {
    return this.prayerType.getDescription();
  }

}

