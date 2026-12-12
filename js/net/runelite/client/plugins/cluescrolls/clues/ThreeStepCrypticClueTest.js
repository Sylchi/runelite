import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CrypticClue } from './CrypticClue.js';
import { ThreeStepCrypticClue } from './ThreeStepCrypticClue.js';
import { Joiner } from '../../../../../../../tools/runtime/com/google/common/base/Joiner.js';
import { Client } from '../../../../api/Client.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { VarbitID } from '../../../../api/gameval/VarbitID.js';
import { ClueScrollPlugin } from '../ClueScrollPlugin.js';
import { Text } from '../../../util/Text.js';
import { assertNotNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { assertNull } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { when } from '../../../../../../../tools/runtime/org/mockito/Mockito.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class ThreeStepCrypticClueTest {
  plugin;
  client;

  static __fieldAnns = {
    plugin: { type: "ClueScrollPlugin", anns: ["Mock"], ctor: () => ClueScrollPlugin },
    client: { type: "Client", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ThreeStepCrypticClueTest.__clinitDone) return;
    ThreeStepCrypticClueTest.__clinitDone = true;
  }

  forTextEmptyString() {
    assertNull(ThreeStepCrypticClue.forText("", ""));
  }

  nonNullLocations() {
    when(this.plugin.getClient()).thenReturn(this.client);
    when(this.client.getVarbitValue(VarbitID.SECRET_GHOST_RANDOMISER)).thenReturn(1);
    let clueText = Joiner.on("<br><br>").join(CrypticClue.CLUES.stream().map(__mref(CrypticClue, "getText")).toArray());
    let clue = ThreeStepCrypticClue.forText(Text.sanitizeMultilineText(clueText).toLowerCase(), clueText);
    assertNotNull(clue);
    for (const location of clue.getLocations(this.plugin))
    {
      assertNotNull(location);
    }
  }

}

