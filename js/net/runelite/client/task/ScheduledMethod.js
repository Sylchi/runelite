import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instant } from '../../../../../tools/runtime/java/time/Instant.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class ScheduledMethod {
  schedule;
  method;
  object;
  lambda;
  last = Instant.now();

  getSchedule() {
    return this.schedule;
  }

  setSchedule(v) {
    this.schedule = v;
  }

  getMethod() {
    return this.method;
  }

  setMethod(v) {
    this.method = v;
  }

  getObject() {
    return this.object;
  }

  setObject(v) {
    this.object = v;
  }

  getLambda() {
    return this.lambda;
  }

  setLambda(v) {
    this.lambda = v;
  }

  getLast() {
    return this.last;
  }

  setLast(v) {
    this.last = v;
  }

  static __fieldAnns = {
    last: { type: "Instant", anns: ["Setter"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ScheduledMethod.__clinitDone) return;
    ScheduledMethod.__clinitDone = true;
  }

}

