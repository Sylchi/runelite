import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Config } from '../../config/Config.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class InventoryTagsConfig extends Config {
  GROUP = "inventorytags";
  tagStyleSection = "tagStyleSection";

  static __fieldAnns = {
    tagStyleSection: { type: "String", anns: ["ConfigSection(name=Tag display mode,description=How tags are displayed in the inventory.,position=0)"], ctor: () => String },
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (InventoryTagsConfig.__clinitDone) return;
    InventoryTagsConfig.__clinitDone = true;
  }

  showTagOutline() {
    return true;
  }

  showTagUnderline() {
    return false;
  }

  showTagFill() {
    return false;
  }

  fillOpacity() {
    return 50;
  }

}

