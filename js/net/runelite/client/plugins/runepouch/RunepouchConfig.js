import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { Config } from '../../config/Config.js';

export class RunepouchConfig extends Config {
  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RunepouchConfig.__clinitDone) return;
    RunepouchConfig.__clinitDone = true;
  }

  fontColor() {
    return Color.yellow;
  }

  runePouchOverlayMode() {
    return RunepouchOverlayMode.BOTH;
  }

}


export class RunepouchOverlayMode {
  static INVENTORY = Object.assign(new RunepouchOverlayMode(), { __enumName: "INVENTORY" });
  static MOUSE_HOVER = Object.assign(new RunepouchOverlayMode(), { __enumName: "MOUSE_HOVER" });
  static BOTH = Object.assign(new RunepouchOverlayMode(), { __enumName: "BOTH" });
  name() { return this.__enumName; }
  static values() { return [RunepouchOverlayMode.INVENTORY, RunepouchOverlayMode.MOUSE_HOVER, RunepouchOverlayMode.BOTH]; }

  static __clinitDone = false;
  static __clinit() {
    if (RunepouchOverlayMode.__clinitDone) return;
    RunepouchOverlayMode.__clinitDone = true;
  }

}

