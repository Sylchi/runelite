import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { GameTimerImageType } from './GameTimerImageType.js';

export class GameTimer {
  static STAMINA = Object.assign(new GameTimer(), { __enumName: "STAMINA" });
  static ANTIFIRE = Object.assign(new GameTimer(), { __enumName: "ANTIFIRE" });
  static OVERLOAD = Object.assign(new GameTimer(), { __enumName: "OVERLOAD" });
  static CANNON = Object.assign(new GameTimer(), { __enumName: "CANNON" });
  static CANNON_REPAIR = Object.assign(new GameTimer(), { __enumName: "CANNON_REPAIR" });
  static MAGICIMBUE = Object.assign(new GameTimer(), { __enumName: "MAGICIMBUE" });
  static SUPERANTIFIRE = Object.assign(new GameTimer(), { __enumName: "SUPERANTIFIRE" });
  static BIND = Object.assign(new GameTimer(), { __enumName: "BIND" });
  static SNARE = Object.assign(new GameTimer(), { __enumName: "SNARE" });
  static ENTANGLE = Object.assign(new GameTimer(), { __enumName: "ENTANGLE" });
  static ICERUSH = Object.assign(new GameTimer(), { __enumName: "ICERUSH" });
  static ICEBURST = Object.assign(new GameTimer(), { __enumName: "ICEBURST" });
  static ICEBLITZ = Object.assign(new GameTimer(), { __enumName: "ICEBLITZ" });
  static ICEBARRAGE = Object.assign(new GameTimer(), { __enumName: "ICEBARRAGE" });
  static IMBUEDHEART = Object.assign(new GameTimer(), { __enumName: "IMBUEDHEART" });
  static VENGEANCE = Object.assign(new GameTimer(), { __enumName: "VENGEANCE" });
  static HEAL_GROUP = Object.assign(new GameTimer(), { __enumName: "HEAL_GROUP" });
  static OVERLOAD_RAID = Object.assign(new GameTimer(), { __enumName: "OVERLOAD_RAID" });
  static PRAYER_ENHANCE = Object.assign(new GameTimer(), { __enumName: "PRAYER_ENHANCE" });
  static GOD_WARS_ALTAR = Object.assign(new GameTimer(), { __enumName: "GOD_WARS_ALTAR" });
  static SCURRIUS_FOOD_PILE = Object.assign(new GameTimer(), { __enumName: "SCURRIUS_FOOD_PILE" });
  static CHARGE = Object.assign(new GameTimer(), { __enumName: "CHARGE" });
  static STAFF_OF_THE_DEAD = Object.assign(new GameTimer(), { __enumName: "STAFF_OF_THE_DEAD" });
  static ABYSSAL_SIRE_STUN = Object.assign(new GameTimer(), { __enumName: "ABYSSAL_SIRE_STUN" });
  static HOME_TELEPORT = Object.assign(new GameTimer(), { __enumName: "HOME_TELEPORT" });
  static MINIGAME_TELEPORT = Object.assign(new GameTimer(), { __enumName: "MINIGAME_TELEPORT" });
  static DRAGON_FIRE_SHIELD = Object.assign(new GameTimer(), { __enumName: "DRAGON_FIRE_SHIELD" });
  static DIVINE_SUPER_ATTACK = Object.assign(new GameTimer(), { __enumName: "DIVINE_SUPER_ATTACK" });
  static DIVINE_SUPER_STRENGTH = Object.assign(new GameTimer(), { __enumName: "DIVINE_SUPER_STRENGTH" });
  static DIVINE_SUPER_DEFENCE = Object.assign(new GameTimer(), { __enumName: "DIVINE_SUPER_DEFENCE" });
  static DIVINE_SUPER_COMBAT = Object.assign(new GameTimer(), { __enumName: "DIVINE_SUPER_COMBAT" });
  static DIVINE_RANGING = Object.assign(new GameTimer(), { __enumName: "DIVINE_RANGING" });
  static DIVINE_MAGIC = Object.assign(new GameTimer(), { __enumName: "DIVINE_MAGIC" });
  static DIVINE_BASTION = Object.assign(new GameTimer(), { __enumName: "DIVINE_BASTION" });
  static DIVINE_BATTLEMAGE = Object.assign(new GameTimer(), { __enumName: "DIVINE_BATTLEMAGE" });
  static MOONLIGHT_POTION = Object.assign(new GameTimer(), { __enumName: "MOONLIGHT_POTION" });
  static ANTIPOISON = Object.assign(new GameTimer(), { __enumName: "ANTIPOISON" });
  static ANTIVENOM = Object.assign(new GameTimer(), { __enumName: "ANTIVENOM" });
  static TELEBLOCK = Object.assign(new GameTimer(), { __enumName: "TELEBLOCK" });
  static SHADOW_VEIL = Object.assign(new GameTimer(), { __enumName: "SHADOW_VEIL" });
  static RESURRECT_THRALL = Object.assign(new GameTimer(), { __enumName: "RESURRECT_THRALL" });
  static WARD_OF_ARCEUUS = Object.assign(new GameTimer(), { __enumName: "WARD_OF_ARCEUUS" });
  static DEATH_CHARGE = Object.assign(new GameTimer(), { __enumName: "DEATH_CHARGE" });
  static MARK_OF_DARKNESS = Object.assign(new GameTimer(), { __enumName: "MARK_OF_DARKNESS" });
  static SHADOW_VEIL_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "SHADOW_VEIL_COOLDOWN" });
  static RESURRECT_THRALL_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "RESURRECT_THRALL_COOLDOWN" });
  static WARD_OF_ARCEUUS_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "WARD_OF_ARCEUUS_COOLDOWN" });
  static DEATH_CHARGE_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "DEATH_CHARGE_COOLDOWN" });
  static CORRUPTION_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "CORRUPTION_COOLDOWN" });
  static MARK_OF_DARKNESS_COOLDOWN = Object.assign(new GameTimer(), { __enumName: "MARK_OF_DARKNESS_COOLDOWN" });
  static PICKPOCKET_STUN = Object.assign(new GameTimer(), { __enumName: "PICKPOCKET_STUN" });
  static FARMERS_AFFINITY = Object.assign(new GameTimer(), { __enumName: "FARMERS_AFFINITY" });
  static SMELLING_SALTS = Object.assign(new GameTimer(), { __enumName: "SMELLING_SALTS" });
  static MENAPHITE_REMEDY = Object.assign(new GameTimer(), { __enumName: "MENAPHITE_REMEDY" });
  static LIQUID_ADRENALINE = Object.assign(new GameTimer(), { __enumName: "LIQUID_ADRENALINE" });
  static SILK_DRESSING = Object.assign(new GameTimer(), { __enumName: "SILK_DRESSING" });
  static BLESSED_CRYSTAL_SCARAB = Object.assign(new GameTimer(), { __enumName: "BLESSED_CRYSTAL_SCARAB" });
  static SPELLBOOK_SWAP = Object.assign(new GameTimer(), { __enumName: "SPELLBOOK_SWAP" });
  static SMOULDERING_HEART = Object.assign(new GameTimer(), { __enumName: "SMOULDERING_HEART" });
  static SMOULDERING_GLAND = Object.assign(new GameTimer(), { __enumName: "SMOULDERING_GLAND" });
  static GOADING = Object.assign(new GameTimer(), { __enumName: "GOADING" });
  static PRAYER_REGENERATION = Object.assign(new GameTimer(), { __enumName: "PRAYER_REGENERATION" });
  static SURGE_POTION = Object.assign(new GameTimer(), { __enumName: "SURGE_POTION" });
  static BLIGHTED_OVERLOAD = Object.assign(new GameTimer(), { __enumName: "BLIGHTED_OVERLOAD" });
  name() { return this.__enumName; }
  static values() { return [GameTimer.STAMINA, GameTimer.ANTIFIRE, GameTimer.OVERLOAD, GameTimer.CANNON, GameTimer.CANNON_REPAIR, GameTimer.MAGICIMBUE, GameTimer.SUPERANTIFIRE, GameTimer.BIND, GameTimer.SNARE, GameTimer.ENTANGLE, GameTimer.ICERUSH, GameTimer.ICEBURST, GameTimer.ICEBLITZ, GameTimer.ICEBARRAGE, GameTimer.IMBUEDHEART, GameTimer.VENGEANCE, GameTimer.HEAL_GROUP, GameTimer.OVERLOAD_RAID, GameTimer.PRAYER_ENHANCE, GameTimer.GOD_WARS_ALTAR, GameTimer.SCURRIUS_FOOD_PILE, GameTimer.CHARGE, GameTimer.STAFF_OF_THE_DEAD, GameTimer.ABYSSAL_SIRE_STUN, GameTimer.HOME_TELEPORT, GameTimer.MINIGAME_TELEPORT, GameTimer.DRAGON_FIRE_SHIELD, GameTimer.DIVINE_SUPER_ATTACK, GameTimer.DIVINE_SUPER_STRENGTH, GameTimer.DIVINE_SUPER_DEFENCE, GameTimer.DIVINE_SUPER_COMBAT, GameTimer.DIVINE_RANGING, GameTimer.DIVINE_MAGIC, GameTimer.DIVINE_BASTION, GameTimer.DIVINE_BATTLEMAGE, GameTimer.MOONLIGHT_POTION, GameTimer.ANTIPOISON, GameTimer.ANTIVENOM, GameTimer.TELEBLOCK, GameTimer.SHADOW_VEIL, GameTimer.RESURRECT_THRALL, GameTimer.WARD_OF_ARCEUUS, GameTimer.DEATH_CHARGE, GameTimer.MARK_OF_DARKNESS, GameTimer.SHADOW_VEIL_COOLDOWN, GameTimer.RESURRECT_THRALL_COOLDOWN, GameTimer.WARD_OF_ARCEUUS_COOLDOWN, GameTimer.DEATH_CHARGE_COOLDOWN, GameTimer.CORRUPTION_COOLDOWN, GameTimer.MARK_OF_DARKNESS_COOLDOWN, GameTimer.PICKPOCKET_STUN, GameTimer.FARMERS_AFFINITY, GameTimer.SMELLING_SALTS, GameTimer.MENAPHITE_REMEDY, GameTimer.LIQUID_ADRENALINE, GameTimer.SILK_DRESSING, GameTimer.BLESSED_CRYSTAL_SCARAB, GameTimer.SPELLBOOK_SWAP, GameTimer.SMOULDERING_HEART, GameTimer.SMOULDERING_GLAND, GameTimer.GOADING, GameTimer.PRAYER_REGENERATION, GameTimer.SURGE_POTION, GameTimer.BLIGHTED_OVERLOAD]; }

  duration;
  graphicId;
  description;
  removedOnDeath;
  imageId = 0;
  imageType;

  getDuration() {
    return this.duration;
  }

  setDuration(v) {
    this.duration = v;
  }

  getGraphicId() {
    return this.graphicId;
  }

  setGraphicId(v) {
    this.graphicId = v;
  }

  getDescription() {
    return this.description;
  }

  setDescription(v) {
    this.description = v;
  }

  isRemovedOnDeath() {
    return this.removedOnDeath;
  }

  setRemovedOnDeath(v) {
    this.removedOnDeath = v;
  }

  getImageId() {
    return this.imageId;
  }

  setImageId(v) {
    this.imageId = v;
  }

  getImageType() {
    return this.imageType;
  }

  setImageType(v) {
    this.imageType = v;
  }

  static __fieldAnns = {
    duration: { type: "Duration", anns: ["Nullable"], ctor: () => Duration },
    graphicId: { type: "Integer", anns: ["Nullable"], ctor: () => Integer },
  };

  static __ctorParams = {
    7: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "Integer", ctor: () => Integer }, { type: "long" }, { type: "TemporalUnit" }, { type: "boolean" }],
    6: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "long" }, { type: "TemporalUnit" }, { type: "boolean" }],
    5: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "long" }, { type: "TemporalUnit" }],
    4: [{ type: "int" }, { type: "GameTimerImageType", ctor: () => GameTimerImageType }, { type: "String", ctor: () => String }, { type: "boolean" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && __args[3] instanceof Integer && typeof __args[4] === 'number' && typeof __args[6] === 'boolean') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && typeof __args[3] === 'number' && typeof __args[5] === 'boolean') {
      __done = true;
      this.__ctor1(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && typeof __args[3] === 'number') {
      __done = true;
      this.__ctor2(...__args);
    }
    if (!__done && typeof __args[0] === 'number' && __args[1] instanceof GameTimerImageType && typeof __args[2] === 'string' && typeof __args[3] === 'boolean') {
      __done = true;
      this.__ctor3(...__args);
    }
  }

  __ctor0(imageId, idType, description, graphicId, time, unit, removedOnDeath) {
    (this.description = description);
    (this.graphicId = graphicId);
    (this.duration = Duration.of_(time, unit));
    (this.imageId = imageId);
    (this.imageType = idType);
    (this.removedOnDeath = removedOnDeath);
  }

  __ctor1(imageId, idType, description, time, unit, removeOnDeath) {
    this.__ctor0(imageId, idType, description, null, time, unit, removeOnDeath);
  }

  __ctor2(imageId, idType, description, time, unit) {
    this.__ctor0(imageId, idType, description, null, time, unit, false);
  }

  __ctor3(imageId, idType, description, removedOnDeath) {
    (this.duration = null);
    (this.graphicId = null);
    (this.description = description);
    (this.removedOnDeath = removedOnDeath);
    (this.imageId = imageId);
    (this.imageType = idType);
  }

  static __clinitDone = false;
  static __clinit() {
    if (GameTimer.__clinitDone) return;
    GameTimer.__clinitDone = true;
  }

}

