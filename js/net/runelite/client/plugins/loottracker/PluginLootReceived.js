import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Collection } from '../../../../../../tools/runtime/java/util/Collection.js';
import { Plugin } from '../Plugin.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class PluginLootReceived {
  source;
  name;
  combatLevel = (-1);
  type;
  items;
  amount = 1;
  metadata;

  static __fieldAnns = {
    source: { type: "Plugin", anns: ["NonNull"], ctor: () => Plugin },
    name: { type: "String", anns: ["NonNull"], ctor: () => String },
    combatLevel: { type: "int", anns: ["Builder.Default"] },
    type: { type: "LootRecordType", anns: ["NonNull"] },
    items: { type: "Collection", anns: ["NonNull"], ctor: () => Collection },
    amount: { type: "int", anns: ["Builder.Default"] },
    metadata: { type: "Object", anns: ["Nullable"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (PluginLootReceived.__clinitDone) return;
    PluginLootReceived.__clinitDone = true;
  }

}

