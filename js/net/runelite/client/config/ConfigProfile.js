import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ConfigProfile {
  id;
  name;
  sync;
  active;
  rev;
  defaultForRsProfiles;

  static __fieldAnns = {
    id: { type: "long", anns: ["Getter"] },
    name: { type: "String", anns: ["Getter","Setter(AccessLevel.PACKAGE)"], ctor: () => String },
    sync: { type: "boolean", anns: ["Getter","Setter"] },
    active: { type: "boolean", anns: ["Getter","Setter"] },
    rev: { type: "long", anns: ["Getter(AccessLevel.PACKAGE)","Setter(AccessLevel.PACKAGE)"] },
    defaultForRsProfiles: { type: "List", anns: ["Getter","Setter","Nullable"], ctor: () => List },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ConfigProfile.__clinitDone) return;
    ConfigProfile.__clinitDone = true;
  }

  isInternal() {
    return this.name.startsWith("$");
  }

}

