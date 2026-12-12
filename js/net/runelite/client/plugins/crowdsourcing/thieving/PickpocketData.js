import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class PickpocketData {
  level = 0;
  target = 0;
  message;
  location;
  silence;
  thievingCape;
  ardougneDiary = 0;

  getLevel() {
    return this.level;
  }

  setLevel(v) {
    this.level = v;
  }

  getTarget() {
    return this.target;
  }

  setTarget(v) {
    this.target = v;
  }

  getMessage() {
    return this.message;
  }

  setMessage(v) {
    this.message = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  isSilence() {
    return this.silence;
  }

  setSilence(v) {
    this.silence = v;
  }

  isThievingCape() {
    return this.thievingCape;
  }

  setThievingCape(v) {
    this.thievingCape = v;
  }

  getArdougneDiary() {
    return this.ardougneDiary;
  }

  setArdougneDiary(v) {
    this.ardougneDiary = v;
  }

  constructor(a0, a1, a2, a3, a4, a5, a6) {
    this.level = a0;
    this.target = a1;
    this.message = a2;
    this.location = a3;
    this.silence = a4;
    this.thievingCape = a5;
    this.ardougneDiary = a6;
  }

  static __clinitDone = false;
  static __clinit() {
    if (PickpocketData.__clinitDone) return;
    PickpocketData.__clinitDone = true;
  }

}

