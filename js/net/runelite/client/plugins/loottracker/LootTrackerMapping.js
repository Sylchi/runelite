import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ImmutableMap } from '../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class LootTrackerMapping {
  static CLUE_SCROLL_BEGINNER = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_BEGINNER" });
  static CLUE_SCROLL_EASY = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_EASY" });
  static CLUE_SCROLL_MEDIUM = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_MEDIUM" });
  static CLUE_SCROLL_HARD = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_HARD" });
  static CLUE_SCROLL_ELITE = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_ELITE" });
  static CLUE_SCROLL_MASTER = Object.assign(new LootTrackerMapping(), { __enumName: "CLUE_SCROLL_MASTER" });
  name() { return this.__enumName; }
  static values() { return [LootTrackerMapping.CLUE_SCROLL_BEGINNER, LootTrackerMapping.CLUE_SCROLL_EASY, LootTrackerMapping.CLUE_SCROLL_MEDIUM, LootTrackerMapping.CLUE_SCROLL_HARD, LootTrackerMapping.CLUE_SCROLL_ELITE, LootTrackerMapping.CLUE_SCROLL_MASTER]; }

  name;
  baseId = 0;
  static MAPPINGS;

  constructor(a0, a1) {
    this.name = a0;
    this.baseId = a1;
  }

  static __clinitDone = false;
  static __clinit() {
    if (LootTrackerMapping.__clinitDone) return;
    LootTrackerMapping.__clinitDone = true;
    let map = ImmutableMap.builder();
    for (const mapping of values())
    {
      map.put(mapping.name, mapping.baseId);
    }
    (LootTrackerMapping.MAPPINGS = map.build());
  }

  static map(itemId, name) {
    LootTrackerMapping.__clinit();
    return LootTrackerMapping.MAPPINGS.getOrDefault(name, itemId);
  }

}

