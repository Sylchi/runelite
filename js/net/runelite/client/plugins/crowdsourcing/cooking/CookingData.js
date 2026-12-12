import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class CookingData {
  message;
  hasCookingGauntlets;
  inHosidiusKitchen;
  kourendElite;
  lastGameObjectClicked = 0;
  level = 0;

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  isHasCookingGauntlets() {
    return this.hasCookingGauntlets;
  }

  setHasCookingGauntlets(v) {
    this.hasCookingGauntlets = v;
  }

  isInHosidiusKitchen() {
    return this.inHosidiusKitchen;
  }

  setInHosidiusKitchen(v) {
    this.inHosidiusKitchen = v;
  }

  isKourendElite() {
    return this.kourendElite;
  }

  setKourendElite(v) {
    this.kourendElite = v;
  }

  getLastGameObjectClicked() {
    return this.lastGameObjectClicked;
  }

  setLastGameObjectClicked(v) {
    this.lastGameObjectClicked = v;
  }

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  constructor(a0, a1, a2, a3, a4, a5) {
    this.message = a0;
    this.hasCookingGauntlets = a1;
    this.inHosidiusKitchen = a2;
    this.kourendElite = a3;
    this.lastGameObjectClicked = a4;
    this.level = a5;
  }

  static __clinitDone = false;
  static __clinit() {
    if (CookingData.__clinitDone) return;
    CookingData.__clinitDone = true;
  }

}

