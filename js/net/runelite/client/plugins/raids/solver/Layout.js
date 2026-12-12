import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { ArrayList } from '../../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../../tools/runtime/java/util/List.js';
import { StringBuilder } from '../../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { Room } from './Room.js';

export class Layout {
  rooms = new ArrayList();

  static __fieldAnns = {
    rooms: { type: "List", anns: ["Getter"], ctor: () => List },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Layout.__clinitDone) return;
    Layout.__clinitDone = true;
  }

  add(room) {
    this.rooms.add(room);
  }

  getRoomAt(position) {
    for (const room of this.rooms)
    {
      if ((room.getPosition() == position))
      {
        return room;
      }
    }
    return null;
  }

  toCode() {
    let builder = new StringBuilder();
    for (const room of this.rooms)
    {
      builder.append(room.getSymbol());
    }
    return builder.toString();
  }

  toCodeString() {
    return this.toCode().replace("#", "").replace("¤", "");
  }

}

