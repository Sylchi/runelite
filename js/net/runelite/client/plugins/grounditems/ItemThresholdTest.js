import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemThreshold } from './ItemThreshold.js';
import { Strings } from '../../../../../../tools/runtime/joptsimple/internal/Strings.js';
import { Assert } from '../../../../../../tools/runtime/org/junit/Assert.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ItemThresholdTest {
  static __clinitDone = false;
  static __clinit() {
    if (ItemThresholdTest.__clinitDone) return;
    ItemThresholdTest.__clinitDone = true;
  }

  test() {
    Assert.assertEquals(ItemThreshold.fromName("Dharok's platebody 100"), new ItemThreshold("Dharok's platebody 100", 0, MORE_THAN, false));
    Assert.assertEquals(ItemThreshold.fromName("Dharok's platebody 100<100"), new ItemThreshold("Dharok's platebody 100", 100, LESS_THAN, false));
    Assert.assertEquals(ItemThreshold.fromName("Dharok's platebody > 100"), new ItemThreshold("Dharok's platebody", 100, MORE_THAN, false));
    Assert.assertEquals(ItemThreshold.fromName("Dharok's platebody < 10 0"), new ItemThreshold("Dharok's platebody", 0, MORE_THAN, false));
  }

  testExplosive() {
    let name = (("archer" + Strings.repeat(101, 50000)) + "s ring");
    Assert.assertEquals(ItemThreshold.fromName((name + " < 387")), new ItemThreshold(name, 387, LESS_THAN, false));
  }

}

