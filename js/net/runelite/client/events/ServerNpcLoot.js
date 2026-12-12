import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Collection } from '../../../../../tools/runtime/java/util/Collection.js';
import { NPCComposition } from '../../api/NPCComposition.js';

export class ServerNpcLoot {
  composition;
  items;

  static __clinitDone = false;
  static __clinit() {
    if (ServerNpcLoot.__clinitDone) return;
    ServerNpcLoot.__clinitDone = true;
  }

}

