import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';

export class SmeltingSession {
  barsSmelted = 0;
  cannonBallsSmelted = 0;
  lastItemSmelted;

  static __fieldAnns = {
    barsSmelted: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    cannonBallsSmelted: { type: "int", anns: ["Getter(AccessLevel.PACKAGE)"] },
    lastItemSmelted: { type: "Instant", anns: ["Getter(AccessLevel.PACKAGE)"], ctor: () => Instant },
  };

  static __clinitDone = false;
  static __clinit() {
    if (SmeltingSession.__clinitDone) return;
    SmeltingSession.__clinitDone = true;
  }

  increaseBarsSmelted() {
    (this.barsSmelted++);
    (this.lastItemSmelted = Instant.now());
  }

  increaseCannonBallsSmelted(amount) {
    (this.cannonBallsSmelted += amount);
    (this.lastItemSmelted = Instant.now());
  }

}

