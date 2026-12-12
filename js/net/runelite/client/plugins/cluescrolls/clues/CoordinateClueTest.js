import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CoordinateClue } from './CoordinateClue.js';
import { Enemy } from './Enemy.js';
import { Collectors } from '../../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { Client } from '../../../../api/Client.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { ItemID } from '../../../../api/gameval/ItemID.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { assertEquals } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertFalse } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertTrue } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';

export class CoordinateClueTest {
  plugin;
  client;

  static __fieldAnns = {
    plugin: { type: "ClueScrollPlugin", anns: ["Mock"], ctor: () => ClueScrollPlugin },
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (CoordinateClueTest.__clinitDone) return;
    CoordinateClueTest.__clinitDone = true;
  }

  testDuplicateCoordinates() {
    CoordinateClue.builder().build();
  }

  uniqueIds() {
    let cluesWithIds = CoordinateClue.CLUES.values().stream().filter((clue) => (clue.getItemId() != ItemID.TRAIL_CLUE_MASTER)).collect(Collectors.toUnmodifiableSet());
    let clueIds = cluesWithIds.stream().mapToInt(__mref(CoordinateClue, "getItemId")).boxed().collect(Collectors.toUnmodifiableSet());
    assertEquals(cluesWithIds.size(), clueIds.size());
  }

  testRequiresLight() {
    let clueWithFirepit = CoordinateClue.forLocation(new WorldPoint(3830, 3060, 0));
    let clueWithoutFirepit = CoordinateClue.forLocation(new WorldPoint(2217, 3092, 0));
    assertTrue(clueWithFirepit.isRequiresLight());
    assertFalse(clueWithoutFirepit.isRequiresLight());
  }

  testIsleOfSoulsNpcs() {
    for (const clue of CoordinateClue.CLUES.values())
    {
      let enemy = clue.getEnemy();
      if ((!((enemy == Enemy.ARMADYLEAN_GUARD) || (enemy == Enemy.BANDOSIAN_GUARD))))
      {
        continue;
      }
      assertTrue(("Armadylean guard-only and Bandosian guard-only clues only occur on the Isle of Souls; the following entry must be corrected:\n" + clue), clue.getDirections(this.plugin).contains("Isle of Souls"));
    }
  }

  testResourceAreaCosts() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_ELITE_COMPLETE)).thenReturn(1, 0, 0, 0, 0);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_HARD_COMPLETE)).thenReturn(1, 0, 0, 0);
    when(this.client.getVarbitValue(VarbitID.WILDERNESS_DIARY_MEDIUM_COMPLETE)).thenReturn(1, 0, 0);
    let clue = CoordinateClue.forLocation(new WorldPoint(3188, 3933, 0));
    (clue != null);
    assertFalse(clue.getDirections(this.plugin).contains("entry fee"));
    assertTrue(clue.getDirections(this.plugin).contains("An entry fee of 3,750 coins is required."));
    assertTrue(clue.getDirections(this.plugin).contains("An entry fee of 6,000 coins is required."));
    assertTrue(clue.getDirections(this.plugin).contains("An entry fee of 7,500 coins is required."));
    assertTrue(clue.getDirections(this.plugin).contains("An entry fee of 7,500 coins is required."));
  }

  testHardwoodGroveCost() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.KARAMJA_DIARY_ELITE_COMPLETE)).thenReturn(1, 0);
    let clue = CoordinateClue.forLocation(new WorldPoint(2820, 3078, 0));
    (clue != null);
    assertFalse(clue.getDirections(this.plugin).contains("entry fee"));
    assertTrue(clue.getDirections(this.plugin).contains("100 trading sticks"));
  }

}

