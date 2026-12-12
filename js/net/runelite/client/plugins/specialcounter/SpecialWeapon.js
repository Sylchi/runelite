import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableSet } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableSet.js';
import { NPC } from '../../../api/NPC.js';
import { NpcID } from '../../../api/gameval/NpcID.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class SpecialWeapon {
  static DRAGON_WARHAMMER = Object.assign(new SpecialWeapon(), { __enumName: "DRAGON_WARHAMMER" });
  static ARCLIGHT = Object.assign(new SpecialWeapon(), { __enumName: "ARCLIGHT" });
  static DARKLIGHT = Object.assign(new SpecialWeapon(), { __enumName: "DARKLIGHT" });
  static BANDOS_GODSWORD = Object.assign(new SpecialWeapon(), { __enumName: "BANDOS_GODSWORD" });
  static BARRELCHEST_ANCHOR = Object.assign(new SpecialWeapon(), { __enumName: "BARRELCHEST_ANCHOR" });
  static BONE_DAGGER = Object.assign(new SpecialWeapon(), { __enumName: "BONE_DAGGER" });
  static DORGESHUUN_CROSSBOW = Object.assign(new SpecialWeapon(), { __enumName: "DORGESHUUN_CROSSBOW" });
  static BULWARK = Object.assign(new SpecialWeapon(), { __enumName: "BULWARK" });
  static ACCURSED_SCEPTRE = Object.assign(new SpecialWeapon(), { __enumName: "ACCURSED_SCEPTRE" });
  static TONALZTICS_OF_RALOS = Object.assign(new SpecialWeapon(), { __enumName: "TONALZTICS_OF_RALOS" });
  static ELDER_MAUL = Object.assign(new SpecialWeapon(), { __enumName: "ELDER_MAUL" });
  static SEERCULL = Object.assign(new SpecialWeapon(), { __enumName: "SEERCULL" });
  static EMBERLIGHT = Object.assign(new SpecialWeapon(), { __enumName: "EMBERLIGHT" });
  static EYE_OF_AYAK = Object.assign(new SpecialWeapon(), { __enumName: "EYE_OF_AYAK" });
  name() { return this.__enumName; }
  static values() { return [SpecialWeapon.DRAGON_WARHAMMER, SpecialWeapon.ARCLIGHT, SpecialWeapon.DARKLIGHT, SpecialWeapon.BANDOS_GODSWORD, SpecialWeapon.BARRELCHEST_ANCHOR, SpecialWeapon.BONE_DAGGER, SpecialWeapon.DORGESHUUN_CROSSBOW, SpecialWeapon.BULWARK, SpecialWeapon.ACCURSED_SCEPTRE, SpecialWeapon.TONALZTICS_OF_RALOS, SpecialWeapon.ELDER_MAUL, SpecialWeapon.SEERCULL, SpecialWeapon.EMBERLIGHT, SpecialWeapon.EYE_OF_AYAK]; }

  static TEKTON_VARIANTS = ImmutableSet.of_(NpcID.RAIDS_TEKTON_WAITING, NpcID.RAIDS_TEKTON_WALKING_STANDARD, NpcID.RAIDS_TEKTON_FIGHTING_STANDARD, NpcID.RAIDS_TEKTON_HAMMERING, NpcID.RAIDS_TEKTON_WALKING_ENRAGED, NpcID.RAIDS_TEKTON_FIGHTING_ENRAGED);
  name;
  itemID = 0;
  damage;
  clientCycleHitDelay;
  threshold;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getItemID() {
    return this.itemID;
  }

  setItemID(v) {
    this.itemID = v;
  }

  isDamage() {
    return this.damage;
  }

  setDamage(v) {
    this.damage = v;
  }

  getClientCycleHitDelay() {
    return this.clientCycleHitDelay;
  }

  setClientCycleHitDelay(v) {
    this.clientCycleHitDelay = v;
  }

  getThreshold() {
    return this.threshold;
  }

  setThreshold(v) {
    this.threshold = v;
  }

  static __ctorParams = {
    4: [{ type: "String", ctor: () => String }, { type: "int" }, { type: "boolean" }, { type: "Function" }],
  };

  __chain5(a0, a1, a2, a3, a4) {
    this.name = a0;
    if (typeof a0 === 'function') a0.test = a0;
    this.itemID = a1;
    if (typeof a1 === 'function') a1.test = a1;
    this.damage = a2;
    if (typeof a2 === 'function') a2.test = a2;
    this.clientCycleHitDelay = a3;
    if (typeof a3 === 'function') a3.test = a3;
    this.threshold = a4;
    if (typeof a4 === 'function') a4.test = a4;
  }

  constructor(name, itemID, damage, threshold) {
    this.__chain5(name, itemID, damage, (distance) => 0, threshold);
  }

  static __clinitDone = false;
  static __clinit() {
    if (SpecialWeapon.__clinitDone) return;
    SpecialWeapon.__clinitDone = true;
  }

  getHitDelay(distance) {
    let serverCyclesDelay = (Math.trunc(getClientCycleHitDelay().apply(distance) / 30));
    return (serverCyclesDelay + 1);
  }

  computeDrainPercent(hit, target) {
    return 0;
  }

  computeHit(hit, target) {
    return hit;
  }

}

export const TONALZTICS_OF_RALOS = SpecialWeapon.TONALZTICS_OF_RALOS;
export const DRAGON_WARHAMMER = SpecialWeapon.DRAGON_WARHAMMER;
export const ARCLIGHT = SpecialWeapon.ARCLIGHT;
export const DARKLIGHT = SpecialWeapon.DARKLIGHT;
export const BANDOS_GODSWORD = SpecialWeapon.BANDOS_GODSWORD;
export const BARRELCHEST_ANCHOR = SpecialWeapon.BARRELCHEST_ANCHOR;
export const BONE_DAGGER = SpecialWeapon.BONE_DAGGER;
export const DORGESHUUN_CROSSBOW = SpecialWeapon.DORGESHUUN_CROSSBOW;
export const BULWARK = SpecialWeapon.BULWARK;
export const ACCURSED_SCEPTRE = SpecialWeapon.ACCURSED_SCEPTRE;
export const ELDER_MAUL = SpecialWeapon.ELDER_MAUL;
export const SEERCULL = SpecialWeapon.SEERCULL;
export const EMBERLIGHT = SpecialWeapon.EMBERLIGHT;
export const EYE_OF_AYAK = SpecialWeapon.EYE_OF_AYAK;
export const TEKTON_VARIANTS = SpecialWeapon.TEKTON_VARIANTS;

