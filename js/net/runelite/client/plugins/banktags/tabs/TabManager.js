import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { TagTab } from './TagTab.js';
import { MoreObjects } from '../../../../../../../tools/runtime/com/google/common/base/MoreObjects.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { Collections } from '../../../../../../../tools/runtime/java/util/Collections.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ConfigManager } from '../../../config/ConfigManager.js';
import { CONFIG_GROUP } from '../BankTagsPlugin.js';
import { TAG_ICON_PREFIX } from '../BankTagsPlugin.js';
import { TAG_TABS_CONFIG } from '../BankTagsPlugin.js';
import { Text } from '../../../util/Text.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class TabManager {
  tabs = new ArrayList();
  configManager;

  static __fieldAnns = {
    tabs: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __ctorParams = {
    1: [{ type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(configManager) {
    (this.configManager = configManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TabManager.__clinitDone) return;
    TabManager.__clinitDone = true;
  }

  add(tagTab) {
    if ((!this.contains(tagTab.getTag())))
    {
      this.tabs.add(tagTab);
    }
  }

  clear() {
    this.tabs.clear();
  }

  find(tag) {
    let first = this.tabs.stream().filter((t) => __eq(t.getTag(), Text.standardize(tag))).findAny();
    return first.orElse(null);
  }

  loadAllTabNames() {
    return Text.fromCSV(MoreObjects.firstNonNull(this.configManager.getConfiguration(CONFIG_GROUP, TAG_TABS_CONFIG), ""));
  }

  load(tag) {
    let tagTab = this.find(tag);
    if ((tagTab == null))
    {
      (tag = Text.standardize(tag));
      let item = this.configManager.getConfiguration(CONFIG_GROUP, (TAG_ICON_PREFIX + tag));
      let itemid = NumberUtils.toInt(item, ItemID.SPADE);
      (tagTab = new TagTab(itemid, tag));
    }
    return tagTab;
  }

  save(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof TagTab) return this.save$1(...__args);
    }
    if (__args.length === 0) {
      return this.save$0(...__args);
    }
  }

  save$1(tab) {
    this.setIcon(tab.getTag(), tab.getIconItemId());
  }

  save$0() {
    let tags = Text.toCSV(this.tabs.stream().map(__mref(TagTab, "getTag")).collect(Collectors.toList()));
    this.configManager.setConfiguration(CONFIG_GROUP, TAG_TABS_CONFIG, tags);
    for (const tab of this.tabs)
    {
      this.save(tab);
    }
  }

  swap(tagToMove, tagDestination) {
    (tagToMove = Text.standardize(tagToMove));
    (tagDestination = Text.standardize(tagDestination));
    if ((this.contains(tagToMove) && this.contains(tagDestination)))
    {
      Collections.swap(this.tabs, this.indexOf(tagToMove), this.indexOf(tagDestination));
    }
  }

  insert(tagToMove, tagDestination) {
    (tagToMove = Text.standardize(tagToMove));
    (tagDestination = Text.standardize(tagDestination));
    if ((this.contains(tagToMove) && this.contains(tagDestination)))
    {
      this.tabs.add(this.indexOf(tagDestination), this.tabs.remove(this.indexOf(tagToMove)));
    }
  }

  remove(tag) {
    let tagTab = this.find(tag);
    if ((tagTab != null))
    {
      this.tabs.remove(tagTab);
      this.removeIcon(tag);
    }
  }

  removeIcon(tag) {
    this.configManager.unsetConfiguration(CONFIG_GROUP, (TAG_ICON_PREFIX + Text.standardize(tag)));
  }

  setIcon(tag, itemId) {
    this.configManager.setConfiguration(CONFIG_GROUP, (TAG_ICON_PREFIX + Text.standardize(tag)), itemId);
  }

  size() {
    return this.tabs.size();
  }

  contains(tag) {
    return this.tabs.stream().anyMatch((t) => __eq(t.getTag(), tag));
  }

  indexOf(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof TagTab) return this.indexOf$1(...__args);
      if (typeof __args[0] === 'string') return this.indexOf$1(...__args);
    }
  }

  indexOf$1(tagTab) {
    return this.tabs.indexOf(tagTab);
  }

  indexOf$1(tag) {
    return this.indexOf(this.find(tag));
  }

}

