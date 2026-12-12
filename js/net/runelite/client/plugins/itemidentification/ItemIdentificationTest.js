import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { ItemIdentification } from './ItemIdentification.js';
import { ItemID } from '../../../api/gameval/ItemID.js';
import { assertEquals } from '../../../../../../tools/runtime/org/junit/Assert.js';

export class ItemIdentificationTest {
  static __clinitDone = false;
  static __clinit() {
    if (ItemIdentificationTest.__clinitDone) return;
    ItemIdentificationTest.__clinitDone = true;
  }

  testInit() {
    assertEquals(ItemIdentification.YEW_SEED, ItemIdentification.get_(ItemID.YEW_SEED));
  }

}

