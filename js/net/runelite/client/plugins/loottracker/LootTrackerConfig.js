import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { LootTrackerPriceType } from './LootTrackerPriceType.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LootTrackerConfig extends Config {
  GROUP = "loottracker";
  ignored = "ignored";

  static __fieldAnns = {
    ignored: { type: "String", anns: ["ConfigSection(name=Ignored entries,description=The ignored items and sources.,position=-2,closedByDefault=true)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerConfig.__clinitDone) return;
    LootTrackerConfig.__clinitDone = true;
  }

  getIgnoredItems() {
    return "";
  }

  setIgnoredItems(key) {
  }

  priceType() {
    return LootTrackerPriceType.GRAND_EXCHANGE;
  }

  showPriceType() {
    return false;
  }

  rememberLoot() {
    return true;
  }

  getIgnoredEvents() {
    return "";
  }

  setIgnoredEvents(key) {
  }

  npcKillChatMessage() {
    return false;
  }

  pvpKillChatMessage() {
    return false;
  }

  showRaidsLootValue() {
    return true;
  }

}

