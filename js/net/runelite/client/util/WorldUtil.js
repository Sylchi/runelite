import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { EnumSet } from '../../../../../tools/runtime/java/util/EnumSet.js';
import { WorldType } from '../../api/WorldType.js';

export class WorldUtil {
  static __clinitDone = false;
  static __clinit() {
    if (WorldUtil.__clinitDone) return;
    WorldUtil.__clinitDone = true;
  }

  static toWorldTypes(apiTypes) {
    WorldUtil.__clinit();
    let mask = apiTypes.stream().mapToInt(__mref(net.runelite.http.api.worlds.WorldType, "getMask")).reduce((left, right) => (left | right)).orElse(0);
    return WorldType.fromMask(mask);
  }

}

