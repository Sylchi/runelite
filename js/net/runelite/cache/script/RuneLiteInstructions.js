import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Instructions } from './Instructions.js';
import { RuneLiteOpcodes } from './RuneLiteOpcodes.js';

export class RuneLiteInstructions extends Instructions {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteInstructions.__clinitDone) return;
    RuneLiteInstructions.__clinitDone = true;
  }

  init() {
    super.init();
    add(RUNELITE_EXECUTE, "runelite_callback");
  }

}

