import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { String } from '../../../../../tools/runtime/java/lang/String.js';

export class ConfigChanged {
  group;
  profile;
  key;
  oldValue;
  newValue;

  getGroup() {
    return this.group;
  }

  setGroup(v) {
    this.group = v;
  }

  getProfile() {
    return this.profile;
  }

  setProfile(v) {
    this.profile = v;
  }

  getKey() {
    return this.key;
  }

  setKey(v) {
    this.key = v;
  }

  getOldValue() {
    return this.oldValue;
  }

  setOldValue(v) {
    this.oldValue = v;
  }

  getNewValue() {
    return this.newValue;
  }

  setNewValue(v) {
    this.newValue = v;
  }

  static __fieldAnns = {
    profile: { type: "String", anns: ["Nullable"], ctor: () => String },
    newValue: { type: "String", anns: ["Nullable"], ctor: () => String },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ConfigChanged.__clinitDone) return;
    ConfigChanged.__clinitDone = true;
  }

}

