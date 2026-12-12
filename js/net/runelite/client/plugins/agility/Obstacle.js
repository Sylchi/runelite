import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Tile } from '../../../api/Tile.js';
import { AgilityShortcut } from '../../game/AgilityShortcut.js';

export class Obstacle {
  tile;
  shortcut;

  static __fieldAnns = {
    shortcut: { type: "AgilityShortcut", anns: ["Nullable"], ctor: () => AgilityShortcut },
  };

  static __clinitDone = false;
  static __clinit() {
    if (Obstacle.__clinitDone) return;
    Obstacle.__clinitDone = true;
  }

}

