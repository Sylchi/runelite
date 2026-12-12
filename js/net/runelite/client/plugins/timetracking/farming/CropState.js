import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { Color } from '../../../../../../../tools/runtime/java/awt/Color.js';

export class CropState {
  static HARVESTABLE = Object.assign(new CropState(), { __enumName: "HARVESTABLE" });
  static GROWING = Object.assign(new CropState(), { __enumName: "GROWING" });
  static DISEASED = Object.assign(new CropState(), { __enumName: "DISEASED" });
  static DEAD = Object.assign(new CropState(), { __enumName: "DEAD" });
  static EMPTY = Object.assign(new CropState(), { __enumName: "EMPTY" });
  static FILLING = Object.assign(new CropState(), { __enumName: "FILLING" });
  name() { return this.__enumName; }
  static values() { return [CropState.HARVESTABLE, CropState.GROWING, CropState.DISEASED, CropState.DEAD, CropState.EMPTY, CropState.FILLING]; }

  color;

  getColor() {
    return this.color;
  }

  setColor(v) {
    this.color = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (CropState.__clinitDone) return;
    CropState.__clinitDone = true;
  }

}

