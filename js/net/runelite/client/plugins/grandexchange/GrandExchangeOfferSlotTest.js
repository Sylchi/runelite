import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { GrandExchangeOfferSlot } from './GrandExchangeOfferSlot.js';
import { GrandExchangePlugin } from './GrandExchangePlugin.js';
import { GrandExchangeOffer } from '../../../api/GrandExchangeOffer.js';
import { GrandExchangeOfferState } from '../../../api/GrandExchangeOfferState.js';
import { ItemComposition } from '../../../api/ItemComposition.js';
import { AsyncBufferedImage } from '../../util/AsyncBufferedImage.js';
import { mock } from '../../../../../../tools/runtime/org/mockito/Mockito.js';
import { when } from '../../../../../../tools/runtime/org/mockito/Mockito.js';

export class GrandExchangeOfferSlotTest {
  offer;

  static __fieldAnns = {
    offer: { type: "GrandExchangeOffer", anns: ["Mock"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (GrandExchangeOfferSlotTest.__clinitDone) return;
    GrandExchangeOfferSlotTest.__clinitDone = true;
  }

  testUpdateOffer() {
    when(this.offer.getState()).thenReturn(GrandExchangeOfferState.CANCELLED_BUY);
    let offerSlot = new GrandExchangeOfferSlot(mock((GrandExchangePlugin).class));
    offerSlot.updateOffer(mock((ItemComposition).class), mock((AsyncBufferedImage).class), this.offer);
  }

}

