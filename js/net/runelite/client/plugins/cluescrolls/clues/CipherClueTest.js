import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CipherClue } from './CipherClue.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../../api/Client.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';

export class CipherClueTest {
  plugin;
  client;

  static __fieldAnns = {
    plugin: { type: "ClueScrollPlugin", anns: ["Mock"], ctor: () => ClueScrollPlugin },
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CipherClueTest.__clinitDone) return;
    CipherClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(CipherClue.forText(""));
  }

  uniqueIds() {
    let clueIds = CipherClue.CLUES.stream().mapToInt(__mref(CipherClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(CipherClue.CLUES.size(), clueIds.size());
  }

  defaultNpcValue() {
    let clue = CipherClue.forText("The cipher reveals who to speak to next: ESBZOPS QJH QFO");
    (clue != null);
    assertEquals((-1), clue.getNpc());
  }

  elunedLocation() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getIntStack()).thenReturn([1], [0], [2]);
    let clue = CipherClue.forText("The cipher reveals who to speak to next: OVEXON");
    (clue != null);
    assertEquals("Outside Lletya", clue.getArea(this.plugin));
    assertEquals("Outside Lletya", clue.getArea(this.plugin));
    assertEquals("Prifddinas", clue.getArea(this.plugin));
  }

}

