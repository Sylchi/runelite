/** org.antlr.v4.runtime.BaseErrorListener — collects syntax errors. */
export class BaseErrorListener {
  syntaxError(recognizer, offendingSymbol, line, charPositionInLine, msg) {
    if (!this.__errors) this.__errors = [];
    this.__errors.push({ line, charPositionInLine, msg });
  }
  reportAmbiguity() {}
  reportAttemptingFullContext() {}
  reportContextSensitivity() {}
  static DOTNET() { return new BaseErrorListener(); }
}
export default BaseErrorListener;
