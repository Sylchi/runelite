import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Opcodes } from './Opcodes.js';

export class RuneLiteOpcodes extends Opcodes {
  RUNELITE_EXECUTE = 6599;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RuneLiteOpcodes.__clinitDone) return;
    RuneLiteOpcodes.__clinitDone = true;
  }

}

