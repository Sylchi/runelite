import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Duration } from '../../../../../../tools/runtime/java/time/Duration.js';
import { Instant } from '../../../../../../tools/runtime/java/time/Instant.js';
import { GameObject } from '../../../api/GameObject.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';

export class HunterTrap {
  static __f_TRAP_TIME_done = false;
  static get TRAP_TIME() {
    if (!HunterTrap.__f_TRAP_TIME_done) { HunterTrap.__f_TRAP_TIME_done = true; HunterTrap.__f_TRAP_TIME = Duration.ofMinutes(1); }
    return HunterTrap.__f_TRAP_TIME;
  }
  static set TRAP_TIME(v) { HunterTrap.__f_TRAP_TIME = v; HunterTrap.__f_TRAP_TIME_done = true; }
  placedOn;
  state;
  objectId = 0;
  worldLocation;
  varbitId = 0;
  ignoreTimer;

  static __fieldAnns = {
    placedOn: { type: "Instant", anns: ["Getter"], ctor: () => Instant },
    state: { type: "State", anns: ["Getter","Setter"] },
    objectId: { type: "int", anns: ["Getter"] },
    worldLocation: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    varbitId: { type: "int", anns: ["Getter"] },
    ignoreTimer: { type: "boolean", anns: ["Setter","Getter"] },
  };

  static __ctorParams = {
    1: [{ type: "GameObject" }],
    2: [{ type: "GameObject" }, { type: "int" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[1] === 'number') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(gameObject) {
    (this.state = State.OPEN);
    (this.placedOn = Instant.now());
    (this.objectId = gameObject.getId());
    (this.worldLocation = gameObject.getWorldLocation());
    (this.varbitId = (-1));
  }

  __ctor1(gameObject, varbitId) {
    (this.state = State.OPEN);
    (this.placedOn = Instant.now());
    (this.objectId = gameObject.getId());
    (this.worldLocation = gameObject.getWorldLocation());
    (this.varbitId = varbitId);
  }

  static __clinitDone = false;
  static __clinit() {
    if (HunterTrap.__clinitDone) return;
    HunterTrap.__clinitDone = true;
  }

  getTrapTimeRelative() {
    let duration = Duration.between(this.placedOn, Instant.now());
    return ((__cmp(duration, HunterTrap.TRAP_TIME) < 0) ? (duration.toMillis() / HunterTrap.TRAP_TIME.toMillis()) : 1);
  }

  resetTimer() {
    (this.placedOn = Instant.now());
  }

}


export class State {
  static OPEN = Object.assign(new State(), { __enumName: "OPEN" });
  static EMPTY = Object.assign(new State(), { __enumName: "EMPTY" });
  static FULL = Object.assign(new State(), { __enumName: "FULL" });
  static TRANSITION = Object.assign(new State(), { __enumName: "TRANSITION" });
  static NOT_PLACED = Object.assign(new State(), { __enumName: "NOT_PLACED" });
  name() { return this.__enumName; }
  static values() { return [State.OPEN, State.EMPTY, State.FULL, State.TRANSITION, State.NOT_PLACED]; }

  static __clinitDone = false;
  static __clinit() {
    if (State.__clinitDone) return;
    State.__clinitDone = true;
  }

}

