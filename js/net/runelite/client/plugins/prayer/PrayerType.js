import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Client } from '../../../api/Client.js';
import { Prayer } from '../../../api/Prayer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PrayerType {
  static THICK_SKIN = Object.assign(new PrayerType(), { __enumName: "THICK_SKIN" });
  static BURST_OF_STRENGTH = Object.assign(new PrayerType(), { __enumName: "BURST_OF_STRENGTH" });
  static CLARITY_OF_THOUGHT = Object.assign(new PrayerType(), { __enumName: "CLARITY_OF_THOUGHT" });
  static SHARP_EYE = Object.assign(new PrayerType(), { __enumName: "SHARP_EYE" });
  static MYSTIC_WILL = Object.assign(new PrayerType(), { __enumName: "MYSTIC_WILL" });
  static ROCK_SKIN = Object.assign(new PrayerType(), { __enumName: "ROCK_SKIN" });
  static SUPERHUMAN_STRENGTH = Object.assign(new PrayerType(), { __enumName: "SUPERHUMAN_STRENGTH" });
  static IMPROVED_REFLEXES = Object.assign(new PrayerType(), { __enumName: "IMPROVED_REFLEXES" });
  static RAPID_RESTORE = Object.assign(new PrayerType(), { __enumName: "RAPID_RESTORE" });
  static RAPID_HEAL = Object.assign(new PrayerType(), { __enumName: "RAPID_HEAL" });
  static PROTECT_ITEM = Object.assign(new PrayerType(), { __enumName: "PROTECT_ITEM" });
  static HAWK_EYE = Object.assign(new PrayerType(), { __enumName: "HAWK_EYE" });
  static MYSTIC_LORE = Object.assign(new PrayerType(), { __enumName: "MYSTIC_LORE" });
  static STEEL_SKIN = Object.assign(new PrayerType(), { __enumName: "STEEL_SKIN" });
  static ULTIMATE_STRENGTH = Object.assign(new PrayerType(), { __enumName: "ULTIMATE_STRENGTH" });
  static INCREDIBLE_REFLEXES = Object.assign(new PrayerType(), { __enumName: "INCREDIBLE_REFLEXES" });
  static PROTECT_FROM_MAGIC = Object.assign(new PrayerType(), { __enumName: "PROTECT_FROM_MAGIC" });
  static PROTECT_FROM_MISSILES = Object.assign(new PrayerType(), { __enumName: "PROTECT_FROM_MISSILES" });
  static PROTECT_FROM_MELEE = Object.assign(new PrayerType(), { __enumName: "PROTECT_FROM_MELEE" });
  static EAGLE_EYE = Object.assign(new PrayerType(), { __enumName: "EAGLE_EYE" });
  static MYSTIC_MIGHT = Object.assign(new PrayerType(), { __enumName: "MYSTIC_MIGHT" });
  static RETRIBUTION = Object.assign(new PrayerType(), { __enumName: "RETRIBUTION" });
  static REDEMPTION = Object.assign(new PrayerType(), { __enumName: "REDEMPTION" });
  static SMITE = Object.assign(new PrayerType(), { __enumName: "SMITE" });
  static PRESERVE = Object.assign(new PrayerType(), { __enumName: "PRESERVE" });
  static CHIVALRY = Object.assign(new PrayerType(), { __enumName: "CHIVALRY" });
  static DEADEYE = Object.assign(new PrayerType(), { __enumName: "DEADEYE" });
  static MYSTIC_VIGOUR = Object.assign(new PrayerType(), { __enumName: "MYSTIC_VIGOUR" });
  static PIETY = Object.assign(new PrayerType(), { __enumName: "PIETY" });
  static ZEAL = Object.assign(new PrayerType(), { __enumName: "ZEAL" });
  static RIGOUR = Object.assign(new PrayerType(), { __enumName: "RIGOUR" });
  static AUGURY = Object.assign(new PrayerType(), { __enumName: "AUGURY" });
  static RP_REJUVENATION = Object.assign(new PrayerType(), { __enumName: "RP_REJUVENATION" });
  static RP_ANCIENT_STRENGTH = Object.assign(new PrayerType(), { __enumName: "RP_ANCIENT_STRENGTH" });
  static RP_ANCIENT_SIGHT = Object.assign(new PrayerType(), { __enumName: "RP_ANCIENT_SIGHT" });
  static RP_ANCIENT_WILL = Object.assign(new PrayerType(), { __enumName: "RP_ANCIENT_WILL" });
  static RP_PROTECT_ITEM = Object.assign(new PrayerType(), { __enumName: "RP_PROTECT_ITEM" });
  static RP_RUINOUS_GRACE = Object.assign(new PrayerType(), { __enumName: "RP_RUINOUS_GRACE" });
  static RP_DAMPEN_MAGIC = Object.assign(new PrayerType(), { __enumName: "RP_DAMPEN_MAGIC" });
  static RP_DAMPEN_RANGE = Object.assign(new PrayerType(), { __enumName: "RP_DAMPEN_RANGE" });
  static RP_DAMPEN_MELEE = Object.assign(new PrayerType(), { __enumName: "RP_DAMPEN_MELEE" });
  static RP_TRINITAS = Object.assign(new PrayerType(), { __enumName: "RP_TRINITAS" });
  static RP_BERSERKER = Object.assign(new PrayerType(), { __enumName: "RP_BERSERKER" });
  static RP_PURGE = Object.assign(new PrayerType(), { __enumName: "RP_PURGE" });
  static RP_METABOLISE = Object.assign(new PrayerType(), { __enumName: "RP_METABOLISE" });
  static RP_REBUKE = Object.assign(new PrayerType(), { __enumName: "RP_REBUKE" });
  static RP_VINDICATION = Object.assign(new PrayerType(), { __enumName: "RP_VINDICATION" });
  static RP_DECIMATE = Object.assign(new PrayerType(), { __enumName: "RP_DECIMATE" });
  static RP_ANNIHILATE = Object.assign(new PrayerType(), { __enumName: "RP_ANNIHILATE" });
  static RP_VAPORISE = Object.assign(new PrayerType(), { __enumName: "RP_VAPORISE" });
  static RP_FUMUS_VOW = Object.assign(new PrayerType(), { __enumName: "RP_FUMUS_VOW" });
  static RP_UMBRAS_VOW = Object.assign(new PrayerType(), { __enumName: "RP_UMBRAS_VOW" });
  static RP_CRUORS_VOW = Object.assign(new PrayerType(), { __enumName: "RP_CRUORS_VOW" });
  static RP_GLACIES_VOW = Object.assign(new PrayerType(), { __enumName: "RP_GLACIES_VOW" });
  static RP_WRATH = Object.assign(new PrayerType(), { __enumName: "RP_WRATH" });
  static RP_INTENSIFY = Object.assign(new PrayerType(), { __enumName: "RP_INTENSIFY" });
  name() { return this.__enumName; }
  static values() { return [PrayerType.THICK_SKIN, PrayerType.BURST_OF_STRENGTH, PrayerType.CLARITY_OF_THOUGHT, PrayerType.SHARP_EYE, PrayerType.MYSTIC_WILL, PrayerType.ROCK_SKIN, PrayerType.SUPERHUMAN_STRENGTH, PrayerType.IMPROVED_REFLEXES, PrayerType.RAPID_RESTORE, PrayerType.RAPID_HEAL, PrayerType.PROTECT_ITEM, PrayerType.HAWK_EYE, PrayerType.MYSTIC_LORE, PrayerType.STEEL_SKIN, PrayerType.ULTIMATE_STRENGTH, PrayerType.INCREDIBLE_REFLEXES, PrayerType.PROTECT_FROM_MAGIC, PrayerType.PROTECT_FROM_MISSILES, PrayerType.PROTECT_FROM_MELEE, PrayerType.EAGLE_EYE, PrayerType.MYSTIC_MIGHT, PrayerType.RETRIBUTION, PrayerType.REDEMPTION, PrayerType.SMITE, PrayerType.PRESERVE, PrayerType.CHIVALRY, PrayerType.DEADEYE, PrayerType.MYSTIC_VIGOUR, PrayerType.PIETY, PrayerType.ZEAL, PrayerType.RIGOUR, PrayerType.AUGURY, PrayerType.RP_REJUVENATION, PrayerType.RP_ANCIENT_STRENGTH, PrayerType.RP_ANCIENT_SIGHT, PrayerType.RP_ANCIENT_WILL, PrayerType.RP_PROTECT_ITEM, PrayerType.RP_RUINOUS_GRACE, PrayerType.RP_DAMPEN_MAGIC, PrayerType.RP_DAMPEN_RANGE, PrayerType.RP_DAMPEN_MELEE, PrayerType.RP_TRINITAS, PrayerType.RP_BERSERKER, PrayerType.RP_PURGE, PrayerType.RP_METABOLISE, PrayerType.RP_REBUKE, PrayerType.RP_VINDICATION, PrayerType.RP_DECIMATE, PrayerType.RP_ANNIHILATE, PrayerType.RP_VAPORISE, PrayerType.RP_FUMUS_VOW, PrayerType.RP_UMBRAS_VOW, PrayerType.RP_CRUORS_VOW, PrayerType.RP_GLACIES_VOW, PrayerType.RP_WRATH, PrayerType.RP_INTENSIFY]; }

  name;
  prayer;
  description;
  spriteID = 0;
  overhead;
  drainEffect = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getPrayer() {
    return this.prayer;
  }

  setPrayer(v) {
    this.prayer = v;
  }

  getDescription() {
    return this.description;
  }

  setDescription(v) {
    this.description = v;
  }

  getSpriteID() {
    return this.spriteID;
  }

  setSpriteID(v) {
    this.spriteID = v;
  }

  isOverhead() {
    return this.overhead;
  }

  setOverhead(v) {
    this.overhead = v;
  }

  getDrainEffect() {
    return this.drainEffect;
  }

  setDrainEffect(v) {
    this.drainEffect = v;
  }

  constructor(a0, a1, a2, a3, a4, a5) {
    this.name = a0;
    this.prayer = a1;
    this.description = a2;
    this.spriteID = a3;
    this.overhead = a4;
    this.drainEffect = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PrayerType.__clinitDone) return;
    PrayerType.__clinitDone = true;
  }

  isEnabled(client) {
    return true;
  }

  isActive(client) {
    return (client.isPrayerActive(this.prayer) && this.isEnabled(client));
  }

}

