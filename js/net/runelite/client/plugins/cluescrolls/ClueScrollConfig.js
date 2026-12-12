import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ClueScrollConfig extends Config {
  GROUP = "cluescroll";

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (ClueScrollConfig.__clinitDone) return;
    ClueScrollConfig.__clinitDone = true;
  }

  displayHintArrows() {
    return true;
  }

  identify() {
    return IdentificationMode.ON_READ;
  }

}


export class IdentificationMode {
  static ON_READ = Object.assign(new IdentificationMode(), { __enumName: "ON_READ" });
  static IF_INACTIVE = Object.assign(new IdentificationMode(), { __enumName: "IF_INACTIVE" });
  static ON_PICKUP = Object.assign(new IdentificationMode(), { __enumName: "ON_PICKUP" });
  name() { return this.__enumName; }
  static values() { return [IdentificationMode.ON_READ, IdentificationMode.IF_INACTIVE, IdentificationMode.ON_PICKUP]; }

  static __clinitDone = false;
  static __clinit() {
    if (IdentificationMode.__clinitDone) return;
    IdentificationMode.__clinitDone = true;
  }

}

