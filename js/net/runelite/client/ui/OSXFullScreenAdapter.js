import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { FullScreenAdapter } from '../../../../../tools/runtime/com/apple/eawt/FullScreenAdapter.js';
import { FullScreenUtilities } from '../../../../../tools/runtime/com/apple/eawt/FullScreenUtilities.js';
import { FullScreenEvent } from '../../../../../tools/runtime/com/apple/eawt/event/FullScreenEvent.js';

export class OSXFullScreenAdapter extends FullScreenAdapter {
  frame;

  static log = {
    trace() {},
    debug() {},
    info() {},
    warn() {},
    error() {},
  };

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (OSXFullScreenAdapter.__clinitDone) return;
    OSXFullScreenAdapter.__clinitDone = true;
  }

  windowEnteredFullScreen(e) {
    OSXFullScreenAdapter.log.debug("Window entered fullscreen mode--setting extended state to {}", Frame.MAXIMIZED_BOTH);
    this.frame.setExtendedState(Frame.MAXIMIZED_BOTH);
  }

  windowExitedFullScreen(e) {
    OSXFullScreenAdapter.log.debug("Window exited fullscreen mode--setting extended state to {}", Frame.NORMAL);
    this.frame.setExtendedState(Frame.NORMAL);
  }

  static install(frame) {
    OSXFullScreenAdapter.__clinit();
    FullScreenUtilities.addFullScreenListenerTo(frame, new OSXFullScreenAdapter(frame));
  }

}

