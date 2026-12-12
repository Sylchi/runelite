import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { Collectors } from '../../../../../../tools/runtime/java/util/stream/Collectors.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class FairyRing {
  static AIQ = Object.assign(new FairyRing(), { __enumName: "AIQ" });
  static AIR = Object.assign(new FairyRing(), { __enumName: "AIR" });
  static AIS = Object.assign(new FairyRing(), { __enumName: "AIS" });
  static AJP = Object.assign(new FairyRing(), { __enumName: "AJP" });
  static AJQ = Object.assign(new FairyRing(), { __enumName: "AJQ" });
  static AJR = Object.assign(new FairyRing(), { __enumName: "AJR" });
  static AJS = Object.assign(new FairyRing(), { __enumName: "AJS" });
  static AKP = Object.assign(new FairyRing(), { __enumName: "AKP" });
  static AKQ = Object.assign(new FairyRing(), { __enumName: "AKQ" });
  static AKR = Object.assign(new FairyRing(), { __enumName: "AKR" });
  static AKS = Object.assign(new FairyRing(), { __enumName: "AKS" });
  static ALP = Object.assign(new FairyRing(), { __enumName: "ALP" });
  static ALQ = Object.assign(new FairyRing(), { __enumName: "ALQ" });
  static ALR = Object.assign(new FairyRing(), { __enumName: "ALR" });
  static ALS = Object.assign(new FairyRing(), { __enumName: "ALS" });
  static BIP = Object.assign(new FairyRing(), { __enumName: "BIP" });
  static BIQ = Object.assign(new FairyRing(), { __enumName: "BIQ" });
  static BIS = Object.assign(new FairyRing(), { __enumName: "BIS" });
  static BJP = Object.assign(new FairyRing(), { __enumName: "BJP" });
  static BJR = Object.assign(new FairyRing(), { __enumName: "BJR" });
  static BJS = Object.assign(new FairyRing(), { __enumName: "BJS" });
  static BKP = Object.assign(new FairyRing(), { __enumName: "BKP" });
  static BKQ = Object.assign(new FairyRing(), { __enumName: "BKQ" });
  static BKR = Object.assign(new FairyRing(), { __enumName: "BKR" });
  static BKS = Object.assign(new FairyRing(), { __enumName: "BKS" });
  static BLP = Object.assign(new FairyRing(), { __enumName: "BLP" });
  static BLQ = Object.assign(new FairyRing(), { __enumName: "BLQ" });
  static BLR = Object.assign(new FairyRing(), { __enumName: "BLR" });
  static BLS = Object.assign(new FairyRing(), { __enumName: "BLS" });
  static CIP = Object.assign(new FairyRing(), { __enumName: "CIP" });
  static CIQ = Object.assign(new FairyRing(), { __enumName: "CIQ" });
  static CIR = Object.assign(new FairyRing(), { __enumName: "CIR" });
  static CIS = Object.assign(new FairyRing(), { __enumName: "CIS" });
  static CJQ = Object.assign(new FairyRing(), { __enumName: "CJQ" });
  static CJR = Object.assign(new FairyRing(), { __enumName: "CJR" });
  static CKP = Object.assign(new FairyRing(), { __enumName: "CKP" });
  static CKQ = Object.assign(new FairyRing(), { __enumName: "CKQ" });
  static CKR = Object.assign(new FairyRing(), { __enumName: "CKR" });
  static CKS = Object.assign(new FairyRing(), { __enumName: "CKS" });
  static CLP = Object.assign(new FairyRing(), { __enumName: "CLP" });
  static CLR = Object.assign(new FairyRing(), { __enumName: "CLR" });
  static CLS = Object.assign(new FairyRing(), { __enumName: "CLS" });
  static DIP = Object.assign(new FairyRing(), { __enumName: "DIP" });
  static DIQ = Object.assign(new FairyRing(), { __enumName: "DIQ" });
  static DIR = Object.assign(new FairyRing(), { __enumName: "DIR" });
  static DIS = Object.assign(new FairyRing(), { __enumName: "DIS" });
  static DJP = Object.assign(new FairyRing(), { __enumName: "DJP" });
  static DJR = Object.assign(new FairyRing(), { __enumName: "DJR" });
  static DKP = Object.assign(new FairyRing(), { __enumName: "DKP" });
  static DKR = Object.assign(new FairyRing(), { __enumName: "DKR" });
  static DKS = Object.assign(new FairyRing(), { __enumName: "DKS" });
  static DLP = Object.assign(new FairyRing(), { __enumName: "DLP" });
  static DLQ = Object.assign(new FairyRing(), { __enumName: "DLQ" });
  static DLR = Object.assign(new FairyRing(), { __enumName: "DLR" });
  static DLS = Object.assign(new FairyRing(), { __enumName: "DLS" });
  name() { return this.__enumName; }
  static values() { return [FairyRing.AIQ, FairyRing.AIR, FairyRing.AIS, FairyRing.AJP, FairyRing.AJQ, FairyRing.AJR, FairyRing.AJS, FairyRing.AKP, FairyRing.AKQ, FairyRing.AKR, FairyRing.AKS, FairyRing.ALP, FairyRing.ALQ, FairyRing.ALR, FairyRing.ALS, FairyRing.BIP, FairyRing.BIQ, FairyRing.BIS, FairyRing.BJP, FairyRing.BJR, FairyRing.BJS, FairyRing.BKP, FairyRing.BKQ, FairyRing.BKR, FairyRing.BKS, FairyRing.BLP, FairyRing.BLQ, FairyRing.BLR, FairyRing.BLS, FairyRing.CIP, FairyRing.CIQ, FairyRing.CIR, FairyRing.CIS, FairyRing.CJQ, FairyRing.CJR, FairyRing.CKP, FairyRing.CKQ, FairyRing.CKR, FairyRing.CKS, FairyRing.CLP, FairyRing.CLR, FairyRing.CLS, FairyRing.DIP, FairyRing.DIQ, FairyRing.DIR, FairyRing.DIS, FairyRing.DJP, FairyRing.DJR, FairyRing.DKP, FairyRing.DKR, FairyRing.DKS, FairyRing.DLP, FairyRing.DLQ, FairyRing.DLR, FairyRing.DLS]; }

  static BY_CODE = Arrays.stream(FairyRing.values()).collect(Collectors.toUnmodifiableMap((v) => v.name(), (v) => v));
  destination;
  tags;

  static __fieldAnns = {
    destination: { type: "String", anns: ["Getter"], ctor: () => String },
    tags: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    1: [{ type: "String", ctor: () => String }],
    2: [{ type: "String", ctor: () => String }, { type: "String", ctor: () => String }],
  };

  constructor(...__args) {
    let __done = false;
    if (!__done && typeof __args[0] === 'string') {
      __done = true;
      this.__ctor0(...__args);
    }
    if (!__done && typeof __args[0] === 'string' && typeof __args[1] === 'string') {
      __done = true;
      this.__ctor1(...__args);
    }
  }

  __ctor0(destination) {
    this.__ctor1(destination, "");
  }

  __ctor1(destination, tags) {
    (this.destination = destination);
    (this.tags = ((tags.toLowerCase() + " ") + destination.toLowerCase()));
  }

  static __clinitDone = false;
  static __clinit() {
    if (FairyRing.__clinitDone) return;
    FairyRing.__clinitDone = true;
  }

  static forCode(code) {
    FairyRing.__clinit();
    return FairyRing.BY_CODE.get_(code);
  }

}

