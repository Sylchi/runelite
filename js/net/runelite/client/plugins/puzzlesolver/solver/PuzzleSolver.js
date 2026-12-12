import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Duration } from '../../../../../../../tools/runtime/java/time/Duration.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Pathfinder } from './pathfinding/Pathfinder.js';
import { Runnable } from '../../../../../../../tools/runtime/java/lang/Runnable.js';
import { PuzzleState } from './PuzzleState.js';

export class PuzzleSolver {
  static __f_DIMENSION_done = false;
  static get DIMENSION() {
    if (!PuzzleSolver.__f_DIMENSION_done) { PuzzleSolver.__f_DIMENSION_done = true; PuzzleSolver.__f_DIMENSION = 5; }
    return PuzzleSolver.__f_DIMENSION;
  }
  static set DIMENSION(v) { PuzzleSolver.__f_DIMENSION = v; PuzzleSolver.__f_DIMENSION_done = true; }
  static __f_BLANK_TILE_VALUE_done = false;
  static get BLANK_TILE_VALUE() {
    if (!PuzzleSolver.__f_BLANK_TILE_VALUE_done) { PuzzleSolver.__f_BLANK_TILE_VALUE_done = true; PuzzleSolver.__f_BLANK_TILE_VALUE = (-1); }
    return PuzzleSolver.__f_BLANK_TILE_VALUE;
  }
  static set BLANK_TILE_VALUE(v) { PuzzleSolver.__f_BLANK_TILE_VALUE = v; PuzzleSolver.__f_BLANK_TILE_VALUE_done = true; }
  static __f_MAX_WAIT_DURATION_done = false;
  static get MAX_WAIT_DURATION() {
    if (!PuzzleSolver.__f_MAX_WAIT_DURATION_done) { PuzzleSolver.__f_MAX_WAIT_DURATION_done = true; PuzzleSolver.__f_MAX_WAIT_DURATION = Duration.ofMillis(1500); }
    return PuzzleSolver.__f_MAX_WAIT_DURATION;
  }
  static set MAX_WAIT_DURATION(v) { PuzzleSolver.__f_MAX_WAIT_DURATION = v; PuzzleSolver.__f_MAX_WAIT_DURATION_done = true; }
  pathfinder;
  startState;
  solution;
  position = 0;
  stopwatch;
  failed = false;

  static __ctorParams = {
    2: [{ type: "Pathfinder", ctor: () => Pathfinder }, { type: "PuzzleState", ctor: () => PuzzleState }],
  };

  constructor(pathfinder, startState) {
    (this.pathfinder = pathfinder);
    (this.startState = startState);
  }

  static __clinitDone = false;
  static __clinit() {
    if (PuzzleSolver.__clinitDone) return;
    PuzzleSolver.__clinitDone = true;
  }

  getStep(stepIdx) {
    return this.solution.get_(stepIdx);
  }

  getStepCount() {
    return this.solution.size();
  }

  hasSolution() {
    return (this.solution != null);
  }

  getPosition() {
    return this.position;
  }

  setPosition(position) {
    (this.position = position);
  }

  hasExceededWaitDuration() {
    return ((this.stopwatch != null) && (__cmp(this.stopwatch.elapsed(), PuzzleSolver.MAX_WAIT_DURATION) > 0));
  }

  hasFailed() {
    return this.failed;
  }

  run() {
    (this.stopwatch = Stopwatch.createStarted());
    (this.solution = this.pathfinder.computePath(this.startState));
    (this.failed = (this.solution == null));
  }

}

export const BLANK_TILE_VALUE = PuzzleSolver.BLANK_TILE_VALUE;
export const DIMENSION = PuzzleSolver.DIMENSION;

