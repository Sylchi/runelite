import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CrypticClue } from './CrypticClue.js';
import { HashSet } from '../../../../../../../tools/runtime/java/util/HashSet.js';
import { Client } from '../../../../api/Client.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNotNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { fail } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';

export class CrypticClueTest {
  plugin;
  client;

  static __fieldAnns = {
    plugin: { type: "ClueScrollPlugin", anns: ["Mock"], ctor: () => ClueScrollPlugin },
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CrypticClueTest.__clinitDone) return;
    CrypticClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(CrypticClue.forText(""));
  }

  uniqueIds() {
    let clueIds = new HashSet();
    for (const clue of CrypticClue.CLUES)
    {
      let clueItemIds = clue.getItemIds();
      if (((clueItemIds.size() == 1) && (clueItemIds.contains(ItemID.TRAIL_CLUE_MASTER) || clueItemIds.contains(ItemID.TRAIL_CLUE_BEGINNER))))
      {
        continue;
      }
      if ((!clueIds.addAll(clue.getItemIds())))
      {
        fail(("Duplicate item ID(s) in clue " + clue));
      }
    }
  }

  forViggoraLocations() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.SECRET_GHOST_RANDOMISER)).thenReturn(0, 1, 2, 3, 4);
    let clue = CrypticClue.forText("Come brave adventurer, your sense is on fire. If you talk to me, it's an old god you desire.");
    (clue != null);
    assertNull(clue.getLocation(this.plugin));
    assertNotNull(clue.getLocation(this.plugin));
    assertNotNull(clue.getLocation(this.plugin));
    assertNotNull(clue.getLocation(this.plugin));
    assertNull(clue.getLocation(this.plugin));
  }

  forResourceAreaCosts() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_ELITE_COMPLETE)).thenReturn(1, 0, 0, 0, 0);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_HARD_COMPLETE)).thenReturn(1, 0, 0, 0);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_MEDIUM_COMPLETE)).thenReturn(1, 0, 0);
    let clue = CrypticClue.forText("One of several rhyming brothers, in business attire with an obsession for paper work.");
    (clue != null);
    assertFalse(clue.getSolution(this.plugin).contains("entry fee"));
    assertTrue(clue.getSolution(this.plugin).contains("An entry fee of 3,750 coins is required."));
    assertTrue(clue.getSolution(this.plugin).contains("An entry fee of 6,000 coins is required."));
    assertTrue(clue.getSolution(this.plugin).contains("An entry fee of 7,500 coins is required."));
    assertTrue(clue.getSolution(this.plugin).contains("An entry fee of 7,500 coins is required."));
  }

  testBurthorpeSlayerMaster() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.WGS_HERO_PART_1_VIS)).thenReturn(0, 1, 2);
    let clue = CrypticClue.forText("Talk to the Slayer Master in Burthorpe.");
    (clue != null);
    assertEquals("Turael", clue.getNpc(this.plugin));
    assertEquals("Aya", clue.getNpc(this.plugin));
    assertEquals("Aya", clue.getNpc(this.plugin));
  }

}

