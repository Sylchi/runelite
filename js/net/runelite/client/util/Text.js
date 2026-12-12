import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { JagexPrintableCharMatcher } from './JagexPrintableCharMatcher.js';
import { CharMatcher } from '../../../../../tools/runtime/com/google/common/base/CharMatcher.js';
import { Joiner } from '../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { Splitter } from '../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { Pattern } from '../../../../../tools/runtime/java/util/regex/Pattern.js';
import { JaroWinklerDistance } from '../../../../../tools/runtime/org/apache/commons/text/similarity/JaroWinklerDistance.js';
import { Iterable } from '../../../../../tools/runtime/java/lang/Iterable.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../tools/runtime/java/lang/StringBuilder.js';

export class Text {
  static __f_DISTANCE_done = false;
  static get DISTANCE() {
    if (!Text.__f_DISTANCE_done) { Text.__f_DISTANCE_done = true; Text.__f_DISTANCE = new JaroWinklerDistance(); }
    return Text.__f_DISTANCE;
  }
  static set DISTANCE(v) { Text.__f_DISTANCE = v; Text.__f_DISTANCE_done = true; }
  static __f_TAG_REGEXP_done = false;
  static get TAG_REGEXP() {
    if (!Text.__f_TAG_REGEXP_done) { Text.__f_TAG_REGEXP_done = true; Text.__f_TAG_REGEXP = Pattern.compile("<([^>]*)>"); }
    return Text.__f_TAG_REGEXP;
  }
  static set TAG_REGEXP(v) { Text.__f_TAG_REGEXP = v; Text.__f_TAG_REGEXP_done = true; }
  static __f_COMMA_SPLITTER_done = false;
  static get COMMA_SPLITTER() {
    if (!Text.__f_COMMA_SPLITTER_done) { Text.__f_COMMA_SPLITTER_done = true; Text.__f_COMMA_SPLITTER = Splitter.on(",").omitEmptyStrings().trimResults(); }
    return Text.__f_COMMA_SPLITTER;
  }
  static set COMMA_SPLITTER(v) { Text.__f_COMMA_SPLITTER = v; Text.__f_COMMA_SPLITTER_done = true; }
  static __f_COMMA_JOINER_done = false;
  static get COMMA_JOINER() {
    if (!Text.__f_COMMA_JOINER_done) { Text.__f_COMMA_JOINER_done = true; Text.__f_COMMA_JOINER = Joiner.on(",").skipNulls(); }
    return Text.__f_COMMA_JOINER;
  }
  static set COMMA_JOINER(v) { Text.__f_COMMA_JOINER = v; Text.__f_COMMA_JOINER_done = true; }
  static __f_JAGEX_PRINTABLE_CHAR_MATCHER_done = false;
  static get JAGEX_PRINTABLE_CHAR_MATCHER() {
    if (!Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER_done) { Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER_done = true; Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER = new JagexPrintableCharMatcher(); }
    return Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER;
  }
  static set JAGEX_PRINTABLE_CHAR_MATCHER(v) { Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER = v; Text.__f_JAGEX_PRINTABLE_CHAR_MATCHER_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (Text.__clinitDone) return;
    Text.__clinitDone = true;
  }

  static fromCSV(input) {
    Text.__clinit();
    return Text.COMMA_SPLITTER.splitToList(input);
  }

  static toCSV(input) {
    Text.__clinit();
    return Text.COMMA_JOINER.join(input);
  }

  static removeTags(str) {
    Text.__clinit();
    return Text.TAG_REGEXP.matcher(str).replaceAll("");
  }

  static unescapeJagex(str) {
    Text.__clinit();
    return Text.TAG_REGEXP.matcher(str).replaceAll((mr) => {
      switch (mr.group(1)) {
        case "br":
        case "n":
        case "lt":
        case "gt":
        case "at":
        case "nbh":
        default:
      }
});
  }

  static removeFormattingTags(str) {
    Text.__clinit();
    let sb = new StringBuilder();
    let matcher = Text.TAG_REGEXP.matcher(str);
    while (matcher.find())
    {
      matcher.appendReplacement(sb, "");
      let match = matcher.group(0);
      switch (match) {
        case "<lt>":
        case "<gt>":
        case "<at>":
        case "<nbh>":
      }
    }
    matcher.appendTail(sb);
    return sb.toString();
  }

  static standardize(str) {
    Text.__clinit();
    return Text.removeTags(str).replace(160, 32).trim().toLowerCase();
  }

  static toJagexName(str) {
    Text.__clinit();
    return CharMatcher.ascii().retainFrom(str.replaceAll("[ _-]", " ")).trim();
  }

  static sanitizeMultilineText(str) {
    Text.__clinit();
    return Text.removeTags(str.replace("-<br>", "-").replace("<br>", " ").replace("-<n>", "-").replace("<n>", " ").replaceAll("[ ]+", " "));
  }

  static escapeJagex(str) {
    Text.__clinit();
    let out = new StringBuilder(str.length);
    for (let i = 0; (i < str.length); (i++))
    {
      let c = str.charCodeAt(i);
      if ((c == 60))
      {
        out.append("<lt>");
      }
      else
      if ((c == 62))
      {
        out.append("<gt>");
      }
      else
      if ((c == 64))
      {
        out.append("<at>");
      }
      else
      if ((c == 10))
      {
        out.append("<br>");
      }
      else
      if ((c != 13))
      {
        out.append(c);
      }
    }
    return out.toString();
  }

  static sanitize(name) {
    Text.__clinit();
    let cleaned = (name.contains("<img") ? name.substring((name.lastIndexOf(62) + 1)) : name);
    return cleaned.replace(160, 32);
  }

  static titleCase(o) {
    Text.__clinit();
    let toString = o.toString();
    if (__eq(o.name(), toString))
    {
      return WordUtils.capitalize(toString.toLowerCase(), 95).replace("_", " ");
    }
    return toString;
  }

  static matchesSearchTerms(searchTerms, keywords) {
    Text.__clinit();
    for (const term of searchTerms)
    {
      if (keywords.stream().noneMatch((t) => (t.contains(term) || (Text.DISTANCE.apply(t, term) > 0.9))))
      {
        return false;
      }
    }
    return true;
  }

}

export const JAGEX_PRINTABLE_CHAR_MATCHER = Text.JAGEX_PRINTABLE_CHAR_MATCHER;
export const sanitize = Text.sanitize;

