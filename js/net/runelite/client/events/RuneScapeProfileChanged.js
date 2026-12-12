import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class RuneScapeProfileChanged {
  previousProfile;
  newProfile;

  static __fieldAnns = {
    previousProfile: { type: "String", anns: ["Nullable"], ctor: () => String },
    newProfile: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (RuneScapeProfileChanged.__clinitDone) return;
    RuneScapeProfileChanged.__clinitDone = true;
  }

}

