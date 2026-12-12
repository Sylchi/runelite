import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AntiAliasingMode {
  static DISABLED = Object.assign(new AntiAliasingMode(), { __enumName: "DISABLED" });
  static MSAA_2 = Object.assign(new AntiAliasingMode(), { __enumName: "MSAA_2" });
  static MSAA_4 = Object.assign(new AntiAliasingMode(), { __enumName: "MSAA_4" });
  static MSAA_8 = Object.assign(new AntiAliasingMode(), { __enumName: "MSAA_8" });
  static MSAA_16 = Object.assign(new AntiAliasingMode(), { __enumName: "MSAA_16" });
  name() { return this.__enumName; }
  static values() { return [AntiAliasingMode.DISABLED, AntiAliasingMode.MSAA_2, AntiAliasingMode.MSAA_4, AntiAliasingMode.MSAA_8, AntiAliasingMode.MSAA_16]; }

  name;
  samples = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getSamples() {
    return this.samples;
  }

  setSamples(v) {
    this.samples = v;
  }

  static __clinitDone = false;
  static __clinit() {
    if (AntiAliasingMode.__clinitDone) return;
    AntiAliasingMode.__clinitDone = true;
  }

  toString() {
    return this.name;
  }

}

