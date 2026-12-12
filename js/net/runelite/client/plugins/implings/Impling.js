import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImplingType } from './ImplingType.js';

export class Impling {
  static BABY = Object.assign(new Impling(), { __enumName: "BABY" });
  static BABY_2 = Object.assign(new Impling(), { __enumName: "BABY_2" });
  static YOUNG = Object.assign(new Impling(), { __enumName: "YOUNG" });
  static YOUNG_2 = Object.assign(new Impling(), { __enumName: "YOUNG_2" });
  static GOURMET = Object.assign(new Impling(), { __enumName: "GOURMET" });
  static GOURMET_2 = Object.assign(new Impling(), { __enumName: "GOURMET_2" });
  static EARTH = Object.assign(new Impling(), { __enumName: "EARTH" });
  static EARTH_2 = Object.assign(new Impling(), { __enumName: "EARTH_2" });
  static ESSENCE = Object.assign(new Impling(), { __enumName: "ESSENCE" });
  static ESSENCE_2 = Object.assign(new Impling(), { __enumName: "ESSENCE_2" });
  static ECLECTIC = Object.assign(new Impling(), { __enumName: "ECLECTIC" });
  static ECLECTIC_2 = Object.assign(new Impling(), { __enumName: "ECLECTIC_2" });
  static NATURE = Object.assign(new Impling(), { __enumName: "NATURE" });
  static NATURE_2 = Object.assign(new Impling(), { __enumName: "NATURE_2" });
  static MAGPIE = Object.assign(new Impling(), { __enumName: "MAGPIE" });
  static MAGPIE_2 = Object.assign(new Impling(), { __enumName: "MAGPIE_2" });
  static NINJA = Object.assign(new Impling(), { __enumName: "NINJA" });
  static NINJA_2 = Object.assign(new Impling(), { __enumName: "NINJA_2" });
  static CRYSTAL = Object.assign(new Impling(), { __enumName: "CRYSTAL" });
  static CRYSTAL_2 = Object.assign(new Impling(), { __enumName: "CRYSTAL_2" });
  static CRYSTAL_3 = Object.assign(new Impling(), { __enumName: "CRYSTAL_3" });
  static CRYSTAL_4 = Object.assign(new Impling(), { __enumName: "CRYSTAL_4" });
  static CRYSTAL_5 = Object.assign(new Impling(), { __enumName: "CRYSTAL_5" });
  static CRYSTAL_6 = Object.assign(new Impling(), { __enumName: "CRYSTAL_6" });
  static CRYSTAL_7 = Object.assign(new Impling(), { __enumName: "CRYSTAL_7" });
  static CRYSTAL_8 = Object.assign(new Impling(), { __enumName: "CRYSTAL_8" });
  static CRYSTAL_9 = Object.assign(new Impling(), { __enumName: "CRYSTAL_9" });
  static CRYSTAL_10 = Object.assign(new Impling(), { __enumName: "CRYSTAL_10" });
  static CRYSTAL_11 = Object.assign(new Impling(), { __enumName: "CRYSTAL_11" });
  static CRYSTAL_12 = Object.assign(new Impling(), { __enumName: "CRYSTAL_12" });
  static CRYSTAL_13 = Object.assign(new Impling(), { __enumName: "CRYSTAL_13" });
  static CRYSTAL_14 = Object.assign(new Impling(), { __enumName: "CRYSTAL_14" });
  static CRYSTAL_15 = Object.assign(new Impling(), { __enumName: "CRYSTAL_15" });
  static CRYSTAL_16 = Object.assign(new Impling(), { __enumName: "CRYSTAL_16" });
  static CRYSTAL_17 = Object.assign(new Impling(), { __enumName: "CRYSTAL_17" });
  static DRAGON = Object.assign(new Impling(), { __enumName: "DRAGON" });
  static DRAGON_2 = Object.assign(new Impling(), { __enumName: "DRAGON_2" });
  static LUCKY = Object.assign(new Impling(), { __enumName: "LUCKY" });
  static LUCKY_2 = Object.assign(new Impling(), { __enumName: "LUCKY_2" });
  name() { return this.__enumName; }
  static values() { return [Impling.BABY, Impling.BABY_2, Impling.YOUNG, Impling.YOUNG_2, Impling.GOURMET, Impling.GOURMET_2, Impling.EARTH, Impling.EARTH_2, Impling.ESSENCE, Impling.ESSENCE_2, Impling.ECLECTIC, Impling.ECLECTIC_2, Impling.NATURE, Impling.NATURE_2, Impling.MAGPIE, Impling.MAGPIE_2, Impling.NINJA, Impling.NINJA_2, Impling.CRYSTAL, Impling.CRYSTAL_2, Impling.CRYSTAL_3, Impling.CRYSTAL_4, Impling.CRYSTAL_5, Impling.CRYSTAL_6, Impling.CRYSTAL_7, Impling.CRYSTAL_8, Impling.CRYSTAL_9, Impling.CRYSTAL_10, Impling.CRYSTAL_11, Impling.CRYSTAL_12, Impling.CRYSTAL_13, Impling.CRYSTAL_14, Impling.CRYSTAL_15, Impling.CRYSTAL_16, Impling.CRYSTAL_17, Impling.DRAGON, Impling.DRAGON_2, Impling.LUCKY, Impling.LUCKY_2]; }

  implingType;
  npcId = 0;
  static IMPLINGS;

  getImplingType() {
    return this.implingType;
  }

  setImplingType(v) {
    this.implingType = v;
  }

  getNpcId() {
    return this.npcId;
  }

  setNpcId(v) {
    this.npcId = v;
  }

  constructor(a0, a1) {
    this.implingType = a0;
    this.npcId = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Impling.__clinitDone) return;
    Impling.__clinitDone = true;
    let builder = new ImmutableMap.Builder();
    for (const impling of values())
    {
      builder.put(impling.npcId, impling);
    }
    (Impling.IMPLINGS = builder.build());
  }

  static findImpling(npcId) {
    Impling.__clinit();
    return Impling.IMPLINGS.get_(npcId);
  }

}

