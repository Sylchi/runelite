import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../../java-runtime.js';
import { LocationClueScroll } from './LocationClueScroll.js';
import { MapClue } from './MapClue.js';
import { ImmutableList } from '../../../../../../../tools/runtime/com/google/common/collect/ImmutableList.js';
import { WorldPoint } from '../../../../api/coords/WorldPoint.js';
import { InterfaceID } from '../../../../api/gameval/InterfaceID.js';
import { String } from '../../../../../../../tools/runtime/java/lang/String.js';

export class BeginnerMapClue extends MapClue {
  static __f_CLUES_done = false;
  static get CLUES() {
    if (!BeginnerMapClue.__f_CLUES_done) { BeginnerMapClue.__f_CLUES_done = true; BeginnerMapClue.__f_CLUES = ImmutableList.of_(new BeginnerMapClue(InterfaceID.TRAIL_MAP01, new WorldPoint(3167, 3360, 0), MapClue.CHAMPIONS_GUILD), new BeginnerMapClue(InterfaceID.TRAIL_MAP02, new WorldPoint(3290, 3373, 0), MapClue.VARROCK_EAST_MINE), new BeginnerMapClue(InterfaceID.TRAIL_MAP03, new WorldPoint(3092, 3226, 0), MapClue.SOUTH_OF_DRAYNOR_BANK), new BeginnerMapClue(InterfaceID.TRAIL_MAP06, new WorldPoint(3043, 3399, 0), MapClue.STANDING_STONES), new BeginnerMapClue(InterfaceID.TRAIL_MAP11, new WorldPoint(3109, 3153, 0), MapClue.WIZARDS_TOWER_DIS)); }
    return BeginnerMapClue.__f_CLUES;
  }
  static set CLUES(v) { BeginnerMapClue.__f_CLUES = v; BeginnerMapClue.__f_CLUES_done = true; }
  widgetGroupID = 0;

  getWidgetGroupID() {
    return this.widgetGroupID;
  }

  setWidgetGroupID(v) {
    this.widgetGroupID = v;
  }

  static __ctorParams = {
    3: [{ type: "int" }, { type: "WorldPoint", ctor: () => WorldPoint }, { type: "String", ctor: () => String }],
  };

  constructor(widgetGroupID, location, description) {
    super((-1), location, description);
    (this.widgetGroupID = widgetGroupID);
    setRequiresSpade(true);
  }

  static __clinitDone = false;
  static __clinit() {
    if (BeginnerMapClue.__clinitDone) return;
    BeginnerMapClue.__clinitDone = true;
  }

  static forWidgetID(widgetGroupID) {
    BeginnerMapClue.__clinit();
    for (const clue of BeginnerMapClue.CLUES)
    {
      if ((clue.widgetGroupID == widgetGroupID))
      {
        return clue;
      }
    }
    return null;
  }

}

