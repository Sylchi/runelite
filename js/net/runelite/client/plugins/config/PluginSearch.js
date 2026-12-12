import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { SearchablePlugin } from './SearchablePlugin.js';
import { Splitter } from '../../../../../../tools/runtime/com/google/common/base/Splitter.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Comparator } from '../../../../../../tools/runtime/java/util/Comparator.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Text } from '../../util/Text.js';
import { StringUtils } from '../../../../../../tools/runtime/org/apache/commons/lang3/StringUtils.js';
import { Iterable } from '../../../../../../tools/runtime/java/lang/Iterable.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PluginSearch {
  static __f_SPLITTER_done = false;
  static get SPLITTER() {
    if (!PluginSearch.__f_SPLITTER_done) { PluginSearch.__f_SPLITTER_done = true; PluginSearch.__f_SPLITTER = Splitter.on(" ").trimResults().omitEmptyStrings(); }
    return PluginSearch.__f_SPLITTER;
  }
  static set SPLITTER(v) { PluginSearch.__f_SPLITTER = v; PluginSearch.__f_SPLITTER_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (PluginSearch.__clinitDone) return;
    PluginSearch.__clinitDone = true;
  }

  static search(searchablePlugins, query) {
    PluginSearch.__clinit();
    return searchablePlugins.stream().filter((plugin) => Text.matchesSearchTerms(PluginSearch.SPLITTER.split(query.toLowerCase()), plugin.getKeywords())).sorted(PluginSearch.comparator(query)).collect(Collectors.toList());
  }

  static comparator(query) {
    PluginSearch.__clinit();
    if (StringUtils.isBlank(query))
    {
      return Comparator.comparing(__mref(SearchablePlugin, "isPinned"), Comparator.reverseOrder()).thenComparing(__mref(SearchablePlugin, "getSearchableName"));
    }
    let queryPieces = PluginSearch.SPLITTER.split(query.toLowerCase());
    return Comparator.comparing(__mref(SearchablePlugin, "isPinned")).thenComparing((sp) => __eqIgnoreCase(query, sp.getSearchableName())).thenComparing((sp) => PluginSearch.stream(queryPieces).anyMatch((queryPiece) => PluginSearch.stream(PluginSearch.SPLITTER.split(sp.getSearchableName().toLowerCase())).anyMatch((namePiece) => namePiece.startsWith(queryPiece)))).thenComparing((sp) => PluginSearch.stream(queryPieces).allMatch((queryPiece) => PluginSearch.stream(PluginSearch.SPLITTER.split(sp.getSearchableName().toLowerCase())).anyMatch((namePiece) => namePiece.contains(queryPiece)))).thenComparingInt(__mref(SearchablePlugin, "installs")).reversed().thenComparing(__mref(SearchablePlugin, "getSearchableName"));
  }

  static stream(iterable) {
    PluginSearch.__clinit();
    return StreamSupport.stream(iterable.spliterator(), false);
  }

}

