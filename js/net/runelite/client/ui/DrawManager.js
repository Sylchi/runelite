import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { ConcurrentLinkedQueue } from '../../../../../tools/runtime/java/util/concurrent/ConcurrentLinkedQueue.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { Exception } from '../../../../../tools/runtime/java/lang/Exception.js';
import { Runnable } from '../../../../../tools/runtime/java/lang/Runnable.js';

export class DrawManager {
  everyFrame = new CopyOnWriteArrayList();
  nextFrame = new ConcurrentLinkedQueue();

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  static __clinitDone = false;
  static __clinit() {
    if (DrawManager.__clinitDone) return;
    DrawManager.__clinitDone = true;
  }

  registerEveryFrameListener(everyFrameListener) {
    if ((!this.everyFrame.contains(everyFrameListener)))
    {
      this.everyFrame.add(everyFrameListener);
    }
  }

  unregisterEveryFrameListener(everyFrameListener) {
    this.everyFrame.remove(everyFrameListener);
  }

  requestNextFrameListener(nextFrameListener) {
    this.nextFrame.add(nextFrameListener);
  }

  processDrawComplete(imageSupplier) {
    for (const everyFrameListener of this.everyFrame)
    {
      try {
        everyFrameListener.run();
      }
      catch (e)
      {
        DrawManager.log.error("Error in draw consumer", e);
      }
    }
    let nextFrameListener = this.nextFrame.poll();
    let image = null;
    while ((nextFrameListener != null))
    {
      if ((image == null))
      {
        try {
          (image = imageSupplier.get_());
        }
        catch (ex)
        {
          DrawManager.log.warn("error getting screenshot", ex);
        }
      }
      if ((image == null))
      {
        this.nextFrame.clear();
        break;
      }
      try {
        nextFrameListener.accept(image);
      }
      catch (e)
      {
        DrawManager.log.error("Error in draw consumer", e);
      }
      (nextFrameListener = this.nextFrame.poll());
    }
  }

}

