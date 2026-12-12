import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class BarrowsBrothers {
  static AHRIM = Object.assign(new BarrowsBrothers(), { __enumName: "AHRIM" });
  static DHAROK = Object.assign(new BarrowsBrothers(), { __enumName: "DHAROK" });
  static GUTHAN = Object.assign(new BarrowsBrothers(), { __enumName: "GUTHAN" });
  static KARIL = Object.assign(new BarrowsBrothers(), { __enumName: "KARIL" });
  static TORAG = Object.assign(new BarrowsBrothers(), { __enumName: "TORAG" });
  static VERAC = Object.assign(new BarrowsBrothers(), { __enumName: "VERAC" });
  name() { return this.__enumName; }
  static values() { return [BarrowsBrothers.AHRIM, BarrowsBrothers.DHAROK, BarrowsBrothers.GUTHAN, BarrowsBrothers.KARIL, BarrowsBrothers.TORAG, BarrowsBrothers.VERAC]; }

  name;
  location;
  killedVarbit = 0;

  getName() {
    return this.name;
  }

  setName(v) {
    this.name = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  getKilledVarbit() {
    return this.killedVarbit;
  }

  setKilledVarbit(v) {
    this.killedVarbit = v;
  }

  static __fieldAnns = {
    killedVarbit: { type: "int", anns: ["Getter(onMethod_={@Varbit})"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (BarrowsBrothers.__clinitDone) return;
    BarrowsBrothers.__clinitDone = true;
  }

}

