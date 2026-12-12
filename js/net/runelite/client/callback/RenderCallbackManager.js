import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Renderable } from '../../api/Renderable.js';
import { Scene } from '../../api/Scene.js';
import { Tile } from '../../api/Tile.js';
import { TileObject } from '../../api/TileObject.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { RenderCallback } from './RenderCallback.js';

export class RenderCallbackManager {
  callbacks = new CopyOnWriteArrayList();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (RenderCallbackManager.__clinitDone) return;
    RenderCallbackManager.__clinitDone = true;
  }

  register(cb) {
    this.callbacks.add(cb);
  }

  unregister(cb) {
    this.callbacks.remove(cb);
  }

  addEntity(renderable, ui) {
    if (__isEmpty(this.callbacks))
    {
      return true;
    }
    for (let i = 0; (i < this.callbacks.size()); (i++))
    {
      let cb = this.callbacks.get_(i);
      try {
        if ((!cb.addEntity(renderable, ui)))
        {
          return false;
        }
      }
      catch (ex)
      {
        RenderCallbackManager.log.error("exception in render callback", ex);
      }
    }
    return true;
  }

  drawTile(scene, tile) {
    if (__isEmpty(this.callbacks))
    {
      return true;
    }
    for (let i = 0; (i < this.callbacks.size()); (i++))
    {
      let cb = this.callbacks.get_(i);
      try {
        if ((!cb.drawTile(scene, tile)))
        {
          return false;
        }
      }
      catch (ex)
      {
        RenderCallbackManager.log.error("exception in render callback", ex);
      }
    }
    return true;
  }

  drawObject(scene, object) {
    if (__isEmpty(this.callbacks))
    {
      return true;
    }
    for (let i = 0; (i < this.callbacks.size()); (i++))
    {
      let cb = this.callbacks.get_(i);
      try {
        if ((!cb.drawObject(scene, object)))
        {
          return false;
        }
      }
      catch (ex)
      {
        RenderCallbackManager.log.error("exception in render callback", ex);
      }
    }
    return true;
  }

}

