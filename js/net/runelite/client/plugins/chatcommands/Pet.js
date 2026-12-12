import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class Pet {
  static ABYSSAL_ORPHAN = Object.assign(new Pet(), { __enumName: "ABYSSAL_ORPHAN" });
  static IKKLE_HYDRA = Object.assign(new Pet(), { __enumName: "IKKLE_HYDRA" });
  static CALLISTO_CUB = Object.assign(new Pet(), { __enumName: "CALLISTO_CUB" });
  static HELLPUPPY = Object.assign(new Pet(), { __enumName: "HELLPUPPY" });
  static PET_CHAOS_ELEMENTAL = Object.assign(new Pet(), { __enumName: "PET_CHAOS_ELEMENTAL" });
  static PET_ZILYANA = Object.assign(new Pet(), { __enumName: "PET_ZILYANA" });
  static PET_DARK_CORE = Object.assign(new Pet(), { __enumName: "PET_DARK_CORE" });
  static PET_DAGANNOTH_PRIME = Object.assign(new Pet(), { __enumName: "PET_DAGANNOTH_PRIME" });
  static PET_DAGANNOTH_SUPREME = Object.assign(new Pet(), { __enumName: "PET_DAGANNOTH_SUPREME" });
  static PET_DAGANNOTH_REX = Object.assign(new Pet(), { __enumName: "PET_DAGANNOTH_REX" });
  static TZREKJAD = Object.assign(new Pet(), { __enumName: "TZREKJAD" });
  static PET_GENERAL_GRAARDOR = Object.assign(new Pet(), { __enumName: "PET_GENERAL_GRAARDOR" });
  static BABY_MOLE = Object.assign(new Pet(), { __enumName: "BABY_MOLE" });
  static NOON = Object.assign(new Pet(), { __enumName: "NOON" });
  static JALNIBREK = Object.assign(new Pet(), { __enumName: "JALNIBREK" });
  static KALPHITE_PRINCESS = Object.assign(new Pet(), { __enumName: "KALPHITE_PRINCESS" });
  static PRINCE_BLACK_DRAGON = Object.assign(new Pet(), { __enumName: "PRINCE_BLACK_DRAGON" });
  static PET_KRAKEN = Object.assign(new Pet(), { __enumName: "PET_KRAKEN" });
  static PET_KREEARRA = Object.assign(new Pet(), { __enumName: "PET_KREEARRA" });
  static PET_KRIL_TSUTSAROTH = Object.assign(new Pet(), { __enumName: "PET_KRIL_TSUTSAROTH" });
  static SCORPIAS_OFFSPRING = Object.assign(new Pet(), { __enumName: "SCORPIAS_OFFSPRING" });
  static SKOTOS = Object.assign(new Pet(), { __enumName: "SKOTOS" });
  static PET_SMOKE_DEVIL = Object.assign(new Pet(), { __enumName: "PET_SMOKE_DEVIL" });
  static VENENATIS_SPIDERLING = Object.assign(new Pet(), { __enumName: "VENENATIS_SPIDERLING" });
  static VETION_JR = Object.assign(new Pet(), { __enumName: "VETION_JR" });
  static VORKI = Object.assign(new Pet(), { __enumName: "VORKI" });
  static PHOENIX = Object.assign(new Pet(), { __enumName: "PHOENIX" });
  static PET_SNAKELING = Object.assign(new Pet(), { __enumName: "PET_SNAKELING" });
  static OLMLET = Object.assign(new Pet(), { __enumName: "OLMLET" });
  static LIL_ZIK = Object.assign(new Pet(), { __enumName: "LIL_ZIK" });
  static BLOODHOUND = Object.assign(new Pet(), { __enumName: "BLOODHOUND" });
  static PET_PENANCE_QUEEN = Object.assign(new Pet(), { __enumName: "PET_PENANCE_QUEEN" });
  static HERON = Object.assign(new Pet(), { __enumName: "HERON" });
  static ROCK_GOLEM = Object.assign(new Pet(), { __enumName: "ROCK_GOLEM" });
  static BEAVER = Object.assign(new Pet(), { __enumName: "BEAVER" });
  static BABY_CHINCHOMPA = Object.assign(new Pet(), { __enumName: "BABY_CHINCHOMPA" });
  static GIANT_SQUIRREL = Object.assign(new Pet(), { __enumName: "GIANT_SQUIRREL" });
  static TANGLEROOT = Object.assign(new Pet(), { __enumName: "TANGLEROOT" });
  static ROCKY = Object.assign(new Pet(), { __enumName: "ROCKY" });
  static RIFT_GUARDIAN = Object.assign(new Pet(), { __enumName: "RIFT_GUARDIAN" });
  static HERBI = Object.assign(new Pet(), { __enumName: "HERBI" });
  static CHOMPY_CHICK = Object.assign(new Pet(), { __enumName: "CHOMPY_CHICK" });
  static SRARACHA = Object.assign(new Pet(), { __enumName: "SRARACHA" });
  static SMOLCANO = Object.assign(new Pet(), { __enumName: "SMOLCANO" });
  static YOUNGLLEF = Object.assign(new Pet(), { __enumName: "YOUNGLLEF" });
  static LITTLE_NIGHTMARE = Object.assign(new Pet(), { __enumName: "LITTLE_NIGHTMARE" });
  static LIL_CREATOR = Object.assign(new Pet(), { __enumName: "LIL_CREATOR" });
  static TINY_TEMPOR = Object.assign(new Pet(), { __enumName: "TINY_TEMPOR" });
  static NEXLING = Object.assign(new Pet(), { __enumName: "NEXLING" });
  static ABYSSAL_PROTECTOR = Object.assign(new Pet(), { __enumName: "ABYSSAL_PROTECTOR" });
  name() { return this.__enumName; }
  static values() { return [Pet.ABYSSAL_ORPHAN, Pet.IKKLE_HYDRA, Pet.CALLISTO_CUB, Pet.HELLPUPPY, Pet.PET_CHAOS_ELEMENTAL, Pet.PET_ZILYANA, Pet.PET_DARK_CORE, Pet.PET_DAGANNOTH_PRIME, Pet.PET_DAGANNOTH_SUPREME, Pet.PET_DAGANNOTH_REX, Pet.TZREKJAD, Pet.PET_GENERAL_GRAARDOR, Pet.BABY_MOLE, Pet.NOON, Pet.JALNIBREK, Pet.KALPHITE_PRINCESS, Pet.PRINCE_BLACK_DRAGON, Pet.PET_KRAKEN, Pet.PET_KREEARRA, Pet.PET_KRIL_TSUTSAROTH, Pet.SCORPIAS_OFFSPRING, Pet.SKOTOS, Pet.PET_SMOKE_DEVIL, Pet.VENENATIS_SPIDERLING, Pet.VETION_JR, Pet.VORKI, Pet.PHOENIX, Pet.PET_SNAKELING, Pet.OLMLET, Pet.LIL_ZIK, Pet.BLOODHOUND, Pet.PET_PENANCE_QUEEN, Pet.HERON, Pet.ROCK_GOLEM, Pet.BEAVER, Pet.BABY_CHINCHOMPA, Pet.GIANT_SQUIRREL, Pet.TANGLEROOT, Pet.ROCKY, Pet.RIFT_GUARDIAN, Pet.HERBI, Pet.CHOMPY_CHICK, Pet.SRARACHA, Pet.SMOLCANO, Pet.YOUNGLLEF, Pet.LITTLE_NIGHTMARE, Pet.LIL_CREATOR, Pet.TINY_TEMPOR, Pet.NEXLING, Pet.ABYSSAL_PROTECTOR]; }

  name;
  iconID;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getIconID() {
    return this.iconID;
  }

  setIconID(v) {
    this.iconID = v;
  }

  constructor(a0, a1) {
    this.name = a0;
    this.iconID = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (Pet.__clinitDone) return;
    Pet.__clinitDone = true;
  }

  static findPet(petName) {
    Pet.__clinit();
    for (const pet of values())
    {
      if (__eq(pet.name, petName))
      {
        return pet;
      }
    }
    return null;
  }

}

