import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../java-runtime.js';
import { Point } from '../../../../tools/runtime/java/awt/Point.js';
import { Collections } from '../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../tools/runtime/java/util/stream/Collectors.js';
import { Character } from '../../../../tools/runtime/java/lang/Character.js';
import { String } from '../../../../tools/runtime/java/lang/String.js';

export class JShellAutocompleteProvider extends CompletionProviderBase {
  shell;
  anchorText;
  completions;

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (JShellAutocompleteProvider.__clinitDone) return;
    JShellAutocompleteProvider.__clinitDone = true;
  }

  getCompletionsImpl(comp) {
    return this.completions;
  }

  getAlreadyEnteredText(comp) {
    this.complete(comp);
    return this.anchorText;
  }

  complete(comp) {
    (this.completions = Collections.emptyList());
    let src = comp.getText();
    let cursor = comp.getCaretPosition();
    for (let offset = 0; ((offset < src.length) && (cursor >= offset)); )
    {
      let snipSrc = src.substring(offset);
      let thisOffset = offset;
      let ci = this.shell.sourceCodeAnalysis().analyzeCompletion(snipSrc);
      (offset = (src.length - ci.remaining().length));
      let mayHaveMore = ((ci.completeness() == SourceCodeAnalysis.Completeness.COMPLETE_WITH_SEMI) || (ci.completeness() == SourceCodeAnalysis.Completeness.COMPLETE));
      if (((cursor <= offset) || (!mayHaveMore)))
      {
        let anchor = new Int32Array(1);
        (this.completions = this.shell.sourceCodeAnalysis().completionSuggestions(snipSrc, (cursor - thisOffset), anchor).stream().filter((v) => (!v.continuation().startsWith("$"))).map((s) => new BasicCompletion(this, s.continuation())).collect(Collectors.toList()));
        (this.anchorText = snipSrc.substring(anchor[0], (cursor - thisOffset)));
        break;
      }
    }
    if (__isEmpty(this.completions))
    {
      (this.anchorText = null);
    }
  }

  getCompletionsAt(comp, p) {
    return Collections.emptyList();
  }

  isAutoActivateOkay(comp) {
    let text = comp.getText();
    for (let i = comp.getCaretPosition(); (i >= 0); (i--))
    {
      let c = text.charCodeAt(i);
      if (((Character.isJavaIdentifierPart(c) || (c == 46)) || (c == 40)))
      {
        return true;
      }
      if (Character.isWhitespace(c))
      {
        continue;
      }
      return false;
    }
    return false;
  }

  getParameterizedCompletions(tc) {
    return Collections.emptyList();
  }

}

