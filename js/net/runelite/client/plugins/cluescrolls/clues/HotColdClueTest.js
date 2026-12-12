import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { HotColdClue } from './HotColdClue.js';
import { assertFalse } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class HotColdClueTest {
  static __f_BEGINNER_CLUE_TEXT_done = false;
  static get BEGINNER_CLUE_TEXT() {
    if (!HotColdClueTest.__f_BEGINNER_CLUE_TEXT_done) { HotColdClueTest.__f_BEGINNER_CLUE_TEXT_done = true; HotColdClueTest.__f_BEGINNER_CLUE_TEXT = "Buried beneath the ground, who knows where it's found. Lucky for you, A man called Reldo may have a clue."; }
    return HotColdClueTest.__f_BEGINNER_CLUE_TEXT;
  }
  static set BEGINNER_CLUE_TEXT(v) { HotColdClueTest.__f_BEGINNER_CLUE_TEXT = v; HotColdClueTest.__f_BEGINNER_CLUE_TEXT_done = true; }
  static __f_MASTER_CLUE_TEXT_done = false;
  static get MASTER_CLUE_TEXT() {
    if (!HotColdClueTest.__f_MASTER_CLUE_TEXT_done) { HotColdClueTest.__f_MASTER_CLUE_TEXT_done = true; HotColdClueTest.__f_MASTER_CLUE_TEXT = "Buried beneath the ground, who knows where it's found. Lucky for you, A man called Jorral may have a clue."; }
    return HotColdClueTest.__f_MASTER_CLUE_TEXT;
  }
  static set MASTER_CLUE_TEXT(v) { HotColdClueTest.__f_MASTER_CLUE_TEXT = v; HotColdClueTest.__f_MASTER_CLUE_TEXT_done = true; }
  static __f_LEAGUE_TUTOR_CLUE_TEXT_done = false;
  static get LEAGUE_TUTOR_CLUE_TEXT() {
    if (!HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT_done) { HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT_done = true; HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT = "Buried beneath the ground, who knows where it's found. The League Tutor may have a strange device lying around."; }
    return HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT;
  }
  static set LEAGUE_TUTOR_CLUE_TEXT(v) { HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT = v; HotColdClueTest.__f_LEAGUE_TUTOR_CLUE_TEXT_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (HotColdClueTest.__clinitDone) return;
    HotColdClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(HotColdClue.forText("", 0));
  }

  forTextBeginner() {
    let clue = HotColdClue.forText(HotColdClueTest.BEGINNER_CLUE_TEXT, 0);
    assertNotNull(clue);
    assertTrue(clue.isBeginner());
  }

  forTextMaster() {
    let clue = HotColdClue.forText(HotColdClueTest.MASTER_CLUE_TEXT, 0);
    assertNotNull(clue);
    assertFalse(clue.isBeginner());
  }

  forTextLeagueTutorWithoutItemId() {
    assertNull(HotColdClue.forText(HotColdClueTest.LEAGUE_TUTOR_CLUE_TEXT, 0));
  }

  forTextLeagueTutorBeginnerItemId() {
    let clue = HotColdClue.forText(HotColdClueTest.LEAGUE_TUTOR_CLUE_TEXT, ItemID.TRAIL_CLUE_BEGINNER);
    assertNotNull(clue);
    assertTrue(clue.isBeginner());
  }

  forTextLeagueTutorMasterItemId() {
    let clue = HotColdClue.forText(HotColdClueTest.LEAGUE_TUTOR_CLUE_TEXT, ItemID.TRAIL_CLUE_MASTER);
    assertNotNull(clue);
    assertFalse(clue.isBeginner());
  }

}

