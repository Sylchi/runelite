import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class UIScalingMode {
  static NEAREST = Object.assign(new UIScalingMode(), { __enumName: "NEAREST" });
  static LINEAR = Object.assign(new UIScalingMode(), { __enumName: "LINEAR" });
  static MITCHELL = Object.assign(new UIScalingMode(), { __enumName: "MITCHELL" });
  static CATMULL_ROM = Object.assign(new UIScalingMode(), { __enumName: "CATMULL_ROM" });
  static XBR = Object.assign(new UIScalingMode(), { __enumName: "XBR" });
  static HYBRID = Object.assign(new UIScalingMode(), { __enumName: "HYBRID" });
  name() { return this.__enumName; }
  static values() { return [UIScalingMode.NEAREST, UIScalingMode.LINEAR, UIScalingMode.MITCHELL, UIScalingMode.CATMULL_ROM, UIScalingMode.XBR, UIScalingMode.HYBRID]; }

  name;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (UIScalingMode.__clinitDone) return;
    UIScalingMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

