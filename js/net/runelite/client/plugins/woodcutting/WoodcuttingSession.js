import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class WoodcuttingSession {
  start = Instant.now();
  lastChopping;
  logsCut = 0;
  logsPerHr = 0;
  bark = 0;
  barkPerHr = 0;
  active = true;

  static __fieldAnns = {
    lastChopping: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Instant },
    logsCut: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    logsPerHr: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    bark: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    barkPerHr: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    active: { type: "boolean", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (WoodcuttingSession.__clinitDone) return;
    WoodcuttingSession.__clinitDone = true;
  }

  setLastChopping() {
    (this.lastChopping = Instant.now());
    setActive(true);
  }

  incrementLogsCut() {
    (this.logsCut++);
    let elapsed = Duration.between(this.start, Instant.now());
    let elapsedMs = elapsed.toMillis();
    if (((this.logsCut >= 3) && (elapsedMs > 0)))
    {
      (this.logsPerHr = ((((this.logsCut * Duration.ofHours(1).toMillis()) / elapsedMs)) | 0));
    }
  }

  incrementBark(num) {
    (this.bark += num);
    let elapsed = Duration.between(this.start, Instant.now());
    let elapsedMs = elapsed.toMillis();
    if ((elapsedMs > 0))
    {
      (this.barkPerHr = ((((this.bark * Duration.ofHours(1).toMillis()) / elapsedMs)) | 0));
    }
  }

}

