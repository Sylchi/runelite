import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class GrandExchangeItems {
  icon;
  name;
  itemId = 0;
  gePrice;
  haPrice = 0;
  geItemLimit = 0;

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeItems.__clinitDone) return;
    GrandExchangeItems.__clinitDone = true;
  }

}

