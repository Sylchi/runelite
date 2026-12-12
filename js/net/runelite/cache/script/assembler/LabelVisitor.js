import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { Logger } from '../../../../../../tools/runtime/org/slf4j/Logger.js';
import { LoggerFactory } from '../../../../../../tools/runtime/org/slf4j/LoggerFactory.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { rs2asmBaseListener } from '../../../../../../tools/runtime/net/runelite/ast/rs2asm/rs2asmBaseListener.js';

export class LabelVisitor extends rs2asmBaseListener {
  static __f_logger_done = false;
  static get logger() {
    if (!LabelVisitor.__f_logger_done) { LabelVisitor.__f_logger_done = true; LabelVisitor.__f_logger = LoggerFactory.getLogger((LabelVisitor).class); }
    return LabelVisitor.__f_logger;
  }
  static set logger(v) { LabelVisitor.__f_logger = v; LabelVisitor.__f_logger_done = true; }
  pos = 0;
  map = new HashMap();

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LabelVisitor.__clinitDone) return;
    LabelVisitor.__clinitDone = true;
  }

  exitInstruction(ctx) {
    (this.pos++);
  }

  enterLabel(ctx) {
    let text = ctx.getText();
    (text = text.substring(0, (text.length - 1)));
    LabelVisitor.logger.debug("Label {} is on instruction {}", text, this.pos);
    this.map.put(text, this.pos);
  }

  getInstructionForLabel(label) {
    return this.map.get_(label);
  }

}

