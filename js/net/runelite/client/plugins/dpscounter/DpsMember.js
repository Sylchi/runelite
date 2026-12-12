import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class DpsMember {
  name;
  start;
  end;
  damage = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getStart() {
    return this.start;
  }

  setStart(v) {
    this.start = v;
  }

  getEnd() {
    return this.end;
  }

  setEnd(v) {
    this.end = v;
  }

  getDamage() {
    return this.damage;
  }

  setDamage(v) {
    this.damage = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (DpsMember.__clinitDone) return;
    DpsMember.__clinitDone = true;
  }

  addDamage(amount) {
    if ((this.start == null))
    {
      (this.start = Instant.now());
    }
    (this.damage += amount);
  }

  getDps() {
    if ((this.start == null))
    {
      return 0;
    }
    let now = ((this.end == null) ? Instant.now() : this.end);
    let diff = (Math.trunc((((now.toEpochMilli() - this.start.toEpochMilli())) | 0) / 1000));
    if ((diff == 0))
    {
      return 0;
    }
    return (this.damage / diff);
  }

  pause() {
    (this.end = Instant.now());
  }

  isPaused() {
    return ((this.start == null) || (this.end != null));
  }

  unpause() {
    if ((this.end == null))
    {
      return;
    }
    (this.start = this.start.plus(Duration.between(this.end, Instant.now())));
    (this.end = null);
  }

  reset() {
    (this.damage = 0);
    (this.start = (this.end = Instant.now()));
  }

  elapsed() {
    return Duration.between(this.start, ((this.end == null) ? Instant.now() : this.end));
  }

}

