import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { NPC } from '../../../api/NPC.js';

export class HighlightedNpc {
  npc;
  highlightColor;
  fillColor = new Color(0, 0, 0, 50);
  hull;
  tile;
  trueTile;
  swTile;
  swTrueTile;
  outline;
  name;
  nameOnMinimap;
  borderWidth = 2;
  outlineFeather = 0;
  render;

  static __fieldAnns = {
    npc: { type: "NPC", anns: ["NonNull"] },
    highlightColor: { type: "Color", anns: ["NonNull"], ctor: () => Color },
    fillColor: { type: "Color", anns: ["Builder.Default"], ctor: () => Color },
    borderWidth: { type: "float", anns: ["Builder.Default"] },
  };

  static __clinitDone = false;
  static __clinit() {
    if (HighlightedNpc.__clinitDone) return;
    HighlightedNpc.__clinitDone = true;
  }

}

