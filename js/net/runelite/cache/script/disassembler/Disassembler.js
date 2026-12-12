import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Escaper } from '../../../../../../tools/runtime/com/google/common/escape/Escaper.js';
import { Escapers } from '../../../../../../tools/runtime/com/google/common/escape/Escapers.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { ScriptDefinition } from '../../definitions/ScriptDefinition.js';
import { Instructions } from '../Instructions.js';
import { Opcodes } from '../Opcodes.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';

export class Disassembler {
  static __f_logger_done = false;
  static get logger() {
    if (!Disassembler.__f_logger_done) { Disassembler.__f_logger_done = true; Disassembler.__f_logger = LoggerFactory.getLogger((Disassembler).class); }
    return Disassembler.__f_logger;
  }
  static set logger(v) { Disassembler.__f_logger = v; Disassembler.__f_logger_done = true; }
  static __f_ESCAPER_done = false;
  static get ESCAPER() {
    if (!Disassembler.__f_ESCAPER_done) { Disassembler.__f_ESCAPER_done = true; Disassembler.__f_ESCAPER = Escapers.builder().addEscape(34, "\\\"").addEscape(92, "\\\\").build(); }
    return Disassembler.__f_ESCAPER;
  }
  static set ESCAPER(v) { Disassembler.__f_ESCAPER = v; Disassembler.__f_ESCAPER_done = true; }
  instructions = new Instructions();
  symbols;

  static __ctorParams = {
    0: [],
    1: [{ type: "Map" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args.length === 0) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args.length === 1) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0() {
    this.instructions.init();
    (this.symbols = Collections.emptyMap());
  }

  __ctor1(symbols) {
    this.instructions.init();
    (this.symbols = new HashMap());
    for (const e of symbols.entrySet())
    {
      this.symbols.put(e.getValue(), e.getKey());
    }
  }

  static __clinitDone = false;
  static __clinit() {
    if (Disassembler.__clinitDone) return;
    Disassembler.__clinitDone = true;
  }

  isJump(opcode) {
    switch (opcode) {
      case Opcodes.JUMP:
      case Opcodes.IF_ICMPEQ:
      case Opcodes.IF_ICMPGE:
      case Opcodes.IF_ICMPGT:
      case Opcodes.IF_ICMPLE:
      case Opcodes.IF_ICMPLT:
      case Opcodes.IF_ICMPNE:
      case Opcodes.IF_LCMPEQ:
      case Opcodes.IF_LCMPGE:
      case Opcodes.IF_LCMPGT:
      case Opcodes.IF_LCMPLE:
      case Opcodes.IF_LCMPLT:
      case Opcodes.IF_LCMPNE:
      default:
    }
  }

  needLabel(script) {
    let instructions = script.getInstructions();
    let iops = script.getIntOperands();
    let switches = script.getSwitches();
    let jumped = new Array(instructions.length);
    for (let i = 0; (i < instructions.length); (i++))
    {
      let opcode = instructions[i];
      let iop = iops[i];
      if ((opcode == Opcodes.SWITCH))
      {
        let switchMap = switches[iop];
        for (const entry of switchMap.entrySet())
        {
          let offset = entry.getValue();
          let to = ((i + offset) + 1);
          ((to >= 0) && (to < instructions.length));
          (jumped[to] = true);
        }
      }
      if ((!this.isJump(opcode)))
      {
        continue;
      }
      let to = ((i + iop) + 1);
      ((to >= 0) && (to < instructions.length));
      (jumped[to] = true);
    }
    return jumped;
  }

  disassemble(script) {
    let instructions = script.getInstructions();
    let iops = script.getIntOperands();
    let lops = script.getLongOperands();
    let sops = script.getStringOperands();
    let switches = script.getSwitches();
    (iops.length == instructions.length);
    (lops.length == instructions.length);
    (sops.length == instructions.length);
    let jumps = this.needLabel(script);
    let writer = new StringBuilder();
    this.writerHeader(writer, script);
    for (let i = 0; (i < instructions.length); (i++))
    {
      let opcode = instructions[i];
      let iop = iops[i];
      let lop = lops[i];
      let sop = sops[i];
      let name = this.instructions.findNameFromOpcode(opcode);
      if ((name == null))
      {
        Disassembler.logger.debug("Unknown instruction {} in script {}", opcode, script.getId());
        (name = String.format("%03d", opcode));
      }
      if (jumps[i])
      {
        writer.append("LABEL").append(i).append(":\n");
      }
      writer.append(String.format("   %-22s", name));
      if (this.shouldWriteIntOperand(opcode, iop))
      {
        if (this.isJump(opcode))
        {
          writer.append(" LABEL").append(((i + iop) + 1));
        }
        else
        if (this.symbols.containsKey(iop))
        {
          writer.append(" :").append(this.symbols.get_(iop));
        }
        else
        {
          writer.append(" ").append(iop);
        }
      }
      if (this.shouldWriteLongOperand(opcode, lop))
      {
        writer.append(32).append(lop);
      }
      if ((sop != null))
      {
        writer.append(" \"").append(Disassembler.ESCAPER.escape(sop)).append("\"");
      }
      if ((opcode == Opcodes.SWITCH))
      {
        let switchMap = switches[iop];
        for (const entry of switchMap.entrySet())
        {
          let value_ = entry.getKey();
          let jump = entry.getValue();
          writer.append("\n");
          writer.append("      ").append(value_).append(": LABEL").append(((i + jump) + 1));
        }
      }
      writer.append("\n");
    }
    return writer.toString();
  }

  shouldWriteIntOperand(opcode, operand) {
    if ((opcode == Opcodes.SWITCH))
    {
      return false;
    }
    if ((operand != 0))
    {
      return true;
    }
    switch (opcode) {
      case Opcodes.ICONST:
      case Opcodes.ILOAD:
      case Opcodes.OLOAD:
      case Opcodes.LLOAD:
      case Opcodes.ISTORE:
      case Opcodes.OSTORE:
      case Opcodes.LSTORE:
    }
    return false;
  }

  shouldWriteLongOperand(opcode, operand) {
    return (opcode == Opcodes.LCONST);
  }

  writerHeader(writer, script) {
    let id = script.getId();
    let intArgCount = script.getIntArgCount();
    let longArgCount = script.getLongArgCount();
    let stringArgCount = script.getObjArgCount();
    writer.append(".id                       ").append(id).append(10);
    writer.append(".int_arg_count            ").append(intArgCount).append(10);
    writer.append(".long_arg_count           ").append(longArgCount).append(10);
    writer.append(".obj_arg_count            ").append(stringArgCount).append(10);
  }

}

