import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PartyMemberMessage } from './PartyMemberMessage.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../tools/runtime/java/lang/Long.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PartyData extends PartyMemberMessage {
  characterName;
  runEnergy;
  specEnergy;
  vengeanceActive;
  inv = 0;
  worn = 0;
  prayers;
  statBase = 0;
  statBoost = 0;
  runePouch = 0;
  quiver = 0;
  coord;

  getCharacterName() {
    return this.characterName;
  }

  setCharacterName(v) {
    this.characterName = v;
  }

  getRunEnergy() {
    return this.runEnergy;
  }

  setRunEnergy(v) {
    this.runEnergy = v;
  }

  getSpecEnergy() {
    return this.specEnergy;
  }

  setSpecEnergy(v) {
    this.specEnergy = v;
  }

  isVengeanceActive() {
    return this.vengeanceActive;
  }

  setVengeanceActive(v) {
    this.vengeanceActive = v;
  }

  getInv() {
    return this.inv;
  }

  setInv(v) {
    this.inv = v;
  }

  getWorn() {
    return this.worn;
  }

  setWorn(v) {
    this.worn = v;
  }

  getPrayers() {
    return this.prayers;
  }

  setPrayers(v) {
    this.prayers = v;
  }

  getStatBase() {
    return this.statBase;
  }

  setStatBase(v) {
    this.statBase = v;
  }

  getStatBoost() {
    return this.statBoost;
  }

  setStatBoost(v) {
    this.statBoost = v;
  }

  getRunePouch() {
    return this.runePouch;
  }

  setRunePouch(v) {
    this.runePouch = v;
  }

  getQuiver() {
    return this.quiver;
  }

  setQuiver(v) {
    this.quiver = v;
  }

  getCoord() {
    return this.coord;
  }

  setCoord(v) {
    this.coord = v;
  }

  static __fieldAnns = {
    characterName: { type: "String", anns: ["SerializedName(n)"], ctor: () => String },
    runEnergy: { type: "Integer", anns: ["SerializedName(e)"], ctor: () => Integer },
    specEnergy: { type: "Integer", anns: ["SerializedName(sp)"], ctor: () => Integer },
    vengeanceActive: { type: "Boolean", anns: ["SerializedName(v)"], ctor: () => Boolean },
    inv: { type: "int", anns: ["SerializedName(i)"] },
    worn: { type: "int", anns: ["SerializedName(w)"] },
    prayers: { type: "Long", anns: ["SerializedName(p)"], ctor: () => Long },
    statBase: { type: "int", anns: ["SerializedName(b)"] },
    statBoost: { type: "int", anns: ["SerializedName(s)"] },
    runePouch: { type: "int", anns: ["SerializedName(r)"] },
    quiver: { type: "int", anns: ["SerializedName(q)"] },
    coord: { type: "Integer", anns: ["SerializedName(c)"], ctor: () => Integer },
  };

  constructor(a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) {
    super(...arguments);
    this.characterName = a0;
    this.runEnergy = a1;
    this.specEnergy = a2;
    this.vengeanceActive = a3;
    this.inv = a4;
    this.worn = a5;
    this.prayers = a6;
    this.statBase = a7;
    this.statBoost = a8;
    this.runePouch = a9;
    this.quiver = a10;
    this.coord = a11;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PartyData.__clinitDone) return;
    PartyData.__clinitDone = true;
  }

}

