import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class RoofRemovalConfig extends Config {
  CONFIG_GROUP = "roofremoval";
  modesSection = "modes";
  overridesSection = "overrides";

  static __fieldAnns = {
    modesSection: { type: "String", anns: ["ConfigSection(name=Modes,description=In what situations should roofs be removed.,position=0)"], ctor: () => String },
    overridesSection: { type: "String", anns: ["ConfigSection(name=Area overrides,description=Always remove roofs in specific areas.,position=1)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RoofRemovalConfig.__clinitDone) return;
    RoofRemovalConfig.__clinitDone = true;
  }

  removePosition() {
    return true;
  }

  removeHovered() {
    return true;
  }

  removeDestination() {
    return true;
  }

  removeBetween() {
    return true;
  }

  overridePOH() {
    return false;
  }

}

