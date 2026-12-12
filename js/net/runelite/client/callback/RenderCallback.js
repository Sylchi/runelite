import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { Renderable } from '../../api/Renderable.js';
import { Scene } from '../../api/Scene.js';
import { Tile } from '../../api/Tile.js';
import { TileObject } from '../../api/TileObject.js';

export class RenderCallback {
  static __clinitDone = false;
  static __clinit() {
    if (RenderCallback.__clinitDone) return;
    RenderCallback.__clinitDone = true;
  }

  addEntity(renderable, ui) {
    return true;
  }

  drawTile(scene, tile) {
    return true;
  }

  drawObject(scene, object) {
    return true;
  }

}

