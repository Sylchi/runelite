import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ParamDefinition } from '../ParamDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { ScriptVarType } from '../../util/ScriptVarType.js';

export class ParamLoader {
  static __clinitDone = false;
  static __clinit() {
    if (ParamLoader.__clinitDone) return;
    ParamLoader.__clinitDone = true;
  }

  load(data) {
    let def = new ParamDefinition();
    let b = new InputStream(data);
    for (; ; )
    {
      let opcode = b.readUnsignedByte();
      switch (opcode) {
        case 0:
        case 1:
        case 2:
        case 4:
        case 5:
        case 7:
        case 8:
      }
    }
  }

}

