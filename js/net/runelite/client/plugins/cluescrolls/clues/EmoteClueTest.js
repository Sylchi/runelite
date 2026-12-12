import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { EmoteClue } from './EmoteClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Item } from '../../../../api/Item.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ItemRequirement } from './item/ItemRequirement.js';
import { assertTrue } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';

export class EmoteClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (EmoteClueTest.__clinitDone) return;
    EmoteClueTest.__clinitDone = true;
  }

  item(id) {
    return new Item(id, 1);
  }

  forTextEmptyString() {
    assertNull(EmoteClue.forText(""));
  }

  uniqueIds() {
    let cluesWithIds = EmoteClue.CLUES.stream().filter((clue) => {
      let itemId = clue.getItemId();
      return ((itemId != ItemID.TRAIL_CLUE_MASTER) && (itemId != ItemID.TRAIL_CLUE_BEGINNER));
}).collect(Collectors.toUnmodifiableSet());
    let clueIds = cluesWithIds.stream().mapToInt(__mref(EmoteClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(cluesWithIds.size(), clueIds.size());
  }

  itemRequirementsFullBarrowsSetNonDegraged() {
    let barrowsClue = EmoteClue.forText("Do a jig at the barrows chest. Beware of double agents! Equip any full barrows set.");
    let requirements = barrowsClue.getItemRequirements();
    assertEquals(1, requirements.length);
    let fullBarrowsSetRequirement = requirements[0];
    assertTrue("Full Ahrim set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_AHRIM_WEAPON), this.item(ItemID.BARROWS_AHRIM_HEAD), this.item(ItemID.BARROWS_AHRIM_BODY), this.item(ItemID.BARROWS_AHRIM_LEGS)]));
    assertTrue("Full Dharok set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_DHAROK_WEAPON), this.item(ItemID.BARROWS_DHAROK_HEAD), this.item(ItemID.BARROWS_DHAROK_BODY), this.item(ItemID.BARROWS_DHAROK_LEGS)]));
    assertTrue("Full Guthan set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_GUTHAN_WEAPON), this.item(ItemID.BARROWS_GUTHAN_HEAD), this.item(ItemID.BARROWS_GUTHAN_BODY), this.item(ItemID.BARROWS_GUTHAN_LEGS)]));
    assertTrue("Full Karil set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_KARIL_WEAPON), this.item(ItemID.BARROWS_KARIL_HEAD), this.item(ItemID.BARROWS_KARIL_BODY), this.item(ItemID.BARROWS_KARIL_LEGS)]));
    assertTrue("Full Torag set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_TORAG_WEAPON), this.item(ItemID.BARROWS_TORAG_HEAD), this.item(ItemID.BARROWS_TORAG_BODY), this.item(ItemID.BARROWS_TORAG_LEGS)]));
    assertTrue("Full Verac set, nondegraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_VERAC_WEAPON), this.item(ItemID.BARROWS_VERAC_HEAD), this.item(ItemID.BARROWS_VERAC_BODY), this.item(ItemID.BARROWS_VERAC_LEGS)]));
  }

  itemRequirementsFullBarrowsSetDegraded() {
    let barrowsClue = EmoteClue.forText("Do a jig at the barrows chest. Beware of double agents! Equip any full barrows set.");
    let requirements = barrowsClue.getItemRequirements();
    assertEquals(1, requirements.length);
    let fullBarrowsSetRequirement = requirements[0];
    assertTrue("Full Ahrim set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_AHRIM_WEAPON_50), this.item(ItemID.BARROWS_AHRIM_HEAD_50), this.item(ItemID.BARROWS_AHRIM_BODY_50), this.item(ItemID.BARROWS_AHRIM_LEGS_50)]));
    assertTrue("Full Dharok set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_DHAROK_WEAPON_50), this.item(ItemID.BARROWS_DHAROK_HEAD_50), this.item(ItemID.BARROWS_DHAROK_BODY_50), this.item(ItemID.BARROWS_DHAROK_LEGS_50)]));
    assertTrue("Full Guthan set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_GUTHAN_WEAPON_50), this.item(ItemID.BARROWS_GUTHAN_HEAD_50), this.item(ItemID.BARROWS_GUTHAN_BODY_50), this.item(ItemID.BARROWS_GUTHAN_LEGS_50)]));
    assertTrue("Full Karil set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_KARIL_WEAPON_50), this.item(ItemID.BARROWS_KARIL_HEAD_50), this.item(ItemID.BARROWS_KARIL_BODY_50), this.item(ItemID.BARROWS_KARIL_LEGS_50)]));
    assertTrue("Full Torag set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_TORAG_WEAPON_50), this.item(ItemID.BARROWS_TORAG_HEAD_50), this.item(ItemID.BARROWS_TORAG_BODY_50), this.item(ItemID.BARROWS_TORAG_LEGS_50)]));
    assertTrue("Full Verac set, degraded", fullBarrowsSetRequirement.fulfilledBy([this.item(ItemID.BARROWS_VERAC_WEAPON_50), this.item(ItemID.BARROWS_VERAC_HEAD_50), this.item(ItemID.BARROWS_VERAC_BODY_50), this.item(ItemID.BARROWS_VERAC_LEGS_50)]));
  }

  itemRequirementsCombatBraceletAllTypes() {
    let slayerTowerClue = EmoteClue.forText("Headbang at the top of Slayer Tower. Equip a seercull, a combat bracelet and helm of Neitiznot.");
    let requirements = slayerTowerClue.getItemRequirements();
    assertEquals(3, requirements.length);
    let combatBraceletRequirement = requirements[1];
    assertTrue("Combat Bracelet", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT));
    assertTrue("Combat Bracelet (1)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_1));
    assertTrue("Combat Bracelet (2)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_2));
    assertTrue("Combat Bracelet (3)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_3));
    assertTrue("Combat Bracelet (4)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_4));
    assertTrue("Combat Bracelet (5)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_5));
    assertTrue("Combat Bracelet (6)", combatBraceletRequirement.fulfilledBy(ItemID.JEWL_BRACELET_OF_COMBAT_6));
  }

}

