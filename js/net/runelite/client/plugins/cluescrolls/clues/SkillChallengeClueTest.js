import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { SkillChallengeClue } from './SkillChallengeClue.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { ItemRequirement } from './item/ItemRequirement.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class SkillChallengeClueTest {
  static __clinitDone = false;
  static __clinit() {
    if (SkillChallengeClueTest.__clinitDone) return;
    SkillChallengeClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(SkillChallengeClue.forText("", ""));
  }

  itemRequirementsCreateABarrowsTeleportTablet() {
    let clueText = "Create a Barrows teleport tablet.";
    let barrowsClue = SkillChallengeClue.forText(clueText.toLowerCase(), clueText.toLowerCase());
    let requirements = barrowsClue.getItemRequirements();
    assertEquals(4, requirements.length);
    let darkEssenceBlock = requirements[0];
    let bloodRune = requirements[1];
    let lawRune = requirements[2];
    let soulRune = requirements[3];
    assertTrue("Dark Essence Block", darkEssenceBlock.fulfilledBy(ItemID.ARCEUUS_ESSENCE_BLOCK_DARK));
    assertTrue("Blood Rune x1", bloodRune.fulfilledBy(ItemID.BLOODRUNE));
    assertTrue("Law Rune x2", lawRune.fulfilledBy(ItemID.LAWRUNE));
    assertTrue("Soul Rune x2", soulRune.fulfilledBy(ItemID.SOULRUNE));
  }

}

