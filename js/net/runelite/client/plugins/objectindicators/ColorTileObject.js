import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../../java-runtime.js';
import { Color } from '../../../../../../tools/runtime/java/awt/Color.js';
import { ObjectComposition } from '../../../api/ObjectComposition.js';
import { TileObject } from '../../../api/TileObject.js';
import { String } from '../../../../../../tools/runtime/java/lang/String.js';

export class ColorTileObject {
  static __f_HF_HULL_done = false;
  static get HF_HULL() {
    if (!ColorTileObject.__f_HF_HULL_done) { ColorTileObject.__f_HF_HULL_done = true; ColorTileObject.__f_HF_HULL = 1; }
    return ColorTileObject.__f_HF_HULL;
  }
  static set HF_HULL(v) { ColorTileObject.__f_HF_HULL = v; ColorTileObject.__f_HF_HULL_done = true; }
  static __f_HF_OUTLINE_done = false;
  static get HF_OUTLINE() {
    if (!ColorTileObject.__f_HF_OUTLINE_done) { ColorTileObject.__f_HF_OUTLINE_done = true; ColorTileObject.__f_HF_OUTLINE = 2; }
    return ColorTileObject.__f_HF_OUTLINE;
  }
  static set HF_OUTLINE(v) { ColorTileObject.__f_HF_OUTLINE = v; ColorTileObject.__f_HF_OUTLINE_done = true; }
  static __f_HF_CLICKBOX_done = false;
  static get HF_CLICKBOX() {
    if (!ColorTileObject.__f_HF_CLICKBOX_done) { ColorTileObject.__f_HF_CLICKBOX_done = true; ColorTileObject.__f_HF_CLICKBOX = 4; }
    return ColorTileObject.__f_HF_CLICKBOX;
  }
  static set HF_CLICKBOX(v) { ColorTileObject.__f_HF_CLICKBOX = v; ColorTileObject.__f_HF_CLICKBOX_done = true; }
  static __f_HF_TILE_done = false;
  static get HF_TILE() {
    if (!ColorTileObject.__f_HF_TILE_done) { ColorTileObject.__f_HF_TILE_done = true; ColorTileObject.__f_HF_TILE = 8; }
    return ColorTileObject.__f_HF_TILE;
  }
  static set HF_TILE(v) { ColorTileObject.__f_HF_TILE = v; ColorTileObject.__f_HF_TILE_done = true; }
  tileObject;
  composition;
  name;
  borderColor;
  fillColor;
  highlightFlags;

  static __fieldAnns = {
    borderColor: { type: "Color", anns: ["Nullable"], ctor: () => Color },
    fillColor: { type: "Color", anns: ["Nullable"], ctor: () => Color },
  };

  static __clinitDone = false;
  static __clinit() {
    if (ColorTileObject.__clinitDone) return;
    ColorTileObject.__clinitDone = true;
  }

}

export const HF_CLICKBOX = ColorTileObject.HF_CLICKBOX;
export const HF_HULL = ColorTileObject.HF_HULL;
export const HF_OUTLINE = ColorTileObject.HF_OUTLINE;
export const HF_TILE = ColorTileObject.HF_TILE;

