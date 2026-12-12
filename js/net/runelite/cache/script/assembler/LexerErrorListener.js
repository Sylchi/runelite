import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { BaseErrorListener } from '../../../../../../tools/runtime/org/antlr/v4/runtime/BaseErrorListener.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LexerErrorListener extends BaseErrorListener {
  errors = 0;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LexerErrorListener.__clinitDone) return;
    LexerErrorListener.__clinitDone = true;
  }

  syntaxError(recognizer, offendingSymbol, line, charPositionInLine, msg, e) {
    (this.errors++);
  }

  getErrors() {
    return this.errors;
  }

}

