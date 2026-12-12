import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class AlchemyItem {
  static LEATHER_BOOTS = Object.assign(new AlchemyItem(), { __enumName: "LEATHER_BOOTS" });
  static ADAMANT_KITESHIELD = Object.assign(new AlchemyItem(), { __enumName: "ADAMANT_KITESHIELD" });
  static ADAMANT_MED_HELM = Object.assign(new AlchemyItem(), { __enumName: "ADAMANT_MED_HELM" });
  static EMERALD = Object.assign(new AlchemyItem(), { __enumName: "EMERALD" });
  static RUNE_LONGSWORD = Object.assign(new AlchemyItem(), { __enumName: "RUNE_LONGSWORD" });
  static EMPTY = Object.assign(new AlchemyItem(), { __enumName: "EMPTY" });
  static UNKNOWN = Object.assign(new AlchemyItem(), { __enumName: "UNKNOWN" });
  name() { return this.__enumName; }
  static values() { return [AlchemyItem.LEATHER_BOOTS, AlchemyItem.ADAMANT_KITESHIELD, AlchemyItem.ADAMANT_MED_HELM, AlchemyItem.EMERALD, AlchemyItem.RUNE_LONGSWORD, AlchemyItem.EMPTY, AlchemyItem.UNKNOWN]; }

  id = 0;
  name;

  static __fieldAnns = {
    id: { type: "int", anns: ["Getter"] },
    name: { type: "String", anns: ["Getter"], ctor: () => String },
  };

  static __ctorParams = {
    2: [{ type: "String", ctor: () => String }, { type: "int" }],
  };

  constructor(name, id) {
    (this.id = id);
    (this.name = name);
  }

  static __clinitDone = false;
  static __clinit() {
    if (AlchemyItem.__clinitDone) return;
    AlchemyItem.__clinitDone = true;
  }

  static find(item) {
    AlchemyItem.__clinit();
    for (const alchemyItem of values())
    {
      if (item.toLowerCase().contains(alchemyItem.name.toLowerCase()))
      {
        return alchemyItem;
      }
    }
    return null;
  }

}

