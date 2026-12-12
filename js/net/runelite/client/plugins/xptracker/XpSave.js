import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { EnumSet } from '../../../../../../tools/runtime/java/util/EnumSet.js';
import { LinkedHashMap } from '../../../../../../tools/runtime/java/util/LinkedHashMap.js';
import { Skill } from '../../../api/Skill.js';
import { Serializer } from '../../config/Serializer.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class XpSave {
  skills = new LinkedHashMap();
  compactViewSkills = EnumSet.noneOf((Skill).class);
  overall;

  static __clinitDone = false;
  static __clinit() {
    if (XpSave.__clinitDone) return;
    XpSave.__clinitDone = true;
  }

}

export class XpSaveSingle {
  startXp;
  xpGainedBeforeReset = 0;
  xpGainedSinceReset = 0;
  time;

  static __fieldAnns = {
    startXp: { type: "long", anns: ["SerializedName(s)"] },
    xpGainedBeforeReset: { type: "int", anns: ["SerializedName(br)"] },
    xpGainedSinceReset: { type: "int", anns: ["SerializedName(ar)"] },
    time: { type: "long", anns: ["SerializedName(t)"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (XpSaveSingle.__clinitDone) return;
    XpSaveSingle.__clinitDone = true;
  }

}

export class XpSaveSerializer {
  gson;

  static __ctorParams = {
    1: [{ type: "Gson" }],
  };

  constructor(gson) {
    (this.gson = gson);
  }

  static __clinitDone = false;
  static __clinit() {
    if (XpSaveSerializer.__clinitDone) return;
    XpSaveSerializer.__clinitDone = true;
  }

  serialize(value_) {
    return this.gson.toJson(value_);
  }

  deserialize(s) {
    return this.gson.fromJson(s, (XpSave).class);
  }

}

