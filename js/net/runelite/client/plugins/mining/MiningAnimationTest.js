import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { MiningAnimation } from './MiningAnimation.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class MiningAnimationTest {
  static __clinitDone = false;
  static __clinit() {
    if (MiningAnimationTest.__clinitDone) return;
    MiningAnimationTest.__clinitDone = true;
  }

  testInit() {
    for (const anim of MiningAnimation.WAll_ANIMATIONS)
    {
      Assert.assertTrue(MiningAnimation.MINING_ANIMATIONS.contains(anim));
    }
  }

}

