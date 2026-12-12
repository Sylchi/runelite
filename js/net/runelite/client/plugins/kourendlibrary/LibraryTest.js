import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Book } from './Book.js';
import { SolvedState } from './SolvedState.js';
import { Guice } from '../../../../../../tools/runtime/com/google/inject/Guice.js';
import { BoundFieldModule } from '../../../../../../tools/runtime/com/google/inject/testing/fieldbinder/BoundFieldModule.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { Library } from './Library.js';

export class LibraryTest {
  library;

  static __fieldAnns = {
    library: { type: "Library", anns: ["Inject"], ctor: () => Library },
  };

  static __clinitDone = false;
  static __clinit() {
    if (LibraryTest.__clinitDone) return;
    LibraryTest.__clinitDone = true;
  }

  before() {
    Guice.createInjector(BoundFieldModule.of_(this)).injectMembers(this);
  }

  testVarlamoreEnvoyFindingProcess() {
    assertEquals(SolvedState.NO_DATA, this.library.getState());
    this.library.mark(0, Book.RADAS_JOURNEY);
    assertEquals(SolvedState.INCOMPLETE, this.library.getState());
    this.library.mark(this.library.step, Book.KILLING_OF_A_KING);
    assertEquals(SolvedState.COMPLETE, this.library.getState());
    this.library.mark((this.library.step * 2), null);
    assertEquals(SolvedState.COMPLETE, this.library.getState());
    this.library.mark((this.library.step * 2), Book.VARLAMORE_ENVOY);
    assertEquals(SolvedState.COMPLETE, this.library.getState());
    this.library.mark((this.library.step * 2), Book.TRANSPORTATION_INCANTATIONS);
    assertEquals(SolvedState.INCOMPLETE, this.library.getState());
  }

}

