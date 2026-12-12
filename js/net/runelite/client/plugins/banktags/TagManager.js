import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Strings } from '../../../../../../tools/runtime/com/google/common/base/Strings.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { HashMap } from '../../../../../../tools/runtime/java/util/HashMap.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { ConfigManager } from '../../config/ConfigManager.js';
import { ItemManager } from '../../game/ItemManager.js';
import { ItemVariationMapping } from '../../game/ItemVariationMapping.js';
import { CONFIG_GROUP } from './BankTagsPlugin.js';
import { ITEM_KEY_PREFIX } from './BankTagsPlugin.js';
import { TAG_HIDDEN_PREFIX } from './BankTagsPlugin.js';
import { Text } from '../../util/Text.js';
import { Boolean } from '../../../../../../tools/runtime/java/lang/Boolean.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { BankTag } from './BankTag.js';

export class TagManager {
  configManager;
  itemManager;
  customTags = new HashMap();

  static __ctorParams = {
    2: [{ type: "ItemManager", ctor: () => ItemManager }, { type: "ConfigManager", ctor: () => ConfigManager }],
  };

  constructor(itemManager, configManager) {
    (this.itemManager = itemManager);
    (this.configManager = configManager);
  }

  static __clinitDone = false;
  static __clinit() {
    if (TagManager.__clinitDone) return;
    TagManager.__clinitDone = true;
  }

  getTagString(itemId, variation) {
    (itemId = this.getItemId(itemId, variation));
    let config = this.configManager.getConfiguration(CONFIG_GROUP, (ITEM_KEY_PREFIX + itemId));
    if ((config == null))
    {
      return "";
    }
    return config;
  }

  getTags(itemId, variation) {
    return new LinkedHashSet(Text.fromCSV(this.getTagString(itemId, variation).toLowerCase()));
  }

  setTagString(itemId, tags, variation) {
    (itemId = this.getItemId(itemId, variation));
    if (Strings.isNullOrEmpty(tags))
    {
      this.configManager.unsetConfiguration(CONFIG_GROUP, (ITEM_KEY_PREFIX + itemId));
    }
    else
    {
      this.configManager.setConfiguration(CONFIG_GROUP, (ITEM_KEY_PREFIX + itemId), tags);
    }
  }

  addTags(itemId, t, variation) {
    let tags = this.getTags(itemId, variation);
    if (tags.addAll(t))
    {
      this.setTags(itemId, tags, variation);
    }
  }

  addTag(itemId, tag, variation) {
    let tags = this.getTags(itemId, variation);
    if (tags.add(Text.standardize(tag)))
    {
      this.setTags(itemId, tags, variation);
    }
  }

  setTags(itemId, tags, variation) {
    this.setTagString(itemId, Text.toCSV(tags), variation);
  }

  findTag(...__args) {
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string') return this.findTag$2(...__args);
    }
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.findTag$1(...__args);
    }
  }

  findTag$2(itemId, search) {
    let tags = this.getTags(itemId, false);
    tags.addAll(this.getTags(itemId, true));
    return tags.stream().anyMatch((tag) => tag.startsWith(Text.standardize(search)));
  }

  findTag$1(name) {
    return this.customTags.get_(name);
  }

  getItemsForTag(tag) {
    let prefix = ((CONFIG_GROUP + ".") + ITEM_KEY_PREFIX);
    return this.configManager.getConfigurationKeys(prefix).stream().map((item) => Integer.parseInt(item.replace(prefix, ""))).filter((item) => (this.getTags(item, false).contains(tag) || this.getTags(item, true).contains(tag))).collect(Collectors.toList());
  }

  removeTag(...__args) {
    if (__args.length === 1) {
      if (typeof __args[0] === 'string') return this.removeTag$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && typeof __args[1] === 'string') return this.removeTag$2(...__args);
    }
  }

  removeTag$1(tag) {
    let prefix = ((CONFIG_GROUP + ".") + ITEM_KEY_PREFIX);
    this.configManager.getConfigurationKeys(prefix).forEach((item) => {
      let id = Integer.parseInt(item.replace(prefix, ""));
      this.removeTag(id, tag);
});
    this.setHidden(tag, false);
  }

  removeTag$2(itemId, tag) {
    let tags = this.getTags(itemId, false);
    if (tags.remove(Text.standardize(tag)))
    {
      this.setTags(itemId, tags, false);
    }
    (tags = this.getTags(itemId, true));
    if (tags.remove(Text.standardize(tag)))
    {
      this.setTags(itemId, tags, true);
    }
  }

  renameTag(oldTag, newTag) {
    let items = this.getItemsForTag(Text.standardize(oldTag));
    items.forEach((id) => {
      let tags = this.getTags(id, (id < 0));
      tags.remove(Text.standardize(oldTag));
      tags.add(Text.standardize(newTag));
      this.setTags(id, tags, (id < 0));
});
  }

  isHidden(tag) {
    return __eq(Boolean.TRUE, this.configManager.getConfiguration(CONFIG_GROUP, (TAG_HIDDEN_PREFIX + Text.standardize(tag)), (Boolean).class));
  }

  setHidden(tag, hidden) {
    if (hidden)
    {
      this.configManager.setConfiguration(CONFIG_GROUP, (TAG_HIDDEN_PREFIX + Text.standardize(tag)), true);
    }
    else
    {
      this.configManager.unsetConfiguration(CONFIG_GROUP, (TAG_HIDDEN_PREFIX + Text.standardize(tag)));
    }
  }

  getItemId(itemId, variation) {
    (itemId = Math.abs(itemId));
    (itemId = this.itemManager.canonicalize(itemId));
    if (variation)
    {
      (itemId = (ItemVariationMapping.map(itemId) * (-1)));
    }
    return itemId;
  }

  registerTag(name, tag) {
    this.customTags.put(name, tag);
  }

  unregisterTag(name) {
    this.customTags.remove(name);
  }

}

