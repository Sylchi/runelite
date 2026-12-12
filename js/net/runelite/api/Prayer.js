import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
export class Prayer {
  static THICK_SKIN = Object.assign(new Prayer(), { __enumName: "THICK_SKIN" });
  static BURST_OF_STRENGTH = Object.assign(new Prayer(), { __enumName: "BURST_OF_STRENGTH" });
  static CLARITY_OF_THOUGHT = Object.assign(new Prayer(), { __enumName: "CLARITY_OF_THOUGHT" });
  static SHARP_EYE = Object.assign(new Prayer(), { __enumName: "SHARP_EYE" });
  static MYSTIC_WILL = Object.assign(new Prayer(), { __enumName: "MYSTIC_WILL" });
  static ROCK_SKIN = Object.assign(new Prayer(), { __enumName: "ROCK_SKIN" });
  static SUPERHUMAN_STRENGTH = Object.assign(new Prayer(), { __enumName: "SUPERHUMAN_STRENGTH" });
  static IMPROVED_REFLEXES = Object.assign(new Prayer(), { __enumName: "IMPROVED_REFLEXES" });
  static RAPID_RESTORE = Object.assign(new Prayer(), { __enumName: "RAPID_RESTORE" });
  static RAPID_HEAL = Object.assign(new Prayer(), { __enumName: "RAPID_HEAL" });
  static PROTECT_ITEM = Object.assign(new Prayer(), { __enumName: "PROTECT_ITEM" });
  static HAWK_EYE = Object.assign(new Prayer(), { __enumName: "HAWK_EYE" });
  static MYSTIC_LORE = Object.assign(new Prayer(), { __enumName: "MYSTIC_LORE" });
  static STEEL_SKIN = Object.assign(new Prayer(), { __enumName: "STEEL_SKIN" });
  static ULTIMATE_STRENGTH = Object.assign(new Prayer(), { __enumName: "ULTIMATE_STRENGTH" });
  static INCREDIBLE_REFLEXES = Object.assign(new Prayer(), { __enumName: "INCREDIBLE_REFLEXES" });
  static PROTECT_FROM_MAGIC = Object.assign(new Prayer(), { __enumName: "PROTECT_FROM_MAGIC" });
  static PROTECT_FROM_MISSILES = Object.assign(new Prayer(), { __enumName: "PROTECT_FROM_MISSILES" });
  static PROTECT_FROM_MELEE = Object.assign(new Prayer(), { __enumName: "PROTECT_FROM_MELEE" });
  static EAGLE_EYE = Object.assign(new Prayer(), { __enumName: "EAGLE_EYE" });
  static MYSTIC_MIGHT = Object.assign(new Prayer(), { __enumName: "MYSTIC_MIGHT" });
  static RETRIBUTION = Object.assign(new Prayer(), { __enumName: "RETRIBUTION" });
  static REDEMPTION = Object.assign(new Prayer(), { __enumName: "REDEMPTION" });
  static SMITE = Object.assign(new Prayer(), { __enumName: "SMITE" });
  static CHIVALRY = Object.assign(new Prayer(), { __enumName: "CHIVALRY" });
  static DEADEYE = Object.assign(new Prayer(), { __enumName: "DEADEYE" });
  static MYSTIC_VIGOUR = Object.assign(new Prayer(), { __enumName: "MYSTIC_VIGOUR" });
  static PIETY = Object.assign(new Prayer(), { __enumName: "PIETY" });
  static PRESERVE = Object.assign(new Prayer(), { __enumName: "PRESERVE" });
  static RIGOUR = Object.assign(new Prayer(), { __enumName: "RIGOUR" });
  static AUGURY = Object.assign(new Prayer(), { __enumName: "AUGURY" });
  static ZEAL = Object.assign(new Prayer(), { __enumName: "ZEAL" });
  static RP_REJUVENATION = Object.assign(new Prayer(), { __enumName: "RP_REJUVENATION" });
  static RP_ANCIENT_STRENGTH = Object.assign(new Prayer(), { __enumName: "RP_ANCIENT_STRENGTH" });
  static RP_ANCIENT_SIGHT = Object.assign(new Prayer(), { __enumName: "RP_ANCIENT_SIGHT" });
  static RP_ANCIENT_WILL = Object.assign(new Prayer(), { __enumName: "RP_ANCIENT_WILL" });
  static RP_PROTECT_ITEM = Object.assign(new Prayer(), { __enumName: "RP_PROTECT_ITEM" });
  static RP_RUINOUS_GRACE = Object.assign(new Prayer(), { __enumName: "RP_RUINOUS_GRACE" });
  static RP_DAMPEN_MAGIC = Object.assign(new Prayer(), { __enumName: "RP_DAMPEN_MAGIC" });
  static RP_DAMPEN_RANGED = Object.assign(new Prayer(), { __enumName: "RP_DAMPEN_RANGED" });
  static RP_DAMPEN_MELEE = Object.assign(new Prayer(), { __enumName: "RP_DAMPEN_MELEE" });
  static RP_TRINITAS = Object.assign(new Prayer(), { __enumName: "RP_TRINITAS" });
  static RP_BERSERKER = Object.assign(new Prayer(), { __enumName: "RP_BERSERKER" });
  static RP_PURGE = Object.assign(new Prayer(), { __enumName: "RP_PURGE" });
  static RP_METABOLISE = Object.assign(new Prayer(), { __enumName: "RP_METABOLISE" });
  static RP_REBUKE = Object.assign(new Prayer(), { __enumName: "RP_REBUKE" });
  static RP_VINDICATION = Object.assign(new Prayer(), { __enumName: "RP_VINDICATION" });
  static RP_DECIMATE = Object.assign(new Prayer(), { __enumName: "RP_DECIMATE" });
  static RP_ANNIHILATE = Object.assign(new Prayer(), { __enumName: "RP_ANNIHILATE" });
  static RP_VAPORISE = Object.assign(new Prayer(), { __enumName: "RP_VAPORISE" });
  static RP_FUMUS_VOW = Object.assign(new Prayer(), { __enumName: "RP_FUMUS_VOW" });
  static RP_UMBRA_VOW = Object.assign(new Prayer(), { __enumName: "RP_UMBRA_VOW" });
  static RP_CRUORS_VOW = Object.assign(new Prayer(), { __enumName: "RP_CRUORS_VOW" });
  static RP_GLACIES_VOW = Object.assign(new Prayer(), { __enumName: "RP_GLACIES_VOW" });
  static RP_WRATH = Object.assign(new Prayer(), { __enumName: "RP_WRATH" });
  static RP_INTENSIFY = Object.assign(new Prayer(), { __enumName: "RP_INTENSIFY" });
  name() { return this.__enumName; }
  static values() { return [Prayer.THICK_SKIN, Prayer.BURST_OF_STRENGTH, Prayer.CLARITY_OF_THOUGHT, Prayer.SHARP_EYE, Prayer.MYSTIC_WILL, Prayer.ROCK_SKIN, Prayer.SUPERHUMAN_STRENGTH, Prayer.IMPROVED_REFLEXES, Prayer.RAPID_RESTORE, Prayer.RAPID_HEAL, Prayer.PROTECT_ITEM, Prayer.HAWK_EYE, Prayer.MYSTIC_LORE, Prayer.STEEL_SKIN, Prayer.ULTIMATE_STRENGTH, Prayer.INCREDIBLE_REFLEXES, Prayer.PROTECT_FROM_MAGIC, Prayer.PROTECT_FROM_MISSILES, Prayer.PROTECT_FROM_MELEE, Prayer.EAGLE_EYE, Prayer.MYSTIC_MIGHT, Prayer.RETRIBUTION, Prayer.REDEMPTION, Prayer.SMITE, Prayer.CHIVALRY, Prayer.DEADEYE, Prayer.MYSTIC_VIGOUR, Prayer.PIETY, Prayer.PRESERVE, Prayer.RIGOUR, Prayer.AUGURY, Prayer.ZEAL, Prayer.RP_REJUVENATION, Prayer.RP_ANCIENT_STRENGTH, Prayer.RP_ANCIENT_SIGHT, Prayer.RP_ANCIENT_WILL, Prayer.RP_PROTECT_ITEM, Prayer.RP_RUINOUS_GRACE, Prayer.RP_DAMPEN_MAGIC, Prayer.RP_DAMPEN_RANGED, Prayer.RP_DAMPEN_MELEE, Prayer.RP_TRINITAS, Prayer.RP_BERSERKER, Prayer.RP_PURGE, Prayer.RP_METABOLISE, Prayer.RP_REBUKE, Prayer.RP_VINDICATION, Prayer.RP_DECIMATE, Prayer.RP_ANNIHILATE, Prayer.RP_VAPORISE, Prayer.RP_FUMUS_VOW, Prayer.RP_UMBRA_VOW, Prayer.RP_CRUORS_VOW, Prayer.RP_GLACIES_VOW, Prayer.RP_WRATH, Prayer.RP_INTENSIFY]; }

  varbit = 0;

  static __ctorParams = {
    1: [{ type: "int" }],
  };

  constructor(varbit) {
    (this.varbit = varbit);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Prayer.__clinitDone) return;
    Prayer.__clinitDone = true;
  }

  getVarbit() {
    return this.varbit;
  }

}

