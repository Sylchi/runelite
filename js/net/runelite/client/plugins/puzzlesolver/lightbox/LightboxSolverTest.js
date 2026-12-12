import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Combination } from './Combination.js';
import { LightboxSolution } from './LightboxSolution.js';
import { LightboxSolver } from './LightboxSolver.js';
import { LightboxState } from './LightboxState.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class LightboxSolverTest {
  static __f_INITIAL_done = false;
  static get INITIAL() {
    if (!LightboxSolverTest.__f_INITIAL_done) { LightboxSolverTest.__f_INITIAL_done = true; LightboxSolverTest.__f_INITIAL = [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1]; }
    return LightboxSolverTest.__f_INITIAL;
  }
  static set INITIAL(v) { LightboxSolverTest.__f_INITIAL = v; LightboxSolverTest.__f_INITIAL_done = true; }
  static __f_A_done = false;
  static get A() {
    if (!LightboxSolverTest.__f_A_done) { LightboxSolverTest.__f_A_done = true; LightboxSolverTest.__f_A = [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1]; }
    return LightboxSolverTest.__f_A;
  }
  static set A(v) { LightboxSolverTest.__f_A = v; LightboxSolverTest.__f_A_done = true; }
  static __f_B_done = false;
  static get B() {
    if (!LightboxSolverTest.__f_B_done) { LightboxSolverTest.__f_B_done = true; LightboxSolverTest.__f_B = [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1]; }
    return LightboxSolverTest.__f_B;
  }
  static set B(v) { LightboxSolverTest.__f_B = v; LightboxSolverTest.__f_B_done = true; }
  static __f_C_done = false;
  static get C() {
    if (!LightboxSolverTest.__f_C_done) { LightboxSolverTest.__f_C_done = true; LightboxSolverTest.__f_C = [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1]; }
    return LightboxSolverTest.__f_C;
  }
  static set C(v) { LightboxSolverTest.__f_C = v; LightboxSolverTest.__f_C_done = true; }
  static __f_D_done = false;
  static get D() {
    if (!LightboxSolverTest.__f_D_done) { LightboxSolverTest.__f_D_done = true; LightboxSolverTest.__f_D = [1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1]; }
    return LightboxSolverTest.__f_D;
  }
  static set D(v) { LightboxSolverTest.__f_D = v; LightboxSolverTest.__f_D_done = true; }
  static __f_E_done = false;
  static get E() {
    if (!LightboxSolverTest.__f_E_done) { LightboxSolverTest.__f_E_done = true; LightboxSolverTest.__f_E = [1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1]; }
    return LightboxSolverTest.__f_E;
  }
  static set E(v) { LightboxSolverTest.__f_E = v; LightboxSolverTest.__f_E_done = true; }
  static __f_F_done = false;
  static get F() {
    if (!LightboxSolverTest.__f_F_done) { LightboxSolverTest.__f_F_done = true; LightboxSolverTest.__f_F = [1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0]; }
    return LightboxSolverTest.__f_F;
  }
  static set F(v) { LightboxSolverTest.__f_F = v; LightboxSolverTest.__f_F_done = true; }
  static __f_G_done = false;
  static get G() {
    if (!LightboxSolverTest.__f_G_done) { LightboxSolverTest.__f_G_done = true; LightboxSolverTest.__f_G = [1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0]; }
    return LightboxSolverTest.__f_G;
  }
  static set G(v) { LightboxSolverTest.__f_G = v; LightboxSolverTest.__f_G_done = true; }
  static __f_H_done = false;
  static get H() {
    if (!LightboxSolverTest.__f_H_done) { LightboxSolverTest.__f_H_done = true; LightboxSolverTest.__f_H = [1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0]; }
    return LightboxSolverTest.__f_H;
  }
  static set H(v) { LightboxSolverTest.__f_H = v; LightboxSolverTest.__f_H_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (LightboxSolverTest.__clinitDone) return;
    LightboxSolverTest.__clinitDone = true;
  }

  static fromArray(array) {
    LightboxSolverTest.__clinit();
    let s = new LightboxState();
    (array.length == 25);
    for (let i = 0; (i < array.length); (i++))
    {
      s.setState((Math.trunc(i / 5)), (i % 5), (array[i] != 0));
    }
    return s;
  }

  test() {
    let solver = new LightboxSolver();
    solver.setInitial(LightboxSolverTest.fromArray(LightboxSolverTest.INITIAL));
    solver.setSwitchChange(Combination.A, LightboxSolverTest.fromArray(LightboxSolverTest.A));
    solver.setSwitchChange(Combination.B, LightboxSolverTest.fromArray(LightboxSolverTest.B));
    solver.setSwitchChange(Combination.C, LightboxSolverTest.fromArray(LightboxSolverTest.C));
    solver.setSwitchChange(Combination.D, LightboxSolverTest.fromArray(LightboxSolverTest.D));
    solver.setSwitchChange(Combination.E, LightboxSolverTest.fromArray(LightboxSolverTest.E));
    solver.setSwitchChange(Combination.F, LightboxSolverTest.fromArray(LightboxSolverTest.F));
    solver.setSwitchChange(Combination.G, LightboxSolverTest.fromArray(LightboxSolverTest.G));
    solver.setSwitchChange(Combination.H, LightboxSolverTest.fromArray(LightboxSolverTest.H));
    let solution = solver.solve();
    let expected = new LightboxSolution();
    expected.flip(Combination.A);
    expected.flip(Combination.B);
    expected.flip(Combination.D);
    expected.flip(Combination.E);
    expected.flip(Combination.F);
    expected.flip(Combination.G);
    assertEquals(expected, solution);
  }

}

