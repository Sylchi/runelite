import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instructions } from './Instructions.js';

export class InstructionsTest {
  static __clinitDone = false;
  static __clinit() {
    if (InstructionsTest.__clinitDone) return;
    InstructionsTest.__clinitDone = true;
  }

  testInit() {
    new Instructions().init();
  }

}