export const STAMINA = GameTimer.STAMINA;
export const ANTIFIRE = GameTimer.ANTIFIRE;
export const OVERLOAD = GameTimer.OVERLOAD;
export const CANNON = GameTimer.CANNON;
export const CANNON_REPAIR = GameTimer.CANNON_REPAIR;
export const MAGICIMBUE = GameTimer.MAGICIMBUE;
export const SUPERANTIFIRE = GameTimer.SUPERANTIFIRE;
export const BIND = GameTimer.BIND;
export const SNARE = GameTimer.SNARE;
export const ENTANGLE = GameTimer.ENTANGLE;
export const ICERUSH = GameTimer.ICERUSH;
export const ICEBURST = GameTimer.ICEBURST;
export const ICEBLITZ = GameTimer.ICEBLITZ;
export const ICEBARRAGE = GameTimer.ICEBARRAGE;
export const IMBUEDHEART = GameTimer.IMBUEDHEART;
export const VENGEANCE = GameTimer.VENGEANCE;
export const HEAL_GROUP = GameTimer.HEAL_GROUP;
export const OVERLOAD_RAID = GameTimer.OVERLOAD_RAID;
export const PRAYER_ENHANCE = GameTimer.PRAYER_ENHANCE;
export const GOD_WARS_ALTAR = GameTimer.GOD_WARS_ALTAR;
export const SCURRIUS_FOOD_PILE = GameTimer.SCURRIUS_FOOD_PILE;
export const CHARGE = GameTimer.CHARGE;
export const STAFF_OF_THE_DEAD = GameTimer.STAFF_OF_THE_DEAD;
export const ABYSSAL_SIRE_STUN = GameTimer.ABYSSAL_SIRE_STUN;
export const HOME_TELEPORT = GameTimer.HOME_TELEPORT;
export const MINIGAME_TELEPORT = GameTimer.MINIGAME_TELEPORT;
export const DRAGON_FIRE_SHIELD = GameTimer.DRAGON_FIRE_SHIELD;
export const DIVINE_SUPER_ATTACK = GameTimer.DIVINE_SUPER_ATTACK;
export const DIVINE_SUPER_STRENGTH = GameTimer.DIVINE_SUPER_STRENGTH;
export const DIVINE_SUPER_DEFENCE = GameTimer.DIVINE_SUPER_DEFENCE;
export const DIVINE_SUPER_COMBAT = GameTimer.DIVINE_SUPER_COMBAT;
export const DIVINE_RANGING = GameTimer.DIVINE_RANGING;
export const DIVINE_MAGIC = GameTimer.DIVINE_MAGIC;
export const DIVINE_BASTION = GameTimer.DIVINE_BASTION;
export const DIVINE_BATTLEMAGE = GameTimer.DIVINE_BATTLEMAGE;
export const MOONLIGHT_POTION = GameTimer.MOONLIGHT_POTION;
export const ANTIPOISON = GameTimer.ANTIPOISON;
export const ANTIVENOM = GameTimer.ANTIVENOM;
export const TELEBLOCK = GameTimer.TELEBLOCK;
export const SHADOW_VEIL = GameTimer.SHADOW_VEIL;
export const RESURRECT_THRALL = GameTimer.RESURRECT_THRALL;
export const WARD_OF_ARCEUUS = GameTimer.WARD_OF_ARCEUUS;
export const DEATH_CHARGE = GameTimer.DEATH_CHARGE;
export const MARK_OF_DARKNESS = GameTimer.MARK_OF_DARKNESS;
export const SHADOW_VEIL_COOLDOWN = GameTimer.SHADOW_VEIL_COOLDOWN;
export const RESURRECT_THRALL_COOLDOWN = GameTimer.RESURRECT_THRALL_COOLDOWN;
export const WARD_OF_ARCEUUS_COOLDOWN = GameTimer.WARD_OF_ARCEUUS_COOLDOWN;
export const DEATH_CHARGE_COOLDOWN = GameTimer.DEATH_CHARGE_COOLDOWN;
export const CORRUPTION_COOLDOWN = GameTimer.CORRUPTION_COOLDOWN;
export const MARK_OF_DARKNESS_COOLDOWN = GameTimer.MARK_OF_DARKNESS_COOLDOWN;
export const PICKPOCKET_STUN = GameTimer.PICKPOCKET_STUN;
export const FARMERS_AFFINITY = GameTimer.FARMERS_AFFINITY;
export const SMELLING_SALTS = GameTimer.SMELLING_SALTS;
export const MENAPHITE_REMEDY = GameTimer.MENAPHITE_REMEDY;
export const LIQUID_ADRENALINE = GameTimer.LIQUID_ADRENALINE;
export const SILK_DRESSING = GameTimer.SILK_DRESSING;
export const BLESSED_CRYSTAL_SCARAB = GameTimer.BLESSED_CRYSTAL_SCARAB;
export const SPELLBOOK_SWAP = GameTimer.SPELLBOOK_SWAP;
export const SMOULDERING_HEART = GameTimer.SMOULDERING_HEART;
export const SMOULDERING_GLAND = GameTimer.SMOULDERING_GLAND;
export const GOADING = GameTimer.GOADING;
export const PRAYER_REGENERATION = GameTimer.PRAYER_REGENERATION;
export const SURGE_POTION = GameTimer.SURGE_POTION;
export const BLIGHTED_OVERLOAD = GameTimer.BLIGHTED_OVERLOAD;

