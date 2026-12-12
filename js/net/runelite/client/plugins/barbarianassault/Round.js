import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { GAME_TICKS } from '../../util/RSTimeUnit.js';
import { Role } from './Role.js';

export class Round {
  roundStartTime;
  roundRole;
  runnersKilled;
  rangersKilled;
  healersKilled;
  fightersKilled;

  static __fieldAnns = {
    roundRole: { type: "Role", anns: ["Getter"], ctor: () => Role },
    runnersKilled: { type: "boolean", anns: ["Getter","Setter"] },
    rangersKilled: { type: "boolean", anns: ["Getter","Setter"] },
    healersKilled: { type: "boolean", anns: ["Getter","Setter"] },
    fightersKilled: { type: "boolean", anns: ["Getter","Setter"] },
  };

  static __ctorParams = {
    1: [{ type: "Role", ctor: () => Role }],
  };

  constructor(role) {
    (this.roundRole = role);
    (this.roundStartTime = Instant.now().plus(Duration.of_(2, GAME_TICKS)));
  }

  static __clinitDone = false;
  static __clinit() {
    if (Round.__clinitDone) return;
    Round.__clinitDone = true;
  }

  getTimeToChange() {
    return (30 + (((Duration.between(Instant.now(), this.roundStartTime).getSeconds()) | 0) % 30));
  }

}

