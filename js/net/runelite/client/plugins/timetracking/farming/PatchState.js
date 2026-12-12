import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { CropState } from './CropState.js';
import { Produce } from './Produce.js';

export class PatchState {
  produce;
  cropState;
  stage = 0;

  static __clinitDone = false;
  static __clinit() {
    if (PatchState.__clinitDone) return;
    PatchState.__clinitDone = true;
  }

  getStages() {
    return (((this.cropState == CropState.HARVESTABLE) || (this.cropState == CropState.FILLING)) ? this.produce.getHarvestStages() : this.produce.getStages());
  }

  getTickRate() {
    switch (this.cropState) {
      case (typeof HARVESTABLE === 'undefined' ? null : HARVESTABLE):
      case (typeof GROWING === 'undefined' ? null : GROWING):
      default:
    }
  }

}

