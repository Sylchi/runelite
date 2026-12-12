import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Assembler } from './Assembler.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { ScriptDefinition } from '../../definitions/ScriptDefinition.js';
import { Instructions } from '../Instructions.js';
import { Disassembler } from '../disassembler/Disassembler.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class AssemblerTest {
  static __f_logger_done = false;
  static get logger() {
    if (!AssemblerTest.__f_logger_done) { AssemblerTest.__f_logger_done = true; AssemblerTest.__f_logger = LoggerFactory.getLogger((AssemblerTest).class); }
    return AssemblerTest.__f_logger;
  }
  static set logger(v) { AssemblerTest.__f_logger = v; AssemblerTest.__f_logger_done = true; }
  script;

  static __fieldAnns = {
    script: { type: "String", anns: ["Parameter"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (AssemblerTest.__clinitDone) return;
    AssemblerTest.__clinitDone = true;
  }

  static scripts() {
    AssemblerTest.__clinit();
    return ["91.rs2asm", "681.rs2asm", "Unicode.rs2asm", "symbol.rs2asm"];
  }

  testAssemble() {
    let in_ = (AssemblerTest).class.getResourceAsStream(script);
    Assert.assertNotNull(in_);
    let instructions = new Instructions();
    instructions.init();
    let symbols = Map.of_("symtest", 42);
    let assembler = new Assembler(instructions, symbols);
    let script = assembler.assemble(in_);
    let disassembler = new Disassembler(symbols);
    let out = disassembler.disassemble(script);
    (in_ = (AssemblerTest).class.getResourceAsStream(this.script));
    Assert.assertNotNull(in_);
    let original = new String(IOUtils.toByteArray(in_), StandardCharsets.UTF_8).replaceAll("\r\n", "\n");
    AssemblerTest.logger.info(original);
    AssemblerTest.logger.info("-----------------------");
    AssemblerTest.logger.info(out);
    Assert.assertEquals(original, out);
  }

}

