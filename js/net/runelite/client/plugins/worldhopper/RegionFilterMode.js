import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { IllegalArgumentException } from '../../../../../../tools/runtime/java/lang/IllegalArgumentException.js';

export class RegionFilterMode {
  static AUSTRALIA = Object.assign(new RegionFilterMode(), { __enumName: "AUSTRALIA" });
  static GERMANY = Object.assign(new RegionFilterMode(), { __enumName: "GERMANY" });
  static UNITED_KINGDOM = Object.assign(new RegionFilterMode(), { __enumName: "UNITED_KINGDOM" });
  static UNITED_STATES = Object.assign(new RegionFilterMode(), { __enumName: "UNITED_STATES" });
  static BRAZIL = Object.assign(new RegionFilterMode(), { __enumName: "BRAZIL" });
  static JAPAN = Object.assign(new RegionFilterMode(), { __enumName: "JAPAN" });
  static SINGAPORE = Object.assign(new RegionFilterMode(), { __enumName: "SINGAPORE" });
  static SOUTH_AFRICA = Object.assign(new RegionFilterMode(), { __enumName: "SOUTH_AFRICA" });
  name() { return this.__enumName; }
  static values() { return [RegionFilterMode.AUSTRALIA, RegionFilterMode.GERMANY, RegionFilterMode.UNITED_KINGDOM, RegionFilterMode.UNITED_STATES, RegionFilterMode.BRAZIL, RegionFilterMode.JAPAN, RegionFilterMode.SINGAPORE, RegionFilterMode.SOUTH_AFRICA]; }

  region;

  static __fieldAnns = {
    region: { type: "WorldRegion", anns: ["Getter"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RegionFilterMode.__clinitDone) return;
    RegionFilterMode.__clinitDone = true;
  }

  static of_(region) {
    RegionFilterMode.__clinit();
    for (const rfm of values())
    {
      if ((rfm.region == region))
      {
        return rfm;
      }
    }
    throw new IllegalArgumentException();
  }

}

