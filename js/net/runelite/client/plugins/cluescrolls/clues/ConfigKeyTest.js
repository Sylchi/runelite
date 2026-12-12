import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { AnagramClue } from './AnagramClue.js';
import { CipherClue } from './CipherClue.js';
import { CoordinateClue } from './CoordinateClue.js';
import { CrypticClue } from './CrypticClue.js';
import { EmoteClue } from './EmoteClue.js';
import { FairyRingClue } from './FairyRingClue.js';
import { FaloTheBardClue } from './FaloTheBardClue.js';
import { MapClue } from './MapClue.js';
import { SkillChallengeClue } from './SkillChallengeClue.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { HashSet } from '../../../../../../../tools/runtime/java/util/HashSet.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { fail } from '../../../../../../../tools/runtime/org/junit/Assert.js';
import { ClueScroll } from './ClueScroll.js';

export class ConfigKeyTest {
  static __clinitDone = false;
  static __clinit() {
    if (ConfigKeyTest.__clinitDone) return;
    ConfigKeyTest.__clinitDone = true;
  }

  testConfigKeyUnique() {
    let allClues = new ArrayList();
    allClues.addAll(FairyRingClue.CLUES);
    allClues.addAll(CoordinateClue.CLUES.values());
    allClues.addAll(CipherClue.CLUES);
    allClues.addAll(CrypticClue.CLUES);
    allClues.addAll(FaloTheBardClue.CLUES);
    allClues.addAll(AnagramClue.CLUES);
    allClues.addAll(MapClue.CLUES);
    allClues.addAll(SkillChallengeClue.CLUES);
    allClues.addAll(EmoteClue.CLUES);
    let seen = new HashSet();
    for (const c of allClues)
    {
      for (const key of c.getConfigKeys())
      {
        if ((!seen.add(key)))
        {
          fail("duplicate clue config key");
        }
      }
    }
  }

}

