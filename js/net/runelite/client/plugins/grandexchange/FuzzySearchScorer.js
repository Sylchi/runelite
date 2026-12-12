import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { JaroWinklerDistance } from '../../../../../../tools/runtime/org/apache/commons/text/similarity/JaroWinklerDistance.js';
import { LongestCommonSubsequence } from '../../../../../../tools/runtime/org/apache/commons/text/similarity/LongestCommonSubsequence.js';
import { SimilarityScore } from '../../../../../../tools/runtime/org/apache/commons/text/similarity/SimilarityScore.js';
import { Math } from '../../../../../../tools/runtime/java/lang/Math.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FuzzySearchScorer {
  baseAlgorithm = new JaroWinklerDistance();

  static __clinitDone = false;
  static __clinit() {
    if (FuzzySearchScorer.__clinitDone) return;
    FuzzySearchScorer.__clinitDone = true;
  }

  score(query, itemName) {
    (query = query.toLowerCase().replace(45, 32));
    (itemName = itemName.toLowerCase().replace(45, 32));
    let queryWords = query.split(" ");
    let itemWords = itemName.split(" ");
    let lcsScore = 0;
    for (const queryWord of queryWords)
    {
      for (const itemWord of itemWords)
      {
        let lcsLen = new LongestCommonSubsequence().longestCommonSubsequence(queryWord, itemWord).length;
        (lcsScore = Math.max(lcsScore, (lcsLen / queryWord.length)));
      }
    }
    let proximityScore = (Math.log10((10 * this.baseAlgorithm.apply(query, itemName))) - 0.5);
    return ((lcsScore + proximityScore) - 1);
  }

  comparator(query) {
    return (item) => this.score(query.toLowerCase().replace(45, 32), item.getName().toLowerCase().replace(45, 32));
  }

}

