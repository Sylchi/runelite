import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
export class AbyssRifts {
  static AIR_RIFT = Object.assign(new AbyssRifts(), { __enumName: "AIR_RIFT" });
  static BLOOD_RIFT = Object.assign(new AbyssRifts(), { __enumName: "BLOOD_RIFT" });
  static BODY_RIFT = Object.assign(new AbyssRifts(), { __enumName: "BODY_RIFT" });
  static CHAOS_RIFT = Object.assign(new AbyssRifts(), { __enumName: "CHAOS_RIFT" });
  static COSMIC_RIFT = Object.assign(new AbyssRifts(), { __enumName: "COSMIC_RIFT" });
  static DEATH_RIFT = Object.assign(new AbyssRifts(), { __enumName: "DEATH_RIFT" });
  static EARTH_RIFT = Object.assign(new AbyssRifts(), { __enumName: "EARTH_RIFT" });
  static FIRE_RIFT = Object.assign(new AbyssRifts(), { __enumName: "FIRE_RIFT" });
  static LAW_RIFT = Object.assign(new AbyssRifts(), { __enumName: "LAW_RIFT" });
  static MIND_RIFT = Object.assign(new AbyssRifts(), { __enumName: "MIND_RIFT" });
  static NATURE_RIFT = Object.assign(new AbyssRifts(), { __enumName: "NATURE_RIFT" });
  static SOUL_RIFT = Object.assign(new AbyssRifts(), { __enumName: "SOUL_RIFT" });
  static WATER_RIFT = Object.assign(new AbyssRifts(), { __enumName: "WATER_RIFT" });
  name() { return this.__enumName; }
  static values() { return [AbyssRifts.AIR_RIFT, AbyssRifts.BLOOD_RIFT, AbyssRifts.BODY_RIFT, AbyssRifts.CHAOS_RIFT, AbyssRifts.COSMIC_RIFT, AbyssRifts.DEATH_RIFT, AbyssRifts.EARTH_RIFT, AbyssRifts.FIRE_RIFT, AbyssRifts.LAW_RIFT, AbyssRifts.MIND_RIFT, AbyssRifts.NATURE_RIFT, AbyssRifts.SOUL_RIFT, AbyssRifts.WATER_RIFT]; }

  objectId = 0;
  itemId = 0;
  configEnabled;
  static rifts;

  static __fieldAnns = {
    objectId: { type: "int", anns: ["Getter"] },
    itemId: { type: "int", anns: ["Getter"] },
    configEnabled: { type: "Predicate", anns: ["Getter"] },
  };

  constructor(a0, a1, a2) {
    this.objectId = a0;
    this.itemId = a1;
    this.configEnabled = a2;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AbyssRifts.__clinitDone) return;
    AbyssRifts.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const s of values())
    {
      builder.put(s.getObjectId(), s);
    }
    (AbyssRifts.rifts = builder.build());
  }

  static getRift(id) {
    AbyssRifts.__clinit();
    return AbyssRifts.rifts.get_(id);
  }

}

