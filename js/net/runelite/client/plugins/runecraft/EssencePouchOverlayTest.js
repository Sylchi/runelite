import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Random } from '../../../../../../tools/runtime/java/util/Random.js';
import { System } from '../../../../../../tools/runtime/java/lang/System.js';

export class EssencePouchOverlayTest {
  static __clinitDone = false;
  static __clinit() {
    if (EssencePouchOverlayTest.__clinitDone) return;
    EssencePouchOverlayTest.__clinitDone = true;
  }

  empiricalPercentile() {
    let trials = new Int32Array(10000);
    let random = new Random(1234);
    for (let i = 1; (i <= 300); (i++))
    {
      for (let j = 0; (j < trials.length); (j++))
      {
        (trials[j] += random.nextInt(4));
      }
      Arrays.sort(trials);
      let pct = trials[(Math.trunc((trials.length * 99) / 100))];
      System.out.println(((pct + "\t") + i));
    }
  }

}

