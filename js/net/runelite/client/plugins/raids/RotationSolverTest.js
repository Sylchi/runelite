import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RotationSolver } from './RotationSolver.js';
import { GUARDIANS } from './RaidRoom.js';
import { MUTTADILES } from './RaidRoom.js';
import { MYSTICS } from './RaidRoom.js';
import { SHAMANS } from './RaidRoom.js';
import { TEKTON } from './RaidRoom.js';
import { UNKNOWN_COMBAT } from './RaidRoom.js';
import { VANGUARDS } from './RaidRoom.js';
import { VASA } from './RaidRoom.js';
import { VESPULA } from './RaidRoom.js';
import { assertArrayEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { RaidRoom } from './RaidRoom.js';

export class RotationSolverTest {
  static __clinitDone = false;
  static __clinit() {
    if (RotationSolverTest.__clinitDone) return;
    RotationSolverTest.__clinitDone = true;
  }

  testSolve1() {
    let rooms = [VESPULA, UNKNOWN_COMBAT, UNKNOWN_COMBAT, VANGUARDS];
    RotationSolver.solve(rooms);
    assertArrayEquals([VESPULA, SHAMANS, VASA, VANGUARDS], rooms);
  }

  testSolve2() {
    let rooms = [UNKNOWN_COMBAT, UNKNOWN_COMBAT, MUTTADILES, TEKTON];
    RotationSolver.solve(rooms);
    assertArrayEquals([VESPULA, GUARDIANS, MUTTADILES, TEKTON], rooms);
  }

  testSolve3() {
    let rooms = [TEKTON, UNKNOWN_COMBAT, GUARDIANS, MYSTICS];
    RotationSolver.solve(rooms);
    assertArrayEquals([TEKTON, VASA, GUARDIANS, MYSTICS], rooms);
  }

  testSolve4() {
    let rooms = [VASA, UNKNOWN_COMBAT, UNKNOWN_COMBAT, GUARDIANS];
    RotationSolver.solve(rooms);
    assertArrayEquals([VASA, SHAMANS, VESPULA, GUARDIANS], rooms);
  }

  testSolve5() {
    let rooms = [GUARDIANS, UNKNOWN_COMBAT, SHAMANS, VASA];
    RotationSolver.solve(rooms);
    assertArrayEquals([GUARDIANS, VESPULA, SHAMANS, VASA], rooms);
  }

  testSolve6() {
    let rooms = [UNKNOWN_COMBAT, UNKNOWN_COMBAT, TEKTON, MUTTADILES];
    RotationSolver.solve(rooms);
    assertArrayEquals([VANGUARDS, MYSTICS, TEKTON, MUTTADILES], rooms);
  }

}

