import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LookupCase } from './LookupCase.js';
import { LookupSwitch } from './LookupSwitch.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Objects } from '../../../../../../tools/runtime/java/util/Objects.js';
import { ScriptDefinition } from '../../definitions/ScriptDefinition.js';
import { Instructions } from '../Instructions.js';
import { Opcodes } from '../Opcodes.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Long } from '../../../../../../tools/runtime/java/lang/Long.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { LabelVisitor } from './LabelVisitor.js';
import { rs2asmBaseListener } from '../../../../../../tools/runtime/net/runelite/ast/rs2asm/rs2asmBaseListener.js';

export class ScriptWriter extends rs2asmBaseListener {
  instructions;
  labelVisitor;
  symbols;
  id = 0;
  pos = 0;
  intArgCount = 0;
  longArgCount = 0;
  objArgCount = 0;
  localIntCount = 0;
  localLongCount = 0;
  localObjCount = 0;
  opcodes = new ArrayList();
  iops = new ArrayList();
  lops = new ArrayList();
  sops = new ArrayList();
  switches = new ArrayList();

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ScriptWriter.__clinitDone) return;
    ScriptWriter.__clinitDone = true;
  }

  enterId_value(ctx) {
    (this.id = Integer.parseInt(ctx.getText()));
  }

  enterInt_arg_value(ctx) {
    (this.intArgCount = Integer.parseInt(ctx.getText()));
  }

  enterLong_arg_value(ctx) {
    (this.longArgCount = Integer.parseInt(ctx.getText()));
  }

  enterObj_arg_value(ctx) {
    (this.objArgCount = Integer.parseInt(ctx.getText()));
  }

  exitInstruction(ctx) {
    (this.pos++);
  }

  enterName_string(ctx) {
    let text = ctx.getText();
    let opcode = this.instructions.findOpcodeFromName(text);
    if ((opcode == null))
    {
      throw new RuntimeException(("Unknown instruction " + text));
    }
    this.addOpcode(opcode);
  }

  enterName_opcode(ctx) {
    let text = ctx.getText();
    let opcode = Integer.parseInt(text);
    this.addOpcode(opcode);
  }

  addOpcode(opcode) {
    (this.opcodes.size() == this.pos);
    (this.iops.size() == this.pos);
    (this.lops.size() == this.pos);
    (this.sops.size() == this.pos);
    (this.switches.size() == this.pos);
    this.opcodes.add(opcode);
    this.iops.add(null);
    this.lops.add(null);
    this.sops.add(null);
    if ((opcode == Opcodes.SWITCH))
    {
      this.switches.add(new LookupSwitch());
    }
    else
    {
      this.switches.add(null);
    }
  }

  enterOperand_int(ctx) {
    let text = ctx.getText();
    let opcode = this.opcodes.get_((this.opcodes.size() - 1));
    if ((opcode == Opcodes.LCONST))
    {
      this.lops.set_(this.pos, Long.parseLong(text));
    }
    else
    {
      this.iops.set_(this.pos, Integer.parseInt(text));
    }
  }

  enterOperand_qstring(ctx) {
    let text = ctx.getText();
    (text = text.substring(1, (text.length - 1)).replace("\\\\", "\\").replace("\\\"", "\""));
    this.sops.set_(this.pos, text);
  }

  enterOperand_label(ctx) {
    let text = ctx.getText();
    let instruction = this.labelVisitor.getInstructionForLabel(text);
    if ((instruction == null))
    {
      throw new RuntimeException(("reference to unknown label " + text));
    }
    let target = ((instruction - this.pos) - 1);
    this.iops.set_(this.pos, target);
  }

  enterOperand_symbol(ctx) {
    let symbolName = ctx.getText().substring(1);
    let symbol = this.symbols.get_(symbolName);
    if ((symbol == null))
    {
      throw new RuntimeException(("unknown symbol " + symbolName));
    }
    if ((!(symbol instanceof Integer)))
    {
      throw new RuntimeException("non-integer symbols not supported");
    }
    this.iops.set_(this.pos, ((symbol) | 0));
  }

  exitSwitch_key(ctx) {
    let text = ctx.getText();
    let key = Integer.parseInt(text);
    let ls = this.switches.get_((this.pos - 1));
    (ls != null);
    let scase = new LookupCase();
    scase.setValue(key);
    ls.getCases().add(scase);
  }

  exitSwitch_value(ctx) {
    let text = ctx.getText();
    let instruction = this.labelVisitor.getInstructionForLabel(text);
    if ((instruction == null))
    {
      throw new RuntimeException(("reference to unknown label " + text));
    }
    let target = instruction;
    (-(this.pos - 1));
    (-1);
    let ls = this.switches.get_((this.pos - 1));
    (ls != null);
    let scase = ls.getCases().get_((ls.getCases().size() - 1));
    scase.setOffset(target);
  }

  buildScript() {
    this.setSwitchOperands();
    this.computeLocalSizes();
    let script = new ScriptDefinition();
    script.setId(this.id);
    script.setIntArgCount(this.intArgCount);
    script.setLongArgCount(this.longArgCount);
    script.setObjArgCount(this.objArgCount);
    script.setLocalIntCount(this.localIntCount);
    script.setLocalLongCount(this.localLongCount);
    script.setLocalObjCount(this.localObjCount);
    script.setInstructions(this.opcodes.stream().mapToInt(__mref(Integer, "valueOf")).toArray());
    script.setIntOperands(this.iops.stream().mapToInt((i) => ((i == null) ? 0 : i)).toArray());
    script.setLongOperands(this.lops.stream().mapToLong((i) => ((i == null) ? 0 : i)).toArray());
    script.setStringOperands(this.sops.toArray(new Array(0)));
    script.setSwitches(this.buildSwitches());
    return script;
  }

  computeLocalSizes() {
    let maxIntVars = this.intArgCount;
    let maxLongVars = this.longArgCount;
    let maxObjVars = this.objArgCount;
    for (let i = 0; (i < this.opcodes.size()); (i++))
    {
      let opcode = this.opcodes.get_(i);
      if (((opcode == Opcodes.ILOAD) || (opcode == Opcodes.ISTORE)))
      {
        let op = this.iops.get_(i);
        (maxIntVars = Math.max(maxIntVars, (op + 1)));
      }
      else
      if (((opcode == Opcodes.LLOAD) || (opcode == Opcodes.LSTORE)))
      {
        let op = this.iops.get_(i);
        (maxLongVars = Math.max(maxLongVars, (op + 1)));
      }
      else
      if (((opcode == Opcodes.OLOAD) || (opcode == Opcodes.OSTORE)))
      {
        let op = this.iops.get_(i);
        (maxObjVars = Math.max(maxObjVars, (op + 1)));
      }
    }
    (this.localIntCount = maxIntVars);
    (this.localLongCount = maxLongVars);
    (this.localObjCount = maxObjVars);
  }

  setSwitchOperands() {
    let count = 0;
    for (let i = 0; (i < this.opcodes.size()); (i++))
    {
      if ((this.opcodes.get_(i) != Opcodes.SWITCH))
      {
        continue;
      }
      this.iops.set_(i, (count++));
    }
  }

  buildSwitches() {
    let count = ((this.switches.stream().filter(__mref(Objects, "nonNull")).count()) | 0);
    if ((count == 0))
    {
      return null;
    }
    let index = 0;
    let maps = new Array(count);
    for (const lswitch of this.switches)
    {
      if ((lswitch == null))
      {
        continue;
      }
      let map = (maps[(index++)] = new LinkedHashMap());
      for (const scase of lswitch.getCases())
      {
        map.put(scase.getValue(), scase.getOffset());
      }
    }
    return maps;
  }

}

