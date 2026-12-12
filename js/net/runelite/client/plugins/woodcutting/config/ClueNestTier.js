import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ImmutableMap } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableMap.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';

export class ClueNestTier {
  static BEGINNER = Object.assign(new ClueNestTier(), { __enumName: "BEGINNER" });
  static EASY = Object.assign(new ClueNestTier(), { __enumName: "EASY" });
  static MEDIUM = Object.assign(new ClueNestTier(), { __enumName: "MEDIUM" });
  static HARD = Object.assign(new ClueNestTier(), { __enumName: "HARD" });
  static ELITE = Object.assign(new ClueNestTier(), { __enumName: "ELITE" });
  static DISABLED = Object.assign(new ClueNestTier(), { __enumName: "DISABLED" });
  name() { return this.__enumName; }
  static values() { return [ClueNestTier.BEGINNER, ClueNestTier.EASY, ClueNestTier.MEDIUM, ClueNestTier.HARD, ClueNestTier.ELITE, ClueNestTier.DISABLED]; }

  static CLUE_NEST_ID_TO_TIER = new ImmutableMap.Builder().put(ItemID.WC_CLUE_NEST_ELITE, ClueNestTier.ELITE).put(ItemID.WC_CLUE_NEST_HARD, ClueNestTier.HARD).put(ItemID.WC_CLUE_NEST_MEDIUM, ClueNestTier.MEDIUM).put(ItemID.WC_CLUE_NEST_EASY, ClueNestTier.EASY).put(ItemID.WC_CLUE_NEST_BEGINNER, ClueNestTier.BEGINNER).build();

  static __clinitDone = false;
  static __clinit() {
    if (ClueNestTier.__clinitDone) return;
    ClueNestTier.__clinitDone = true;
  }

  static getTierFromItem(itemId) {
    ClueNestTier.__clinit();
    return ClueNestTier.CLUE_NEST_ID_TO_TIER.get_(itemId);
  }

}

