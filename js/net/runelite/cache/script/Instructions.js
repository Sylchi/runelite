import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Opcodes } from './Opcodes.js';
import { HashMap } from '../../../../../tools/runtime/java/util/HashMap.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class Instructions {
  opToName = new HashMap();
  nameToOp = new HashMap();

  static __clinitDone = false;
  static __clinit() {
    if (Instructions.__clinitDone) return;
    Instructions.__clinitDone = true;
  }

  init() {
    for (const f of (Opcodes).class.getDeclaredFields())
    {
      let name = f.getName();
      let value_ = f.getInt(null);
      this.add(value_, name.toLowerCase());
    }
  }

  add(opcode, name) {
    (!this.opToName.containsKey(opcode));
    (!this.nameToOp.containsKey(name));
    this.opToName.put(opcode, name);
    this.nameToOp.put(name, opcode);
  }

  findNameFromOpcode(opcode) {
    return this.opToName.get_(opcode);
  }

  findOpcodeFromName(name) {
    return this.nameToOp.get_(name);
  }

}

