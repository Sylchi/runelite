import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ScriptDefinition } from '../ScriptDefinition.js';
import { OutputStream } from '../../io/OutputStream.js';
import { LCONST } from '../../script/Opcodes.js';
import { PUSH_NULL } from '../../script/Opcodes.js';
import { SCONST } from '../../script/Opcodes.js';
import { POP_INT } from '../../script/Opcodes.js';
import { POP_OBJECT } from '../../script/Opcodes.js';
import { RETURN } from '../../script/Opcodes.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScriptSaver {
  longSupport;

  static __clinitDone = false;
  static __clinit() {
    if (ScriptSaver.__clinitDone) return;
    ScriptSaver.__clinitDone = true;
  }

  save(script) {
    let instructions = script.getInstructions();
    let intOperands = script.getIntOperands();
    let longOperands = script.getLongOperands();
    let stringOperands = script.getStringOperands();
    let switches = script.getSwitches();
    let out = new OutputStream();
    out.writeByte(0);
    for (let i = 0; (i < instructions.length); (i++))
    {
      let opcode = instructions[i];
      out.writeShort(opcode);
      switch (opcode) {
        case SCONST:
        case RETURN:
        case POP_INT:
        case POP_OBJECT:
        case PUSH_NULL:
        case LCONST:
        default:
      }
    }
    out.writeInt(instructions.length);
    out.writeShort(script.getLocalIntCount());
    out.writeShort(script.getLocalObjCount());
    if (this.longSupport)
    {
      out.writeShort(script.getLocalLongCount());
    }
    out.writeShort(script.getIntArgCount());
    out.writeShort(script.getObjArgCount());
    if (this.longSupport)
    {
      out.writeShort(script.getLongArgCount());
    }
    let switchStart = out.getOffset();
    if ((switches == null))
    {
      out.writeByte(0);
    }
    else
    {
      out.writeByte(switches.length);
      for (const s of switches)
      {
        out.writeShort(s.size());
        for (const e of s.entrySet())
        {
          out.writeInt(e.getKey());
          out.writeInt(e.getValue());
        }
      }
    }
    let switchLength = (out.getOffset() - switchStart);
    out.writeShort(switchLength);
    return out.flip();
  }

}

