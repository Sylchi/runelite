import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { RoomType } from './RoomType.js';
import { floorMod } from '../../../../../../tools/runtime/java/lang/Math.js';
import { Arrays } from '../../../../../../tools/runtime/java/util/Arrays.js';
import { List } from '../../../../../../tools/runtime/java/util/List.js';
import { GUARDIANS } from './RaidRoom.js';
import { MUTTADILES } from './RaidRoom.js';
import { MYSTICS } from './RaidRoom.js';
import { SHAMANS } from './RaidRoom.js';
import { TEKTON } from './RaidRoom.js';
import { UNKNOWN_COMBAT } from './RaidRoom.js';
import { VANGUARDS } from './RaidRoom.js';
import { VASA } from './RaidRoom.js';
import { VESPULA } from './RaidRoom.js';
import { Integer } from '../../../../../../tools/runtime/java/lang/Integer.js';
import { RaidRoom } from './RaidRoom.js';

export class RotationSolver {
  static __f_ROTATIONS_done = false;
  static get ROTATIONS() {
    if (!RotationSolver.__f_ROTATIONS_done) { RotationSolver.__f_ROTATIONS_done = true; RotationSolver.__f_ROTATIONS = [Arrays.asList(TEKTON, VASA, GUARDIANS, MYSTICS, SHAMANS, MUTTADILES, VANGUARDS, VESPULA), Arrays.asList(TEKTON, MUTTADILES, GUARDIANS, VESPULA, SHAMANS, VASA, VANGUARDS, MYSTICS), Arrays.asList(VESPULA, VANGUARDS, MUTTADILES, SHAMANS, MYSTICS, GUARDIANS, VASA, TEKTON), Arrays.asList(MYSTICS, VANGUARDS, VASA, SHAMANS, VESPULA, GUARDIANS, MUTTADILES, TEKTON)]; }
    return RotationSolver.__f_ROTATIONS;
  }
  static set ROTATIONS(v) { RotationSolver.__f_ROTATIONS = v; RotationSolver.__f_ROTATIONS_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (RotationSolver.__clinitDone) return;
    RotationSolver.__clinitDone = true;
  }

  static solve(rooms) {
    RotationSolver.__clinit();
    if ((rooms == null))
    {
      return false;
    }
    let match = null;
    let start = null;
    let index = null;
    let known = 0;
    for (let i = 0; (i < rooms.length); (i++))
    {
      if ((((rooms[i] == null) || (rooms[i].getType() != RoomType.COMBAT)) || (rooms[i] == UNKNOWN_COMBAT)))
      {
        continue;
      }
      if ((start == null))
      {
        (start = i);
      }
      (known++);
    }
    if ((known < 2))
    {
      return false;
    }
    if ((known == rooms.length))
    {
      return true;
    }
    for (const rotation of RotationSolver.ROTATIONS)
    {
      COMPARE:
      for (let i = 0; (i < rotation.size()); (i++))
      {
        if ((rooms[start] == rotation.get_(i)))
        {
          for (let j = (start + 1); (j < rooms.length); (j++))
          {
            if (((rooms[j].getType() != RoomType.COMBAT) || (rooms[j] == UNKNOWN_COMBAT)))
            {
              continue;
            }
            if ((rooms[j] != rotation.get_(floorMod(((i + j) - start), rotation.size()))))
            {
              break;
              COMPARE;
            }
          }
          if (((match != null) && (match != rotation)))
          {
            return false;
          }
          (index = (i - start));
          (match = rotation);
        }
      }
    }
    if ((match == null))
    {
      return false;
    }
    for (let i = 0; (i < rooms.length); (i++))
    {
      if ((rooms[i] == null))
      {
        continue;
      }
      if (((rooms[i].getType() != RoomType.COMBAT) || (rooms[i] == UNKNOWN_COMBAT)))
      {
        (rooms[i] = match.get_(floorMod((index + i), match.size())));
      }
    }
    return true;
  }

}

