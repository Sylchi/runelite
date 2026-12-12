import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { ScriptDefinition } from '../ScriptDefinition.js';
import { InputStream } from '../../io/InputStream.js';
import { LCONST } from '../../script/Opcodes.js';
import { POP_INT } from '../../script/Opcodes.js';
import { POP_OBJECT } from '../../script/Opcodes.js';
import { PUSH_NULL } from '../../script/Opcodes.js';
import { RETURN } from '../../script/Opcodes.js';
import { SCONST } from '../../script/Opcodes.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ScriptLoader {
  rev237 = true;

  isRev237() {
    return this.rev237;
  }

  setRev237(v) {
    this.rev237 = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptLoader.__clinitDone) return;
    ScriptLoader.__clinitDone = true;
  }

  configureForRevision(rev) {
    (this.rev237 = (rev > 1773753883));
    return this;
  }

  load(id, b) {
    let def = new ScriptDefinition();
    def.setId(id);
    let in_ = new InputStream(b);
    in_.setOffset((in_.getLength() - 2));
    let switchLength = in_.readUnsignedShort();
    let endIdx = (((in_.getLength() - 2) - switchLength) - (this.rev237 ? 16 : 12));
    in_.setOffset(endIdx);
    let numOpcodes = in_.readInt();
    let localIntCount = in_.readUnsignedShort();
    let localObjCount = in_.readUnsignedShort();
    let localLongCount = 0;
    if (this.rev237)
    {
      (localLongCount = in_.readUnsignedShort());
    }
    let intArgCount = in_.readUnsignedShort();
    let objArgCount = in_.readUnsignedShort();
    let longArgCount = 0;
    if (this.rev237)
    {
      (longArgCount = in_.readUnsignedShort());
    }
    let numSwitches = in_.readUnsignedByte();
    if ((numSwitches > 0))
    {
      let switches = new Array(numSwitches);
      def.setSwitches(switches);
      for (let i = 0; (i < numSwitches); (i++))
      {
        (switches[i] = new LinkedHashMap());
        let count = in_.readUnsignedShort();
        while (((count--) > 0))
        {
          let key = in_.readInt();
          let pcOffset = in_.readInt();
          switches[i].put(key, pcOffset);
        }
      }
    }
    def.setLocalIntCount(localIntCount);
    def.setLocalLongCount(localLongCount);
    def.setLocalObjCount(localObjCount);
    def.setIntArgCount(intArgCount);
    def.setLongArgCount(longArgCount);
    def.setObjArgCount(objArgCount);
    in_.setOffset(0);
    in_.readStringOrNull();
    let instructions = new Int32Array(numOpcodes);
    let intOperands = new Int32Array(numOpcodes);
    let longOperands = new Float64Array(numOpcodes);
    let stringOperands = new Array(numOpcodes);
    def.setInstructions(instructions);
    def.setIntOperands(intOperands);
    def.setLongOperands(longOperands);
    def.setStringOperands(stringOperands);
    for (let i = 0; (in_.getOffset() < endIdx); (i++))
    {
      let opcode = in_.readUnsignedShort();
      (instructions[i] = opcode);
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
    return def;
  }

}

