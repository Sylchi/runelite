import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LabelVisitor } from './LabelVisitor.js';
import { LexerErrorListener } from './LexerErrorListener.js';
import { ScriptWriter } from './ScriptWriter.js';
import { InputStream } from '../../../../../../tools/runtime/java/io/InputStream.js';
import { InputStreamReader } from '../../../../../../tools/runtime/java/io/InputStreamReader.js';
import { StandardCharsets } from '../../../../../../tools/runtime/java/nio/charset/StandardCharsets.js';
import { Collections } from '../../../../../../tools/runtime/java/util/Collections.js';
import { Instructions } from '../Instructions.js';
import { RuntimeException } from '../../../../../../tools/runtime/java/lang/RuntimeException.js';

export class Assembler {
  instructions;
  symbols;

  static __ctorParams = {
    1: [{ type: "Instructions", ctor: () => Instructions }],
    2: [{ type: "Instructions", ctor: () => Instructions }, { type: "Map" }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && __args[0] instanceof Instructions) {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && __args[0] instanceof Instructions) {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(instructions) {
    (this.instructions = instructions);
    (this.symbols = Collections.emptyMap());
  }

  __ctor1(instructions, symbols) {
    (this.instructions = instructions);
    (this.symbols = symbols);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Assembler.__clinitDone) return;
    Assembler.__clinitDone = true;
  }

  assemble(in_) {
    let lexer = new rs2asmLexer(new ANTLRInputStream(new InputStreamReader(in_, StandardCharsets.UTF_8)));
    let errorListener = new LexerErrorListener();
    lexer.addErrorListener(errorListener);
    let tokens = new CommonTokenStream(lexer);
    let parser = new rs2asmParser(tokens);
    let progContext = parser.prog();
    if ((errorListener.getErrors() > 0))
    {
      throw new RuntimeException("syntax error");
    }
    let walker = new ParseTreeWalker();
    let labelVisitor = new LabelVisitor();
    walker.walk(labelVisitor, progContext);
    let listener = new ScriptWriter(this.instructions, labelVisitor, this.symbols);
    walker.walk(listener, progContext);
    return listener.buildScript();
  }

}

