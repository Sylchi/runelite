import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PotionDuration {
  static ANTIPOISON = Object.assign(new PotionDuration(), { __enumName: "ANTIPOISON" });
  static SUPERANTIPOISON = Object.assign(new PotionDuration(), { __enumName: "SUPERANTIPOISON" });
  static ANTIDOTE_P = Object.assign(new PotionDuration(), { __enumName: "ANTIDOTE_P" });
  static ANTIDOTE_PP = Object.assign(new PotionDuration(), { __enumName: "ANTIDOTE_PP" });
  static ANTIVENOM = Object.assign(new PotionDuration(), { __enumName: "ANTIVENOM" });
  static ANTIVENOM_P = Object.assign(new PotionDuration(), { __enumName: "ANTIVENOM_P" });
  static EXTENDED_ANTIVENOM_P = Object.assign(new PotionDuration(), { __enumName: "EXTENDED_ANTIVENOM_P" });
  static ANTIFIRE = Object.assign(new PotionDuration(), { __enumName: "ANTIFIRE" });
  static EXTENDED_ANTIFIRE = Object.assign(new PotionDuration(), { __enumName: "EXTENDED_ANTIFIRE" });
  static SUPER_ANTIFIRE = Object.assign(new PotionDuration(), { __enumName: "SUPER_ANTIFIRE" });
  static EXTENDED_SUPER_ANTIFIRE = Object.assign(new PotionDuration(), { __enumName: "EXTENDED_SUPER_ANTIFIRE" });
  static ANTIPOISON_MIX = Object.assign(new PotionDuration(), { __enumName: "ANTIPOISON_MIX" });
  static ANTIPOISON_SUPERMIX = Object.assign(new PotionDuration(), { __enumName: "ANTIPOISON_SUPERMIX" });
  static ANTIDOTE_PLUS_MIX = Object.assign(new PotionDuration(), { __enumName: "ANTIDOTE_PLUS_MIX" });
  static EXTENDED_ANTIFIRE_MIX = Object.assign(new PotionDuration(), { __enumName: "EXTENDED_ANTIFIRE_MIX" });
  static SUPER_ANTIFIRE_MIX = Object.assign(new PotionDuration(), { __enumName: "SUPER_ANTIFIRE_MIX" });
  static EXTENDED_SUPER_ANTIFIRE_MIX = Object.assign(new PotionDuration(), { __enumName: "EXTENDED_SUPER_ANTIFIRE_MIX" });
  name() { return this.__enumName; }
  static values() { return [PotionDuration.ANTIPOISON, PotionDuration.SUPERANTIPOISON, PotionDuration.ANTIDOTE_P, PotionDuration.ANTIDOTE_PP, PotionDuration.ANTIVENOM, PotionDuration.ANTIVENOM_P, PotionDuration.EXTENDED_ANTIVENOM_P, PotionDuration.ANTIFIRE, PotionDuration.EXTENDED_ANTIFIRE, PotionDuration.SUPER_ANTIFIRE, PotionDuration.EXTENDED_SUPER_ANTIFIRE, PotionDuration.ANTIPOISON_MIX, PotionDuration.ANTIPOISON_SUPERMIX, PotionDuration.ANTIDOTE_PLUS_MIX, PotionDuration.EXTENDED_ANTIFIRE_MIX, PotionDuration.SUPER_ANTIFIRE_MIX, PotionDuration.EXTENDED_SUPER_ANTIFIRE_MIX]; }

  durationRanges;
  itemIds = 0;
  static potions;

  static __fieldAnns = {
    durationRanges: { type: "PotionDurationRange", anns: ["Getter"] },
  };

  static __ctorParams = {
    2: [{ type: "Duration", ctor: () => Duration }, { type: "int" }],
    2: [{ type: "PotionDurationRange" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Duration && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(duration, itemIds) {
    let ranges = new Array(1);
    (ranges[0] = new PotionDurationRange("", duration));
    (this.durationRanges = ranges);
    (this.itemIds = itemIds);
  }

  __ctor1(durationRanges, itemIds) {
    (this.durationRanges = durationRanges);
    (this.itemIds = itemIds);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PotionDuration.__clinitDone) return;
    PotionDuration.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const potion of values())
    {
      for (const id of potion.itemIds)
      {
        builder.put(id, potion);
      }
    }
    (PotionDuration.potions = builder.build());
  }

  static get_(id) {
    PotionDuration.__clinit();
    return PotionDuration.potions.get_(id);
  }

}


export class PotionDurationRange {
  potionName;
  lowestDuration;
  lowestDuration;

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "Duration", ctor: () => Duration }],
    3: [{ type: "String", ctor: () => String }, { type: "Duration", ctor: () => Duration }, { type: "Duration", ctor: () => Duration }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof Duration) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && __args[1] instanceof Duration && __args[2] instanceof Duration) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(potionName, duration) {
    (this.potionName = potionName);
    (this.lowestDuration = (this.highestDuration = duration));
  }

  __ctor1(potionName, lowestDuration, highestDuration) {
    (this.potionName = potionName);
    (this.lowestDuration = lowestDuration);
    (this.highestDuration = highestDuration);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PotionDurationRange.__clinitDone) return;
    PotionDurationRange.__clinitDone = true;
  }

}

