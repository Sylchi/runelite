import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRingLocation {
  static AIQ = Object.assign(new FairyRingLocation(), { __enumName: "AIQ" });
  static AIR = Object.assign(new FairyRingLocation(), { __enumName: "AIR" });
  static AIS = Object.assign(new FairyRingLocation(), { __enumName: "AIS" });
  static AJP = Object.assign(new FairyRingLocation(), { __enumName: "AJP" });
  static AJR = Object.assign(new FairyRingLocation(), { __enumName: "AJR" });
  static AJS = Object.assign(new FairyRingLocation(), { __enumName: "AJS" });
  static AKP = Object.assign(new FairyRingLocation(), { __enumName: "AKP" });
  static AKQ = Object.assign(new FairyRingLocation(), { __enumName: "AKQ" });
  static AKR = Object.assign(new FairyRingLocation(), { __enumName: "AKR" });
  static AKS = Object.assign(new FairyRingLocation(), { __enumName: "AKS" });
  static ALP = Object.assign(new FairyRingLocation(), { __enumName: "ALP" });
  static ALQ = Object.assign(new FairyRingLocation(), { __enumName: "ALQ" });
  static ALR = Object.assign(new FairyRingLocation(), { __enumName: "ALR" });
  static ALS = Object.assign(new FairyRingLocation(), { __enumName: "ALS" });
  static BIP = Object.assign(new FairyRingLocation(), { __enumName: "BIP" });
  static BIQ = Object.assign(new FairyRingLocation(), { __enumName: "BIQ" });
  static BIS = Object.assign(new FairyRingLocation(), { __enumName: "BIS" });
  static BJP = Object.assign(new FairyRingLocation(), { __enumName: "BJP" });
  static BJS = Object.assign(new FairyRingLocation(), { __enumName: "BJS" });
  static BKP = Object.assign(new FairyRingLocation(), { __enumName: "BKP" });
  static BKR = Object.assign(new FairyRingLocation(), { __enumName: "BKR" });
  static BKS = Object.assign(new FairyRingLocation(), { __enumName: "BKS" });
  static BLP = Object.assign(new FairyRingLocation(), { __enumName: "BLP" });
  static BLR = Object.assign(new FairyRingLocation(), { __enumName: "BLR" });
  static BLS = Object.assign(new FairyRingLocation(), { __enumName: "BLS" });
  static CIP = Object.assign(new FairyRingLocation(), { __enumName: "CIP" });
  static CIQ = Object.assign(new FairyRingLocation(), { __enumName: "CIQ" });
  static CIR = Object.assign(new FairyRingLocation(), { __enumName: "CIR" });
  static CIS = Object.assign(new FairyRingLocation(), { __enumName: "CIS" });
  static CJQ = Object.assign(new FairyRingLocation(), { __enumName: "CJQ" });
  static CJR = Object.assign(new FairyRingLocation(), { __enumName: "CJR" });
  static CKQ = Object.assign(new FairyRingLocation(), { __enumName: "CKQ" });
  static CKR = Object.assign(new FairyRingLocation(), { __enumName: "CKR" });
  static CKS = Object.assign(new FairyRingLocation(), { __enumName: "CKS" });
  static CLP = Object.assign(new FairyRingLocation(), { __enumName: "CLP" });
  static CLR = Object.assign(new FairyRingLocation(), { __enumName: "CLR" });
  static CLS = Object.assign(new FairyRingLocation(), { __enumName: "CLS" });
  static DIP = Object.assign(new FairyRingLocation(), { __enumName: "DIP" });
  static DIS = Object.assign(new FairyRingLocation(), { __enumName: "DIS" });
  static DJP = Object.assign(new FairyRingLocation(), { __enumName: "DJP" });
  static DJR = Object.assign(new FairyRingLocation(), { __enumName: "DJR" });
  static DKP = Object.assign(new FairyRingLocation(), { __enumName: "DKP" });
  static DKR = Object.assign(new FairyRingLocation(), { __enumName: "DKR" });
  static DKS = Object.assign(new FairyRingLocation(), { __enumName: "DKS" });
  static DLP = Object.assign(new FairyRingLocation(), { __enumName: "DLP" });
  static DLQ = Object.assign(new FairyRingLocation(), { __enumName: "DLQ" });
  static DLR = Object.assign(new FairyRingLocation(), { __enumName: "DLR" });
  name() { return this.__enumName; }
  static values() { return [FairyRingLocation.AIQ, FairyRingLocation.AIR, FairyRingLocation.AIS, FairyRingLocation.AJP, FairyRingLocation.AJR, FairyRingLocation.AJS, FairyRingLocation.AKP, FairyRingLocation.AKQ, FairyRingLocation.AKR, FairyRingLocation.AKS, FairyRingLocation.ALP, FairyRingLocation.ALQ, FairyRingLocation.ALR, FairyRingLocation.ALS, FairyRingLocation.BIP, FairyRingLocation.BIQ, FairyRingLocation.BIS, FairyRingLocation.BJP, FairyRingLocation.BJS, FairyRingLocation.BKP, FairyRingLocation.BKR, FairyRingLocation.BKS, FairyRingLocation.BLP, FairyRingLocation.BLR, FairyRingLocation.BLS, FairyRingLocation.CIP, FairyRingLocation.CIQ, FairyRingLocation.CIR, FairyRingLocation.CIS, FairyRingLocation.CJQ, FairyRingLocation.CJR, FairyRingLocation.CKQ, FairyRingLocation.CKR, FairyRingLocation.CKS, FairyRingLocation.CLP, FairyRingLocation.CLR, FairyRingLocation.CLS, FairyRingLocation.DIP, FairyRingLocation.DIS, FairyRingLocation.DJP, FairyRingLocation.DJR, FairyRingLocation.DKP, FairyRingLocation.DKR, FairyRingLocation.DKS, FairyRingLocation.DLP, FairyRingLocation.DLQ, FairyRingLocation.DLR]; }

  code;
  location;

  getCode() {
    return this.code;
  }

  setCode(v) {
    this.code = v;
  }

  getLocation() {
    return this.location;
  }

  setLocation(v) {
    this.location = v;
  }

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "WorldPoint", ctor: () => WorldPoint }],
  };

  constructor(code, location) {
    (this.code = code);
    (this.location = location);
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRingLocation.__clinitDone) return;
    FairyRingLocation.__clinitDone = true;
  }

}

