import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { Produce } from './Produce.js';

export class PatchPrediction {
  produce;
  cropState;
  doneEstimate;
  stage = 0;
  stages = 0;

  static __clinitDone = false;
  static __clinit() {
    if (PatchPrediction.__clinitDone) return;
    PatchPrediction.__clinitDone = true;
  }

}

