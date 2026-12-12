import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { AnagramClue } from './AnagramClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../../api/Client.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { assertArrayEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertSame } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AnagramClueTest {
  plugin;
  client;

  static __fieldAnns = {
    plugin: { type: "ClueScrollPlugin", anns: ["Mock"], ctor: () => ClueScrollPlugin },
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (AnagramClueTest.__clinitDone) return;
    AnagramClueTest.__clinitDone = true;
  }

  before() {
    when(this.plugin.getClient()).thenReturn(this.client);
  }

  forTextEmptyString() {
    assertNull(AnagramClue.forText(this.plugin, ""));
  }

  uniqueIds() {
    let cluesWithIds = AnagramClue.CLUES.stream().filter((clue) => {
      let clueId = clue.getItemId();
      return (((clueId != (-1)) && (clueId != ItemID.TRAIL_CLUE_MASTER)) && (clueId != ItemID.TRAIL_CLUE_BEGINNER));
}).collect(Collectors.toUnmodifiableSet());
    let clueIds = cluesWithIds.stream().mapToInt(__mref(AnagramClue, "getItemId")).boxed().collect(Collectors.toSet());
    assertEquals(cluesWithIds.size(), clueIds.size());
  }

  countLumbridgeGravestones() {
    when(this.client.getVarbitValue(VarbitID.HW17_JARVIS_DEAD)).thenReturn(0, 1, 2, 3);
    let clue = AnagramClue.forText(this.plugin, "How many gravestones are in the church graveyard?");
    (clue != null);
    assertEquals("19", clue.getAnswer(this.plugin));
    assertEquals("20", clue.getAnswer(this.plugin));
    assertEquals("19", clue.getAnswer(this.plugin));
    assertEquals("19", clue.getAnswer(this.plugin));
  }

  nieveSteve() {
    when(this.client.getVarbitValue(VarbitID.MM2_SLAYER_MASTER)).thenReturn(0);
    let clue1 = AnagramClue.forText(this.plugin, (AnagramClue.ANAGRAM_TEXT + "I EVEN"));
    assertArrayEquals(["Nieve"], clue1.getNpcs(this.plugin));
    when(this.client.getVarbitValue(VarbitID.MM2_SLAYER_MASTER)).thenReturn(1);
    let clue2 = AnagramClue.forText(this.plugin, (AnagramClue.ANAGRAM_TEXT + "VESTE"));
    assertArrayEquals(["Steve"], clue2.getNpcs(this.plugin));
    assertSame(clue1, clue2);
  }

}

