import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Pattern } from '../../../../../tools/runtime/java/util/regex/Pattern.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';

export class WildcardMatcher {
  static __f_WILDCARD_PATTERN_done = false;
  static get WILDCARD_PATTERN() {
    if (!WildcardMatcher.__f_WILDCARD_PATTERN_done) { WildcardMatcher.__f_WILDCARD_PATTERN_done = true; WildcardMatcher.__f_WILDCARD_PATTERN = Pattern.compile("(?i)[^*]+|(\\*+)"); }
    return WildcardMatcher.__f_WILDCARD_PATTERN;
  }
  static set WILDCARD_PATTERN(v) { WildcardMatcher.__f_WILDCARD_PATTERN = v; WildcardMatcher.__f_WILDCARD_PATTERN_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (WildcardMatcher.__clinitDone) return;
    WildcardMatcher.__clinitDone = true;
  }

  static matches(pattern, text) {
    WildcardMatcher.__clinit();
    let matcher = WildcardMatcher.WILDCARD_PATTERN.matcher(pattern);
    let buffer = new StringBuilder();
    buffer.append("(?i)");
    while (matcher.find())
    {
      if ((matcher.group(1) != null))
      {
        matcher.appendReplacement(buffer, ".*");
      }
      else
      {
        matcher.appendReplacement(buffer, Matcher.quoteReplacement(Pattern.quote(matcher.group(0))));
      }
    }
    matcher.appendTail(buffer);
    let replaced = buffer.toString();
    return text.matches(replaced);
  }

}

export const matches = WildcardMatcher.matches;

