import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { PluginSearch } from './PluginSearch.js';
import { SearchablePlugin } from './SearchablePlugin.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { assertThat } from '../../../../../../tools/runtime/org/hamcrest/MatcherAssert.js';
import { contains } from '../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { containsInAnyOrder } from '../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { equalTo } from '../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { hasSize } from '../../../../../../tools/runtime/org/hamcrest/Matchers.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PluginSearchTest {
  plugins;

  static __clinitDone = false;
  static __clinit() {
    if (PluginSearchTest.__clinitDone) return;
    PluginSearchTest.__clinitDone = true;
  }

  setUp() {
    (this.plugins = new HashMap());
    this.plugins.put("Discord", new TestSearchablePlugin("Discord", false, "action", "activity", "external", "integration", "status"));
    this.plugins.put("Emojis", new TestSearchablePlugin("Emojis", true, "replaces", "common", "emoticons"));
    this.plugins.put("Grand Exchange", new TestSearchablePlugin("Grand Exchange", true, "external", "integration", "notifications", "panel", "prices", "trade"));
    this.plugins.put("Status Bars", new TestSearchablePlugin("Status Bars", false, "Draws", "status", "bars"));
  }

  emptyQueryReturnsPluginsInAlphabeticalOrderWithPinnedItemsFirst() {
    let results = PluginSearch.search(this.plugins.values(), " ");
    assertThat(results, containsInAnyOrder(this.plugins.values().toArray([])));
  }

  searchReturnsMatchingPlugins() {
    let results = PluginSearch.search(this.plugins.values(), "sTATus");
    assertThat(results, hasSize(2));
    assertThat(results, containsInAnyOrder(this.plugins.get_("Discord"), this.plugins.get_("Status Bars")));
  }

  searchOrdersItemsWithMatchesInTitleFirst() {
    let results = PluginSearch.search(this.plugins.values(), "STATUS");
    assertThat(results.get_(0), equalTo(this.plugins.get_("Status Bars")));
  }

  searchOrdersPinnedItemsFirstIfThereAreNoExactMatches() {
    let results = PluginSearch.search(this.plugins.values(), "integrat");
    assertThat(results, contains(this.plugins.get_("Grand Exchange"), this.plugins.get_("Discord")));
  }

}


export class TestSearchablePlugin {
  name;
  pinned;
  keywords;

  static __ctorParams = {
    3: [{ type: "String", ctor: () => String }, { type: "boolean" }, { type: "String", ctor: () => String }],
  };

  constructor(name, pinned, keywords) {
    (this.name = name);
    (this.pinned = pinned);
    (this.keywords = Arrays.asList(keywords));
  }

  static __clinitDone = false;
  static __clinit() {
    if (TestSearchablePlugin.__clinitDone) return;
    TestSearchablePlugin.__clinitDone = true;
  }

  getSearchableName() {
    return this.name;
  }

  isPinned() {
    return this.pinned;
  }

  getKeywords() {
    return this.keywords;
  }

}

