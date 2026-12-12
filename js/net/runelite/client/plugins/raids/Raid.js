import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RoomType } from './RoomType.js';
import { ArrayList } from '../../../../../../tools/runtime/java/util/ArrayList.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { WorldPoint } from '../../../api/coords/WorldPoint.js';
import { Layout } from './solver/Layout.js';
import { Room } from './solver/Room.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';
import { StringBuilder } from '../../../../../../tools/runtime/java/lang/StringBuilder.js';
import { RaidRoom } from './RaidRoom.js';

export class Raid {
  rooms = new Array(16);
  layout;
  gridBase;
  lobbyIndex = 0;

  static __fieldAnns = {
    rooms: { type: "RaidRoom", anns: ["Getter"], ctor: () => RaidRoom },
    layout: { type: "Layout", anns: ["Getter"], ctor: () => Layout },
    gridBase: { type: "WorldPoint", anns: ["Getter"], ctor: () => WorldPoint },
    lobbyIndex: { type: "int", anns: ["Getter"] },
  };

  static __ctorParams = {
    2: [{ type: "WorldPoint", ctor: () => WorldPoint }, { type: "int" }],
  };

  constructor(gridBase, lobbyIndex) {
    (this.gridBase = gridBase);
    (this.lobbyIndex = lobbyIndex);
  }

  static __clinitDone = false;
  static __clinit() {
    if (Raid.__clinitDone) return;
    Raid.__clinitDone = true;
  }

  updateLayout(layout) {
    if ((layout == null))
    {
      return;
    }
    (this.layout = layout);
    for (let i = 0; (i < this.rooms.length); (i++))
    {
      if ((layout.getRoomAt(i) == null))
      {
        continue;
      }
      let room = this.rooms[i];
      if ((room == null))
      {
        let type = RoomType.fromCode(layout.getRoomAt(i).getSymbol());
        (room = type.getUnsolvedRoom());
        this.setRoom(room, i);
      }
    }
  }

  getRoom(position) {
    return this.rooms[position];
  }

  setRoom(room, position) {
    if ((position < this.rooms.length))
    {
      (this.rooms[position] = room);
    }
  }

  getCombatRooms() {
    let combatRooms = new ArrayList();
    for (const room of this.layout.getRooms())
    {
      if ((room == null))
      {
        continue;
      }
      if ((this.rooms[room.getPosition()].getType() == RoomType.COMBAT))
      {
        combatRooms.add(this.rooms[room.getPosition()]);
      }
    }
    return combatRooms.toArray(new Array(0));
  }

  setCombatRooms(combatRooms) {
    let index = 0;
    for (const room of this.layout.getRooms())
    {
      if ((room == null))
      {
        continue;
      }
      if ((this.rooms[room.getPosition()].getType() == RoomType.COMBAT))
      {
        (this.rooms[room.getPosition()] = combatRooms[index]);
        (index++);
      }
    }
  }

  toCode() {
    let builder = new StringBuilder();
    for (const room of this.rooms)
    {
      if ((room != null))
      {
        builder.append(room.getType().getCode());
      }
      else
      {
        builder.append(32);
      }
    }
    return builder.toString();
  }

  getOrderedRooms() {
    let orderedRooms = new ArrayList();
    for (const r of getLayout().getRooms())
    {
      let position = r.getPosition();
      let room = this.getRoom(position);
      if ((room == null))
      {
        continue;
      }
      orderedRooms.add(room);
    }
    return orderedRooms;
  }

  toRoomString() {
    let sb = new StringBuilder();
    for (const room of this.getOrderedRooms())
    {
      switch (room.getType()) {
        case (typeof PUZZLE === 'undefined' ? null : PUZZLE):
        case (typeof COMBAT === 'undefined' ? null : COMBAT):
      }
    }
    let roomsString = sb.toString();
    return roomsString.substring(0, (roomsString.length - 2));
  }

}

