import { __eq, __cmp, __hash, __eqIgnoreCase, __isEmpty, __mref, __getBytes } from '../../../../java-runtime.js';
import { OSType } from './OSType.js';
import { Native } from '../../../../../tools/runtime/com/sun/jna/Native.js';
import { Pointer } from '../../../../../tools/runtime/com/sun/jna/Pointer.js';
import { StdCallLibrary } from '../../../../../tools/runtime/com/sun/jna/win32/StdCallLibrary.js';

export class WinUtil {
  static __f_isWindowArrangedSupported_done = false;
  static get isWindowArrangedSupported() {
    if (!WinUtil.__f_isWindowArrangedSupported_done) { WinUtil.__f_isWindowArrangedSupported_done = true; WinUtil.__f_isWindowArrangedSupported = (OSType.getOSType() == OSType.Windows); }
    return WinUtil.__f_isWindowArrangedSupported;
  }
  static set isWindowArrangedSupported(v) { WinUtil.__f_isWindowArrangedSupported = v; WinUtil.__f_isWindowArrangedSupported_done = true; }

  static __clinitDone = false;
  static __clinit() {
    if (WinUtil.__clinitDone) return;
    WinUtil.__clinitDone = true;
  }

  static requestForeground(frame) {
    WinUtil.__clinit();
    frame.setState(Frame.NORMAL);
    let user32 = User32.INSTANCE;
    let input = new WinUser.INPUT();
    (input.type = new WinDef.DWORD(WinUser.INPUT.INPUT_KEYBOARD));
    (input.input.ki.wVk = new WinDef.WORD(133));
    user32.SendInput(new WinDef.DWORD(1), input.toArray(1), input.size());
    let hwnd = new WinDef.HWND(Native.getComponentPointer(frame));
    user32.SetForegroundWindow(hwnd);
  }

  static isWindowArranged(window) {
    WinUtil.__clinit();
    if (((!WinUtil.isWindowArrangedSupported) || (!window.isDisplayable())))
    {
      return false;
    }
    try {
      let hwnd = Native.getComponentPointer(window);
      return RLUser32.INSTANCE.IsWindowArranged(hwnd);
    }
    catch (ignored)
    {
      (WinUtil.isWindowArrangedSupported = false);
      return false;
    }
  }

}


export class RLUser32 extends StdCallLibrary {
  INSTANCE = Native.load("user32", (RLUser32).class, W32APIOptions.DEFAULT_OPTIONS);

  constructor() {
    super();
  }

  static __clinitDone = false;
  static __clinit() {
    if (RLUser32.__clinitDone) return;
    RLUser32.__clinitDone = true;
  }

  IsWindowArranged(hwnd) {
  }

}

