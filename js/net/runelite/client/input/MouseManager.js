import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { List } from '../../../../../tools/runtime/java/util/List.js';
import { CopyOnWriteArrayList } from '../../../../../tools/runtime/java/util/concurrent/CopyOnWriteArrayList.js';
import { RuneLiteConfig } from '../config/RuneLiteConfig.js';
import { MouseListener } from './MouseListener.js';
import { MouseWheelListener } from './MouseWheelListener.js';

export class MouseManager {
  static __f_MOUSE_BUTTON_4_done = false;
  static get MOUSE_BUTTON_4() {
    if (!MouseManager.__f_MOUSE_BUTTON_4_done) { MouseManager.__f_MOUSE_BUTTON_4_done = true; MouseManager.__f_MOUSE_BUTTON_4 = 4; }
    return MouseManager.__f_MOUSE_BUTTON_4;
  }
  static set MOUSE_BUTTON_4(v) { MouseManager.__f_MOUSE_BUTTON_4 = v; MouseManager.__f_MOUSE_BUTTON_4_done = true; }
  mouseListeners = new CopyOnWriteArrayList();
  mouseWheelListeners = new CopyOnWriteArrayList();
  runeLiteConfig;

  static __ctorParams = {
    1: [{ type: "RuneLiteConfig" }],
  };

  constructor(runeLiteConfig) {
    (this.runeLiteConfig = runeLiteConfig);
  }

  static __clinitDone = false;
  static __clinit() {
    if (MouseManager.__clinitDone) return;
    MouseManager.__clinitDone = true;
  }

  registerMouseListener(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof MouseListener) return this.registerMouseListener$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && __args[1] instanceof MouseListener) return this.registerMouseListener$2(...__args);
    }
  }

  registerMouseListener$1(mouseListener) {
    if ((!this.mouseListeners.contains(mouseListener)))
    {
      this.mouseListeners.add(mouseListener);
    }
  }

  registerMouseListener$2(position, mouseListener) {
    this.mouseListeners.add(position, mouseListener);
  }

  unregisterMouseListener(mouseListener) {
    this.mouseListeners.remove(mouseListener);
  }

  registerMouseWheelListener(...__args) {
    if (__args.length === 1) {
      if (__args[0] instanceof MouseWheelListener) return this.registerMouseWheelListener$1(...__args);
    }
    if (__args.length === 2) {
      if (typeof __args[0] === 'number' && __args[1] instanceof MouseWheelListener) return this.registerMouseWheelListener$2(...__args);
    }
  }

  registerMouseWheelListener$1(mouseWheelListener) {
    if ((!this.mouseWheelListeners.contains(mouseWheelListener)))
    {
      this.mouseWheelListeners.add(mouseWheelListener);
    }
  }

  registerMouseWheelListener$2(position, mouseWheelListener) {
    this.mouseWheelListeners.add(position, mouseWheelListener);
  }

  unregisterMouseWheelListener(mouseWheelListener) {
    this.mouseWheelListeners.remove(mouseWheelListener);
  }

  processMousePressed(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    this.checkExtraMouseButtons(mouseEvent);
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mousePressed(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseReleased(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    this.checkExtraMouseButtons(mouseEvent);
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseReleased(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseClicked(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    this.checkExtraMouseButtons(mouseEvent);
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseClicked(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  checkExtraMouseButtons(mouseEvent) {
    let button = mouseEvent.getButton();
    if (((button >= MouseManager.MOUSE_BUTTON_4) && this.runeLiteConfig.blockExtraMouseButtons()))
    {
      mouseEvent.consume();
    }
  }

  processMouseEntered(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseEntered(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseExited(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseExited(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseDragged(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseDragged(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseMoved(mouseEvent) {
    if (mouseEvent.isConsumed())
    {
      return mouseEvent;
    }
    for (const mouseListener of this.mouseListeners)
    {
      (mouseEvent = mouseListener.mouseMoved(mouseEvent));
      if (mouseEvent.isConsumed())
      {
        break;
      }
    }
    return mouseEvent;
  }

  processMouseWheelMoved(mouseWheelEvent) {
    if (mouseWheelEvent.isConsumed())
    {
      return mouseWheelEvent;
    }
    for (const mouseWheelListener of this.mouseWheelListeners)
    {
      (mouseWheelEvent = mouseWheelListener.mouseWheelMoved(mouseWheelEvent));
      if (mouseWheelEvent.isConsumed())
      {
        break;
      }
    }
    return mouseWheelEvent;
  }

}

