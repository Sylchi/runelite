import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class IncenseBurner {
  start;
  lit;
  countdownTimer;
  randomTimer;
  end;

  getStart() {
    return this.start;
  }

  setStart(v) {
    this.start = v;
  }

  isLit() {
    return this.lit;
  }

  setLit(v) {
    this.lit = v;
  }

  getCountdownTimer() {
    return this.countdownTimer;
  }

  setCountdownTimer(v) {
    this.countdownTimer = v;
  }

  getRandomTimer() {
    return this.randomTimer;
  }

  setRandomTimer(v) {
    this.randomTimer = v;
  }

  getEnd() {
    return this.end;
  }

  setEnd(v) {
    this.end = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (IncenseBurner.__clinitDone) return;
    IncenseBurner.__clinitDone = true;
  }

  reset() {
    (this.countdownTimer = 0);
    (this.randomTimer = 0);
  }

}

